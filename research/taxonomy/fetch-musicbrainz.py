#!/usr/bin/env python3
"""One rate-limited snapshot of MusicBrainz core genre identities, no genre-to-work tags."""
from pathlib import Path
import datetime,hashlib,json,ssl,time,urllib.request,urllib.error
ROOT=Path(__file__).resolve().parents[2]
FOLDER=ROOT/'research/taxonomy'; RAW=FOLDER/'musicbrainz-2026-12-02';RAW.mkdir(parents=True,exist_ok=True)
context=ssl.create_default_context(cafile='/etc/ssl/cert.pem')
received=[];requests=[];offset=0;reported=None
log=FOLDER/'requests.jsonl'
def record(row):
 requests.append(row)
 with log.open('a') as file:file.write(json.dumps(row)+'\n')
while True:
 url=f'https://musicbrainz.org/ws/2/genre/all?fmt=json&limit=100&offset={offset}'
 request=urllib.request.Request(url,headers={'User-Agent':'AILLEURS-research/0.1 (https://pengyulu07-stack.github.io/Kevin/)','Accept':'application/json'})
 try:
  for attempt in range(3):
   try:
    with urllib.request.urlopen(request,context=context,timeout=25) as response:payload=response.read(2_000_000)
    break
   except urllib.error.HTTPError as exc:
    if exc.code!=503 or attempt==2:raise
    record({'url':url,'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'deferred_503','attempt':attempt+1})
    print(json.dumps({'offset':offset,'status':'deferred_503','backoff_seconds':10*(attempt+1)}),flush=True)
    time.sleep(10*(attempt+1))
  data=json.loads(payload);rows=data['genres'];reported=data['genre-count']
  if data.get('genre-offset')!=offset or not rows:raise ValueError('Unexpected pagination')
  path=RAW/f'genres-{offset:04d}.json';path.write_bytes(payload)
  record({'url':url,'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'received','bytes':len(payload),'sha256':hashlib.sha256(payload).hexdigest(),'path':str(path.relative_to(ROOT)),'rows':len(rows),'reported_count':reported})
  received.extend(rows);print(json.dumps({'offset':offset,'rows':len(rows),'received':len(received),'reported':reported}),flush=True)
 except Exception as exc:
  record({'url':url,'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'failed','error_type':type(exc).__name__})
  raise
 offset+=len(rows)
 if offset>=reported:break
 time.sleep(1.1)
assert len(received)==reported and len({r['id'] for r in received})==reported
(FOLDER/'musicbrainz-core-genres.json').write_text(json.dumps({'source':'https://musicbrainz.org/ws/2/genre/all','checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'reported_count':reported,'genres':received},ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'complete':True,'received':len(received)}),flush=True)
