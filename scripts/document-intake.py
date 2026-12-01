#!/usr/bin/env python3
"""Bounded local PDF intake from reviewed document records; never a publisher or scraper.
Run with a Python environment containing pypdf. Raw PDF and extracted text stay local-only.
"""
import argparse, csv, datetime, hashlib, json, re, ssl, urllib.request
from pathlib import Path
from urllib.parse import urlparse

ROOT=Path(__file__).resolve().parents[1]
ALLOWED_HOSTS={'upload.wikimedia.org','books.openbookpublishers.com','cdn.alg.manifoldapp.org','cdn.sanity.io'}
MAX_BYTES=25*1024*1024
MAX_PAGES=500

def checked_url(value):
    u=urlparse(value)
    if u.scheme!='https' or u.hostname not in ALLOWED_HOSTS or u.username or u.password or u.port not in (None,443):
        raise ValueError('Document URL is not an approved public HTTPS origin')
    if u.query or not u.path.lower().endswith('.pdf'):
        raise ValueError('Only reviewed direct PDF paths are accepted')
    return value

class SafeRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        checked_url(newurl)
        return super().redirect_request(req,fp,code,msg,headers,newurl)

def validate_record(row,reading_only=False):
    permissions=('public_domain_reviewed','licensed_noncommercial_text_reviewed','licensed_sharealike_text_reviewed')
    if reading_only:permissions=(*permissions,'personal_reading_only')
    if row.get('processing_permission') not in permissions:
        raise ValueError('This document is link-only or has unreviewed processing rights')
    if row.get('file_access')!='direct_pdf_reviewed' or not row.get('rights_url'):
        raise ValueError('Missing reviewed file access or rights evidence')
    checked_url(row['file_url'])
    return row

def validate_pdf_bytes(data,expected_sha1=''):
    if len(data)>MAX_BYTES or not data.startswith(b'%PDF-') or b'%%EOF' not in data[-2048:]:
        raise ValueError('PDF size, signature or end marker failed')
    if expected_sha1 and hashlib.sha1(data).hexdigest()!=expected_sha1:
        raise ValueError('Downloaded file does not match reviewed source checksum')

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('document_id');p.add_argument('--query',help='Search local extracted pages only; no network')
    p.add_argument('--reading-only',action='store_true',help='Save an authorized personal-reading PDF; do not extract a full-text corpus')
    a=p.parse_args()
    if not re.fullmatch(r'[A-Za-z0-9-]{3,80}',a.document_id):raise SystemExit('Invalid document id')
    with (ROOT/'DOCUMENT_SOURCE_REGISTRY.csv').open() as f:
        row=next((r for r in csv.DictReader(f) if r['id']==a.document_id),None)
    if not row:raise SystemExit('No registered document with that id')
    folder=ROOT/'research/documents/local-only'/a.document_id
    if a.query:
        validate_record(row)
        if not 2<=len(a.query)<=200:raise SystemExit('Query must contain 2 to 200 characters')
        path=folder/'pages.jsonl'
        if not path.exists():raise SystemExit('No local extraction exists')
        hits=[]
        for line in path.read_text().splitlines():
            page=json.loads(line);at=page['text'].casefold().find(a.query.casefold())
            if at>=0:hits.append({'pdf_page':page['pdf_page'],'pdf_label':page['pdf_label'],'snippet':page['text'][max(0,at-80):at+180]})
        print(json.dumps({'document_id':a.document_id,'query':a.query,'hits':hits[:12],'truncated':len(hits)>12}));return
    validate_record(row,a.reading_only)
    now=datetime.datetime.now(datetime.timezone.utc).isoformat()
    folder.mkdir(parents=True,exist_ok=True)
    request=urllib.request.Request(row['file_url'],headers={'User-Agent':'AILLEURS-document-research/0.1 (reviewed local intake)','Accept':'application/pdf'})
    context=ssl.create_default_context(cafile='/etc/ssl/cert.pem')
    opener=urllib.request.build_opener(urllib.request.HTTPSHandler(context=context),SafeRedirect())
    try:
        with opener.open(request,timeout=20) as response:
            checked_url(response.url)
            declared=response.headers.get('Content-Length')
            if declared and int(declared)>MAX_BYTES:raise ValueError('Source exceeds local intake size limit')
            data=response.read(MAX_BYTES+1)
        validate_pdf_bytes(data,row.get('expected_sha1',''))
        # Parsing does not execute PDF JavaScript, resolve attachments, or fetch linked content.
        from pypdf import PdfReader
        import io
        reader=PdfReader(io.BytesIO(data),strict=True)
        if reader.is_encrypted:raise ValueError('Encrypted documents are not supported')
        if not 1<=len(reader.pages)<=MAX_PAGES:raise ValueError('Page-count limit exceeded')
        if row.get('expected_pdf_pages') and len(reader.pages)!=int(row['expected_pdf_pages']):raise ValueError('Source page-count mismatch')
        pages=[]
        for index,page in enumerate(reader.pages if not a.reading_only else []):
            text=page.extract_text() or ''
            if len(text)>100000:raise ValueError('Unexpected page text size')
            pages.append({'document_id':a.document_id,'pdf_page':index+1,'pdf_label':reader.page_labels[index],'text':text})
        (folder/'source.pdf').write_bytes(data)
        if not a.reading_only:(folder/'pages.jsonl').write_text(''.join(json.dumps(page,ensure_ascii=False)+'\n' for page in pages))
        report={'document_id':a.document_id,'source_url':row['file_url'],'landing_url':row['url'],'checked_at':now,'sha256':hashlib.sha256(data).hexdigest(),'sha1':hashlib.sha1(data).hexdigest(),'bytes':len(data),'pdf_pages':len(reader.pages),'text_pages':sum(bool(x['text'].strip()) for x in pages),'outline_entries':len(reader.outline),'rights':row['rights'],'rights_url':row['rights_url'],'processing_permission':row['processing_permission'],'third_party_images':'No image extraction or republication; item-specific rights not inherited','completeness':'PDF parse, EOF, source page count/checksum checks; no claim that every physical page was scanned','reading_depth':'downloaded_not_read' if a.reading_only else 'machine_extracted_not_read','publication':'not_published','mode':'personal_reading_only' if a.reading_only else 'local_text_intake','local_storage':'PDF and any full page text remain under research/documents/local-only/'}
        (folder/'manifest.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
        print(json.dumps(report,ensure_ascii=False))
    except Exception as exc:
        failure={'document_id':a.document_id,'checked_at':now,'status':'failed','error_type':type(exc).__name__,'reason':str(exc)[:180]}
        (folder/'failure.json').write_text(json.dumps(failure)+'\n');print(json.dumps(failure));raise SystemExit(1)
if __name__=='__main__':main()
