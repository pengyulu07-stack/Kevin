#!/usr/bin/env python3
import importlib.util, json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('source_intake',root/'scripts/ingest-source.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
sample={'objectID':436535,'title':'Work','isPublicDomain':False,'primaryImageSmall':'https://images.metmuseum.org/x.jpg','additionalImages':['https://evil.invalid/y.jpg']}
assert module.normalize_met(sample,'test')['images']==[]
sample['isPublicDomain']=True
assert len(module.normalize_met(sample,'test')['images'])==1
item=json.loads((root/'research/intake/met-436535.json').read_text())
assert item['provider_id']=='436535' and item['review_status']=='pending' and item['publication_status']=='not_published'
assert len(item['images'])==5 and all(image['rights']=='CC0' for image in item['images'])
print('PASS: real intake artifact identity; rights deny/allow and host restrictions; review/publication gates. No network request in this check.')
