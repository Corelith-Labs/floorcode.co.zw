#!/usr/bin/env python3
"""
Checks that src/content/legal.ts still says exactly what the client's .docx says.

Compares the two word-for-word after collapsing whitespace, and reports every
difference. A clean run means the only changes between source and site are
whitespace and markup.

Two differences are expected and are listed explicitly rather than hidden:
  - clause 2 of the Terms, whose [INSERT ...] placeholders render from config
  - clause 9 of the Terms, whose banking details render from config

Usage:  python3 scripts/legal-verify.py
Exits non-zero if the wording has drifted.
"""
import json, pathlib, re, subprocess, sys, zipfile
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
ACCOUNT_NUMBER = re.compile(r"Account Number:\s*\S+")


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


def check(name, docx, var):
    src = [norm(x) for x in docx_words(ROOT / 'docs' / 'client' / docx)]
    site = [norm(x) for x in ts_lines(var)]
    site_set = set(site)

    missing = [l for l in src if l not in site_set]
    unexpected = [
        l for l in missing
        if l not in EXPECTED_OMISSIONS and not ACCOUNT_NUMBER.fullmatch(l)
    ]
    added = [l for l in site if l not in set(src)]

    print(f"\n{name}")
    print(f"  source lines:   {len(src)}")
    print(f"  rendered lines: {len(site)}")
    by_config = len(missing) - len(unexpected)
    print(f"  rendered from config instead of literal text: {by_config}")

    ok = True
    if unexpected:
        ok = False
        print(f"  MISSING from the site ({len(unexpected)}):")
        for l in unexpected: print(f"    - {l}")
    if added:
        ok = False
        print(f"  NOT IN the source ({len(added)}):")
        for l in added: print(f"    + {l}")
    if ok:
        print("  OK - wording matches; differences are whitespace and markup only")
    return ok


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
        for m in ACCOUNT_NUMBER.finditer(text):
            if not m.group(0).rstrip().endswith(':'):
                hits.append(f"{f}: {m.group(0)}")
    print("\nTracked-file scan for account numbers")
    if hits:
        for h in hits: print(f"  FOUND {h}")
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
