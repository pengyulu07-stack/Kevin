#!/usr/bin/env python3
"""Security and rights boundaries, using local fixtures only; no provider success claim."""
import importlib.util,hashlib,io,json,tempfile,sys,csv
from pathlib import Path
from contextlib import redirect_stdout
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('document_intake',root/'scripts/document-intake.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
def rejects(fn):
 try:fn()
 except (ValueError,TypeError):return
 raise AssertionError('Expected rejection')
for u in ['http://upload.wikimedia.org/x.pdf','https://upload.wikimedia.org.evil.invalid/x.pdf','https://evil.invalid/x.pdf','https://upload.wikimedia.org@evil.invalid/x.pdf','https://upload.wikimedia.org:444/x.pdf','https://upload.wikimedia.org/x.pdf?token=private']:
 rejects(lambda u=u:m.checked_url(u))
base={'processing_permission':'public_domain_reviewed','file_access':'direct_pdf_reviewed','rights_url':'https://commons.wikimedia.org/rights','file_url':'https://upload.wikimedia.org/x.pdf'}
assert m.validate_record(base)
rejects(lambda:m.validate_record({**base,'processing_permission':'link_only'}))
rejects(lambda:m.validate_record({**base,'file_access':'sample_only'}))
rejects(lambda:m.validate_record({**base,'processing_permission':'personal_reading_only'}))
assert m.validate_record({**base,'processing_permission':'personal_reading_only'},True)
for data in [b'<html>login</html>',b'%PDF-1.4 truncated',b'%PDF-'+b'x'*m.MAX_BYTES+b'%%EOF']:
 rejects(lambda data=data:m.validate_pdf_bytes(data))
from pypdf import PdfWriter
writer=PdfWriter();writer.add_blank_page(width=100,height=100);out=io.BytesIO();writer.write(out);data=out.getvalue()
m.validate_pdf_bytes(data,hashlib.sha1(data).hexdigest());rejects(lambda:m.validate_pdf_bytes(data,'0'*40))
# Actual parser and storage branch are exercised with a generated PDF, never a fake provider success.
class Response(io.BytesIO):
 url=base['file_url'];headers={}
 def __enter__(self):return self
 def __exit__(self,*args):self.close()
class Opener:
 def open(self,*args,**kwargs):return Response(data)
with tempfile.TemporaryDirectory() as folder:
 localroot=Path(folder);m.ROOT=localroot
 row={**base,'id':'fixture','title':'generated blank page','url':'https://commons.wikimedia.org/fixture','rights':'fixture','expected_pdf_pages':'1','expected_sha1':hashlib.sha1(data).hexdigest()}
 with (localroot/'DOCUMENT_SOURCE_REGISTRY.csv').open('w',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(row));w.writeheader();w.writerow(row)
 oldbuild=m.urllib.request.build_opener;oldargv=sys.argv
 try:
  m.urllib.request.build_opener=lambda *args:Opener();sys.argv=['document-intake.py','fixture','--reading-only']
  with redirect_stdout(io.StringIO()):m.main()
  target=localroot/'research/documents/local-only/fixture'
  assert (target/'source.pdf').is_file() and not (target/'pages.jsonl').exists()
  manifest=json.loads((target/'manifest.json').read_text());assert manifest['pdf_pages']==1 and manifest['mode']=='personal_reading_only' and manifest['reading_depth']=='downloaded_not_read'
 finally:m.urllib.request.build_opener=oldbuild;sys.argv=oldargv
print('PASS: rights/source/host/URL/size/PDF/hash gates; generated local fixture parsed; personal-reading mode does not export full text. No real download acceptance.')
