import bz2,sys,re,json
import xml.etree.ElementTree as ET
src,out=sys.argv[1:3]; n=0
with bz2.open(src) as f, open(out,'w') as o:
    t=None
    for ev,el in ET.iterparse(f):
        g=el.tag.rsplit('}',1)[-1]
        if g=='page':
            ns=el.find('{*}ns').text; ti=el.find('{*}title').text; tx=el.find('{*}revision/{*}text').text or ''
            if ns=='0' and '{{-ca-}}' in tx.replace(' ',''): o.write(json.dumps([ti,tx],ensure_ascii=False)+'\n'); n+=1
            el.clear()
print(n)
