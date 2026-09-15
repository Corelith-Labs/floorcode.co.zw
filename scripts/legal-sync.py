#!/usr/bin/env python3
"""
Regenerates src/content/legal.ts from the client .docx files in docs/client/.

Run after the client sends a revised document:  pnpm legal:sync

The point of generating rather than retyping is that the wording on the site is
provably the wording the client sent. Headings, list structure and spacing are
the only things this script decides. Two blocks are replaced with config slots
(clause 2 placeholders, clause 9 banking details) so that no account number
reaches a tracked file — see src/lib/legal-config.ts.

Verify a generated file against its source with scripts/legal-verify.py.
"""
import zipfile, re, json, pathlib
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = str(ROOT / 'docs' / 'client') + '/'
OUT = ROOT / 'src' / 'content' / 'legal.ts'

def paras(path):
    doc=ET.fromstring(zipfile.ZipFile(path).read('word/document.xml'))
    out=[]
    for el in doc.find(W+'body'):
        if el.tag!=W+'p': continue
        pPr=el.find(W+'pPr'); numid=None
        if pPr is not None:
            npr=pPr.find(W+'numPr')
            if npr is not None:
                n=npr.find(W+'numId')
                if n is not None: numid=n.get(W+'val')
        buf=[]
        for n in el.iter():
            if n.tag==W+'t': buf.append(n.text or '')
            elif n.tag==W+'tab': buf.append('\t')
            elif n.tag==W+'br': buf.append('\n')
        t=''.join(buf)
        t=re.sub('.*?','',t)          # authoring-tool citation marker
        t=re.sub('[-]','',t)
        t=re.sub(r'[ \t]+\n','\n',t)
        t=re.sub(r'[ \t]{2,}',' ',t).strip()
        if not t: continue
        out.append((t,numid))
    return out

H2=re.compile(r'^\d+\.\s+\S')
H3=re.compile(r'^\d+\.\d+\s+\S')

def build(path, slots):
    ps=paras(path)
    title=ps[0][0]
    meta=[l.strip() for l in ps[1][0].split('\n') if l.strip()]
    blocks=[]; cur=None; skip=0
    for t,numid in ps[2:]:
        if skip: skip-=1; continue
        key=t.split('\n')[0]
        if key in slots:
            blocks.append({'slot':slots[key]['name']}); skip=slots[key].get('skip',0); cur=None; continue
        if numid is not None:
            if cur is None: cur={'ul':[]}; blocks.append(cur)
            cur['ul'].append(t); continue
        cur=None
        if H3.match(t): blocks.append({'h3':t})
        elif H2.match(t): blocks.append({'h2':t})
        elif '\n' in t: blocks.append({'lines':[l.strip() for l in t.split('\n') if l.strip()]})
        else: blocks.append({'p':t})
    return {'title':title,'meta':meta,'blocks':blocks}

terms=build(BASE+'TERMS AND CONDITIONS.docx', {
  'Legal Name: Code Oho Africa Corporation (Private) Limited': {'name':'companyInfo'},
  'FloorCode Zimbabwe Banking Details': {'name':'bankingDetails','skip':1},
})
privacy=build(BASE+'PRIVACY POLICY.docx', {})

def ts(v, ind=2):
    sp=' '*ind
    if isinstance(v,str): return json.dumps(v, ensure_ascii=False)
    if isinstance(v,list):
        return '[\n'+''.join(f'{sp}  {ts(x,ind+2)},\n' for x in v)+sp+']'
    if isinstance(v,dict):
        return '{\n'+''.join(f'{sp}  {k}: {ts(x,ind+2)},\n' for k,x in v.items())+sp+'}'

hdr='''/**
 * Legal documents, transcribed verbatim from the client's source files in
 * `docs/client/` (gitignored — see README). Wording is generated from the
 * .docx, not retyped: only headings, list structure and spacing are ours.
 *
 * Do not edit the strings below to fix typos or tighten clauses. If the client
 * changes a document, replace the .docx and re-run `pnpm legal:sync`.
 *
 * Two blocks render from config instead of literal text, because the source
 * document carries values that must not live in the repo:
 *   - `companyInfo`     the .docx ships unfilled [INSERT ...] placeholders
 *   - `bankingDetails`  the .docx ships a live bank account number
 * Both come from `legalConfig` in `src/lib/legal-config.ts`.
 */

export type LegalBlock =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { lines: string[] }
  | { slot: "companyInfo" | "bankingDetails" };

export type LegalDoc = {
  slug: string;
  title: string;
  /** "Effective Date: ..." / "Last Updated: ..." exactly as the source states. */
  meta: string[];
  blocks: LegalBlock[];
};

'''
out=hdr
for slug,doc,var in (('privacy',privacy,'privacyPolicy'),('terms',terms,'termsAndConditions')):
    doc={'slug':slug, **doc}
    out+=f'export const {var}: LegalDoc = {ts(doc,0)};\n\n'
out+='export const legalDocs = [privacyPolicy, termsAndConditions] as const;\n'
OUT.write_text(out)
print("privacy blocks:",len(privacy['blocks']),"terms blocks:",len(terms['blocks']))
print("slots:",[b for d in (privacy,terms) for b in d['blocks'] if 'slot' in b])
