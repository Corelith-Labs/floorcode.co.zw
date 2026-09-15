#!/usr/bin/env python3
"""
Checks that src/content/legal.ts still says exactly what the client's .docx says.

Compares the two as ORDERED SEQUENCES after collapsing whitespace, and reports
every difference. A clean run means the only changes between source and site
are whitespace and markup.

Order matters and is checked: clause order carries legal meaning, and a set
comparison would pass a reordered document, and would miss the deletion of one
of two identical lines.

Two differences are expected and are listed explicitly rather than hidden:
  - clause 2 of the Terms, whose [INSERT ...] placeholders render from config
  - clause 9 of the Terms, whose banking details render from config

Usage:  python3 scripts/legal-verify.py
Exits non-zero if the wording has drifted.
"""
import difflib, json, pathlib, re, subprocess, sys, zipfile
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
ROOT = pathlib.Path(__file__).resolve().parent.parent

# Text the .docx contains that the site deliberately renders from config.
EXPECTED_OMISSIONS = {
    "Legal Name: Code Oho Africa Corporation (Private) Limited",
    "Trading Name: FloorCode Zimbabwe",
    "Website: [INSERT WEBSITE]",
    "Email: [INSERT OFFICIAL EMAIL]",
    "Telephone: [INSERT OFFICIAL TELEPHONE]",
    "Physical Address: [INSERT PHYSICAL ADDRESS]",
    "Company Registration Number: [INSERT REGISTRATION NUMBER]",
    "FloorCode Zimbabwe Banking Details",
    "Account Name: Code Oho Africa Corporation",
    "Bank: NMB Bank",
    "Branch: Avondale",
    "Currency: USD",
}
# Matches a labelled account line in the source document, whatever follows.
ACCOUNT_NUMBER = re.compile(r"Account Number:\s*\S+")
# What must never reach a tracked file: the label followed by actual digits.
# Deliberately narrower than the above so that these scripts, which name the
# label in their own source and comments, do not flag themselves.
TRACKED_ACCOUNT_NUMBER = re.compile(r"Account Number:\s*[0-9][0-9 -]{4,}")


def docx_words(path):
    doc = ET.fromstring(zipfile.ZipFile(path).read('word/document.xml'))
    out = []
    for p in doc.iter(W + 'p'):
        buf = []
        for n in p.iter():
            if n.tag == W + 't': buf.append(n.text or '')
            elif n.tag == W + 'br': buf.append('\n')   # a line break, not a space
            elif n.tag == W + 'tab': buf.append('\t')
        t = ''.join(buf)
        t = re.sub('.*?', '', t)          # citation marker artifact
        t = re.sub('[-]', '', t)
        for line in t.split('\n'):
            line = line.strip()
            if line:
                out.append(line)
    return out


def ts_lines(var):
    """Pulls every string the page will render, via the generator's own data."""
    src = (ROOT / 'src' / 'content' / 'legal.ts').read_text()
    body = src.split(f'export const {var}: LegalDoc = ', 1)[1]
    depth, end = 0, 0
    for i, c in enumerate(body):
        if c == '{': depth += 1
        elif c == '}':
            depth -= 1
            if depth == 0:
                end = i + 1
                break
    obj = body[:end]
    obj = re.sub(r'^(\s*)(\w+):', r'\1"\2":', obj, flags=re.M)
    obj = re.sub(r',(\s*[}\]])', r'\1', obj)
    doc = json.loads(obj)
    lines = [doc['title'], *doc['meta']]
    for b in doc['blocks']:
        for k in ('h2', 'h3', 'p'):
            if k in b: lines.append(b[k])
        for k in ('ul', 'lines'):
            if k in b: lines.extend(b[k])
    return lines


def norm(s):
    return re.sub(r'\s+', ' ', s).strip()


def is_rendered_from_config(line):
    """True for source text the site deliberately renders from config."""
    return line in EXPECTED_OMISSIONS or bool(ACCOUNT_NUMBER.fullmatch(line))


def check(name, docx, var):
    source_all = [norm(x) for x in docx_words(ROOT / 'docs' / 'client' / docx)]
    site = [norm(x) for x in ts_lines(var)]

    # Drop the config-rendered lines from the source sequence. What is left must
    # match the site exactly, in order — same lines, same number of times, same
    # sequence.
    source = [l for l in source_all if not is_rendered_from_config(l)]
    by_config = len(source_all) - len(source)

    diff = [
        l for l in difflib.unified_diff(
            source, site, fromfile='docx', tofile='site', lineterm='', n=0
        )
        if not l.startswith(('---', '+++', '@@'))
    ]

    print(f"\n{name}")
    print(f"  source lines:   {len(source_all)}")
    print(f"  rendered lines: {len(site)}")
    print(f"  rendered from config instead of literal text: {by_config}")

    if diff:
        print(f"  WORDING HAS DRIFTED ({len(diff)} differing lines):")
        print("    - source only, + site only; order is significant")
        for l in diff:
            print(f"    {l}")
        return False

    print("  OK - same lines in the same order; differences are whitespace and markup only")
    return True


def no_account_numbers_tracked():
    """The other half of the contract: nothing sensitive in a tracked file."""
    files = subprocess.run(
        ['git', 'ls-files'], cwd=ROOT, capture_output=True, text=True
    ).stdout.split()
    hits = []
    for f in files:
        p = ROOT / f
        try:
            text = p.read_text(errors='ignore')
        except OSError:
            continue
        for m in TRACKED_ACCOUNT_NUMBER.finditer(text):
            # Report the file and the label only — never the number itself.
            hits.append(f"{f}:{text[:m.start()].count(chr(10)) + 1}")
    print("\nTracked-file scan for account numbers")
    if hits:
        print("  FOUND an account number in a tracked file:")
        for h in hits: print(f"    {h}")
        return False
    print("  OK - none found")
    return True


if __name__ == '__main__':
    results = [
        check("Privacy Policy", "PRIVACY POLICY.docx", "privacyPolicy"),
        check("Terms and Conditions", "TERMS AND CONDITIONS.docx", "termsAndConditions"),
        no_account_numbers_tracked(),
    ]
    sys.exit(0 if all(results) else 1)
