#!/usr/bin/env python3
"""Exact-identity metadata intake, not a crawler or publisher."""
import argparse, datetime, json, ssl, urllib.request
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]

def normalize_met(data, checked_at):
    if not isinstance(data.get('objectID'),int) or not data.get('title'):
        raise ValueError('Provider returned no identifiable object')
    public=data.get('isPublicDomain') is True
    images=[]
    if public:
        for url in [data.get('primaryImageSmall'),*(data.get('additionalImages') or [])]:
            if isinstance(url,str) and url.startswith('https://images.metmuseum.org/'):
                images.append({'url':url,'rights':'CC0','credit':data.get('creditLine',''),'source_url':data.get('objectURL','')})
    return {'id':'met:'+str(data['objectID']),'domain':'art','source_id':'SRC-met','provider_id':str(data['objectID']),
            'canonical_work_id':None,'title':data['title'],'creator':data.get('artistDisplayName',''),
            'date':data.get('objectDate',''),'medium':data.get('medium',''),'dimensions':data.get('dimensions',''),
            'source_url':data.get('objectURL',''),'checked_at':checked_at,'metadata_rights':'CC0 selected open-access dataset',
            'image_rights':'CC0' if public else 'not_cleared','images':images,
            'review_status':'pending','publication_status':'not_published',
            'relations':[{'type':'external_identity','namespace':'wikidata','url':data['objectWikidata_URL']}] if data.get('objectWikidata_URL') else []}

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('provider',choices=['met']);p.add_argument('object_id',type=int);a=p.parse_args()
    if a.object_id<=0:p.error('Positive numeric object id required')
    endpoint=f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{a.object_id}'
    now=datetime.datetime.now(datetime.timezone.utc).isoformat()
    request=urllib.request.Request(endpoint,headers={'User-Agent':'AILLEURS-research/0.1 (exact-id human-requested lookup)','Accept':'application/json'})
    context=ssl.create_default_context(cafile='/etc/ssl/cert.pem')
    folder=ROOT/'research/intake';folder.mkdir(parents=True,exist_ok=True)
    try:
        with urllib.request.urlopen(request,context=context,timeout=15) as response:
            data=json.load(response)
        if data.get('objectID')!=a.object_id:raise ValueError('Provider identity mismatch')
        item=normalize_met(data,now)
    except Exception as exc:
        result={'checked_at':now,'provider':a.provider,'provider_id':str(a.object_id),'endpoint':endpoint,'status':'failed','error_type':type(exc).__name__}
        with (folder/'requests.jsonl').open('a') as out:out.write(json.dumps(result)+'\n')
        print(json.dumps(result));raise SystemExit(1)
    path=folder/(item['id'].replace(':','-')+'.json')
    # Exact provider id upsert; never merge title matches or overwrite approved records.
    if path.exists() and json.loads(path.read_text()).get('review_status')=='approved':
        raise SystemExit('Approved item preserved; review incoming update separately')
    path.write_text(json.dumps(item,ensure_ascii=False,indent=2)+'\n')
    result={'checked_at':now,'provider':a.provider,'provider_id':str(a.object_id),'endpoint':endpoint,'status':'received_for_review','path':str(path.relative_to(ROOT)),'title':item['title'],'images_cleared':len(item['images'])}
    with (folder/'requests.jsonl').open('a') as out:out.write(json.dumps(result,ensure_ascii=False)+'\n')
    print(json.dumps(result,ensure_ascii=False))

if __name__=='__main__':main()
