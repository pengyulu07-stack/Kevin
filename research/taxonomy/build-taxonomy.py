#!/usr/bin/env python3
"""Build a provenance-preserving vocabulary, never assign genres to works or colors."""
from pathlib import Path
import datetime,json
ROOT=Path(__file__).resolve().parents[2];FOLDER=ROOT/'research/taxonomy'
snapshot=json.loads((FOLDER/'musicbrainz-core-genres.json').read_text());now='2026-12-02';checked=snapshot['checked_at']
concepts=[{'id':'musicbrainz:'+row['id'],'label':row['name'],**({'disambiguation':row['disambiguation']} if row.get('disambiguation') else {})} for row in snapshot['genres']]
by_name={row['label']:row for row in concepts}
lexical_entities=0
mappings=[]
for label,qid in [('city pop','Q11307326'),('trip hop','Q205560')]:
 path=FOLDER/f'wikidata-{qid}.json'
 if not path.exists():continue
 entity=json.loads(path.read_text())['entities'][qid];row=by_name[label];row['labels']={lang:value['value'] for lang,value in entity.get('labels',{}).items()}
 row['aliases']=[{'value':alias['value'],'locale':lang,'source_id':'wikidata-core','url':f'https://www.wikidata.org/wiki/{qid}'} for lang,values in entity.get('aliases',{}).items() for alias in values]
 row['lexical_provenance']={'source_id':'wikidata-core','provider_id':qid,'revision':entity.get('lastrevid'),'artifact':str(path.relative_to(ROOT)),'assertion':'provider_labels_not_human_translation_review'}
 if label=='city pop':row['facet_assertions']=[{'type':'region','value':'Japan','relation':'origin_area','assertion':'provider_statement','confidence':None,'provenance':{'source_id':'musicbrainz-core','url':'https://musicbrainz.org/genre/'+row['id'].split(':')[1],'source_position':'Relationships / from','checked_at':now},'not_user_location':True}]
 mappings.append({'from':row['id'],'to':{'provider':'wikidata','id':qid},'type':'external_identity','provenance':{'url':'https://musicbrainz.org/genre/'+row['id'].split(':')[1],'source_position':'Relationships / Wikidata','checked_at':now},'confidence':{'provider_link_verified':True,'independent_ontology_equivalence':None}})
 lexical_entities+=1
relations=[]
def edge(a,b,kind,source,position):
 relations.append({'id':'mb-relation-'+str(len(relations)+1),'from':by_name[a]['id'],'to':by_name[b]['id'],'type':kind,'assertion':'provider_statement','confidence':None,'provenance':{'source_id':'musicbrainz-core','url':'https://musicbrainz.org/genre/'+by_name[source]['id'].split(':')[1],'source_position':position,'checked_at':now},'cultural_review':'not_independently_verified'})
edge('city pop','pop','broader','city pop','Relationships / subgenre of')
edge('neo-city pop','city pop','broader','city pop','Relationships / subgenres')
edge('city pop','j-pop','influenced','city pop','Relationships / influenced genres')
edge('city pop','pop kreatif','influenced','city pop','Relationships / influenced genres')
edge('trip hop','downtempo','broader','trip hop','Relationships / subgenre of')
edge('hip hop','trip hop','influenced','trip hop','Relationships / influenced by')
edge('trip hop','barber beats','influenced','trip hop','Relationships / influenced genres')
data={'schema_version':1,'generated_at':now,'status':'catalog_snapshot_with_limited_semantic_enrichment','coverage':{'provider_reported_genres':snapshot['reported_count'],'imported_core_identities':len(concepts),'complete_for_provider_snapshot':True,'raw_api_pages':23,'lexically_enriched_concepts':lexical_entities,'provider_relation_assertions':len(relations),'independently_musicologically_deep_reviewed':0,'genre_to_work_assignments':0,'unsupported_facets':['style','scene','era','movement'],'limitations':['Provider genre status does not settle scholarly or community disputes.','Flat directory import is not 2228 research records.','Only two concepts have cross-provider language labels; multilingual coverage is incomplete.','No imported work-to-genre votes or personal preference data.']},
'sources':[{'id':'musicbrainz-core','name':'MusicBrainz core genre identities','url':'https://musicbrainz.org/ws/2/genre/all?fmt=json','entity_base':'https://musicbrainz.org/genre/','checked_at':checked,'license':'CC0-1.0','rights_url':'https://musicbrainz.org/doc/MusicBrainz_Database','included_fields':['name','MBID','disambiguation','selected core relations'],'excluded_fields':['user genre votes','genre-to-work tag associations','annotations','ratings','images'],'rate_limit':'at most one request per second; 503 bounded backoff'},{'id':'wikidata-core','name':'Wikidata structured labels and aliases','url':'https://www.wikidata.org/','entity_base':'https://www.wikidata.org/wiki/','checked_at':now,'license':'CC0-1.0','rights_url':'https://www.wikidata.org/wiki/Wikidata:Licensing','included_fields':['labels','aliases','revision ids'],'excluded_fields':['article prose','images']}],
'facet_types':['genre','style','scene','region','era','movement'],
'concept_defaults':{'kind':'genre','source_id':'musicbrainz-core','aliases':[],'review_status':'catalog_imported_not_culturally_reviewed','confidence':{'catalog_identity':1,'cultural_classification':None,'calibrated':False},'provenance':{'assertion':'provider_catalog_identity','reading_depth':'machine_ingested_validated_not_individually_read'}},
'concepts':concepts,'relations':relations,'mappings':mappings,
'constraints':{'default_search_limit':12,'maximum_search_results':20,'blank_query_results':0,'auto_assign_work_genres':False,'genre_to_visual_mapping':False,'genre_as_personal_attribute':False,'hierarchy_is_provider_assertion':True,'broader_and_influence_are_distinct':True,'unknown_relation_is_not_false':True}}
(ROOT/'public/music-taxonomy.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
print(json.dumps({'concepts':len(concepts),'relations':len(relations),'lexical_concepts':lexical_entities,'aliases':sum(len(c.get('aliases',[])) for c in concepts),'file_bytes':(ROOT/'public/music-taxonomy.json').stat().st_size}))
