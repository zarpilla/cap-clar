import json,re,sys,glob,collections
import xml.etree.ElementTree as ET
freq={}
for i,l in enumerate(open('fonts/ca_50k.txt')):
    w=l.split()[0]; freq.setdefault(w,i+1)
# Softcatalà: cat -> eng
sc=collections.defaultdict(list)
for f in glob.glob('fonts/ec/diccionari/*.xml'):
    for e in ET.parse(f).iter('e'):
        for c in e.findall('cat'):
            for g in e.findall('eng'):
                if c.text and g.text: sc[c.text.strip()].append(g.text.strip())
def neteja(s):
    s=re.sub(r'<!--.*?-->|<ref.*?(</ref>|/>)','',s,flags=re.S)
    s=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',s)
    marques=re.findall(r'\{\{(?:marca|marca-nocat|q|e-propi)\|([^}]*)\}\}',s)
    s=re.sub(r'\{\{(?:marca|marca-nocat|q)\|[^}]*\}\}','',s)
    s=re.sub(r'\{\{(?:e|m|terme|l)\|ca\|([^}|]*)[^}]*\}\}',r'\1',s)
    s=s.replace("'''",'').replace("''",'')
    return re.sub(r'\s+',' ',s).strip(),'|'.join(marques)
r=[]; motiu=collections.Counter()
for l in open('ca.jsonl'):
    w,x=json.loads(l)
    if not re.fullmatch(r"[a-zà-ÿ·]{2,16}(-[a-zà-ÿ]+)?",w): continue
    m=re.search(r'==\s*\{\{\s*-ca-\s*\}\}\s*==(.*?)(?=\n==\s*\{\{|\Z)',x,re.S)
    if not m: continue
    for cap,cos in re.findall(r'===\s*(Nom|Adjectiu|Verb)\s*\d*\s*===\n(.*?)(?=\n===[^=]|\Z)',m[1],re.S):
        if not re.search(r'\{\{ca-(nom|adj|verb)[|}]',cos): continue
        gen=re.search(r'\{\{ca-nom\|([^|}]*)',cos)
        defs=[neteja(d) for d in re.findall(r'^#\s*([^#:*\s].*)$',cos,re.M)]
        blocs=re.findall(r'\{\{t-inici(?:\|([^}]*))?\}\}(.*?)\{\{t-final',cos,re.S)
        ens=[]
        for g,b in blocs:
            li=re.search(r'^\*\s*\{\{en\}\}:(.*)$',b,re.M)
            ens.append((g,re.findall(r'\{\{trad\|en\|([^}|]*)',li[1]) if li else []))
        sin=re.search(r'\{\{-sin-\}\}(.*?)(?=\n\{\{-|\n=|\Z)',cos,re.S)
        r.append(dict(w=w,c={'Nom':'n','Adjectiu':'a','Verb':'v'}[cap],g=(gen[1] if gen else ''),defs=defs,en=ens,sc=list(dict.fromkeys(sc.get(w,[])))[:12],f=freq.get(w,99999),sin=re.findall(r'\[\[([^\]|#]*)',sin[1]) if sin else []))
json.dump(r,open('tot.json','w'),ensure_ascii=False)
q=[x for x in r if x['defs'] and any(e for _,e in x['en'])]
print(len(r),'lemes;',len(q),'amb def i en;')
for lim in (3000,10000,20000,50000,99998): print(lim,sum(x['f']<=lim for x in r),sum(x['f']<=lim for x in q))
print('rar amb tot',sum(x['f']>50000 for x in q))
import random; random.seed(3)
for x in random.sample([x for x in q if x['f']<50000],25): print(x['w'],x['c'],x['g'],x['f'],'|',x['defs'][:2],'|',x['en'][:2],'|',x['sc'][:4])
print('--- rars')
for x in random.sample([x for x in q if x['f']>50000],25): print(x['w'],x['c'],x['f'],'|',x['defs'][:1],'|',x['en'][:1],'|',x['sc'][:4])
