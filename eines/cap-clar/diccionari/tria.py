import json,re,collections,unicodedata
K=collections.defaultdict(set)
for l in open('fonts/kaikki.org-dictionary-Catalan.jsonl'):
    e=json.loads(l)
    for s in e.get('senses',[]):
        if 'form-of' in s.get('tags',[]): continue
        for g in s.get('glosses',[])[-1:]:
            for p in re.split(r'[,;/]| or ',re.sub(r'\([^)]*\)','',g)): K[e['word']].add(re.sub(r'^(to|a|an|the) ','',p.strip().lower()))
pla=lambda s:unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
arr=lambda s:{t[:5] for t in re.findall(r'[a-z]{4,}',pla(s))}
MAL_M=re.compile(r'antic|arca|obsolet|desus|vulg|groller|ofensi|despect|pejor|castell|incorrect|no normat|calc|dialect|balear|mallorq|menorq|eivis|valenci|rossell|septentr|alguer|nord-occ|ribagor|pallar|argot|calo|infantil|eufem|poc us|sex|eroti|historic|anglicisme',re.I)
MAL_D=re.compile(r'sexu|sexe|genital|penis|vagin|prostitu|eròti|excrement|femta|defeca|orina|semen|masturb|coit|suïcid|nazi|drogu|estupefaent|cadàver|tortur|viola[rc]|assassin|insult|despect|homosex|testicl|anus|mamell|menstru|esclau|racis|tumor|cancer|càncer|demèn|ví?sceres|execuc|decapit|\bmatar\b|genocid|afusell|\bcul\b|natges|prepuci|avort|canviar de gènere|\{|\}|<|http|\[|\]|[Aa]ccepci|^Vegeu|^Variant|^Forma |^Sinònim|^Plural|^Participi|^Gerundi|^Femení|^Originari|^Natural d|^Habitant|^Relatiu o pertanyent a [A-Z]|^Relatiu (o pertanyent )?(a|al|als|a la|a l.)\s*[A-ZÀÈÉÍÒÓÚ]|lletra de l.alfabet|^Propi (de|d)|^Abreviatura|^Nom (propi|de lletra)|^Persona (originària|nascuda|natural)')
MAL_W=set('drogoaddicte puta puto merda collons cony polla follar cagar cagada pixar pixada titola cul pet teta tetes bordell gai lesbiana marica maricó negre moro gitano orgasme porno violar nazi negrer suïcidi cadàver heroïna cocaïna haixix marihuana sida càncer bastard bagassa prostituta condó preservatiu esperma vulva clítoris excitar nigger morfina'.split())
T=json.load(open('tot.json')); out={}; vist=set(); mot=collections.Counter()
for x in T:
    w=x['w']
    if w in vist or w in MAL_W or len(w)<2: mot['repetida o lletja']+=1; continue
    vist.add(w)
    if not any(e for _,e in x['en']): mot['sense en']+=1; continue
    conf=set(re.sub(r'^to ','',s.lower()) for s in x['sc'])|K[w]
    best=None
    for i,(d,m) in enumerate(x['defs'][:1]):
        if MAL_M.search(m) or MAL_D.search(d) or not 8<=len(d)<=150: continue
        cand=[(len(arr(g)&arr(d)) if g else (1 if i==0 else 0),-j,g,es) for j,(g,es) in enumerate(x['en']) if es]
        if not cand: continue
        s,_,g,es=max(cand,key=lambda c:c[:2])
        if s==0 and not(i==0 and len(x['defs'])==1): continue
        es=[e for e in es if re.fullmatch(r"[A-Za-z' \-]{1,18}",e)]
        bo=[e for e in es if re.sub(r'^to ','',e.lower()) in conf]
        if not bo: mot['en sense confirmar']+=1; continue
        best=(d,bo[:2],i); break
    if not best: mot['sense def bona']+=1; continue
    d=best[0].rstrip(' .;:'); d=re.sub(r"\s+([,.;])",r'\1',d).replace('’',"'"); d=d[0].upper()+d[1:]
    if '|' in d or '`' in d: continue
    f=x['f']; b=1 if f<=3000 else 2 if f<=10000 else 3 if f<=24000 else 4 if f<=50000 else 5
    en=[('to ' if x['c']=='v' else '')+re.sub(r'^to ','',e) for e in best[1]]
    if b==5 and not x['sc']: mot['rara sense Softcatalà']+=1; continue
    # la definició porta la mateixa paraula (o l'arrel)? Llavors no serveix d'endevinalla
    diu=pla(w)[:max(4,len(w)-3)] in pla(d)
    out[w]=dict(w=w,c=x['c'],g=x['g'],b=b,d=d,en=en,x=int(diu),f=f,sin=x['sin'])

FORA=set("""va si sí he més jo tot ser molt aquest era seu estic tots pot tens passa mateix millor estar massa nostre quin sentit escolta faig qualsevol algun aquell contra quant sota vostre menys mans
fes marxar mena molta sola posa troba feu saga través major mon ai alta fi clara busca partir pols bord torn cau feta presa crema humor rossa marge esbrinar tira toca creu parla fet poder dir pas pla greu dol
mort morir difunt assassí assassinar criminal maleït víctima idiota estúpid droga esclau boig bogeria suïcida tortura torturar massacre massacrar homicidi psicòpata terrorisme tumor maníac bombardejar bombardeig manicomi addicte addicció traficant apunyalar tiroteig execució condemnat cremada hemorràgia trauma embaràs ximple babau hepatitis
deixat tret vist usat missió interior curs vot terme saló oscar cardar pegat bus peixos adonis violat planejar seca call cora xip creixen escòcia lleva pallissa marina bassa inversió invertir contenidor entrant aprovat fart travessa mola apunt polo rodona relacionat indicat llegat pal batuda bufet cobrar eixir pas pes web pro súper par lament menor solà deixant barri1 cinta tema1 tom canviat vinent junt llevat raig pica far1 cimera pol ocupa anterior estalvis afer posar1 convidat1 anomenada test1 pela forma1 dames americana americà compte1 desfet sa real fal mig1 passat1 parat port1 altura colònia hòstia infernal cop1 plana piló fitxa distreure registrar localitzar saludable xifrat dona1 deu set nou sis onze emir iber regent secundari estada aplicació realitzar confondre advertir bol dot resta obra escac consulta rastreig incumbència enfront refredat1 piratejar canceller taló closca companyia direcció portar plaça plata llista corb marc broma barri truita sol llar vídeo serra sala
supremacista paramilitar natja jurat jurar condicional component guanyador perdedor escrit culpable conferència""".split())
A_MA="""sol|n|Estrella que ens dona llum i escalfor durant el dia|sun
barri|n|Cadascuna de les parts en què es divideix una ciutat o un poble|neighbourhood
broma|n|Cosa que es fa o es diu per fer riure|joke
truita|n|Plat d'ous batuts i fregits a la paella|omelette
plata|n|Metall preciós de color blanc brillant|silver
plaça|n|Espai ample i obert d'un poble, envoltat de cases|square
corb|n|Ocell gros, de plomes ben negres|raven,crow
marc|n|Peça que envolta un quadre o una porta|frame
llista|n|Conjunt de noms o de coses escrits l'un sota l'altre|list
portar|v|Dur una cosa d'un lloc a un altre|to carry,to bring
llar|n|Casa on viu una família|home
serra|n|Eina amb una fulla de dents per tallar fusta|saw
sala|n|Habitació gran on es fa vida o es rep la gent|living room,hall
companyia|n|Fet d'estar amb algú, de no estar sol|company
bassa|n|Clot ple d'aigua, més petit que un estany|pond
closca|n|Coberta dura dels ous, les nous o els cargols|shell
barret|n|Peça que es porta al cap, amb ala al voltant|hat
colònia|n|Aigua perfumada que es posa a la pell|cologne
curs|n|Temps que duren les classes en un any|course
pal|n|Tros de fusta llarg, rodó i prim|stick,pole
taló|n|Part de darrere del peu|heel
raig|n|Línia de llum que surt del sol o d'un llum|ray
passadís|n|Espai llarg i estret que porta a les habitacions d'una casa|corridor
americana|n|Jaqueta de vestir, amb solapes i botons|jacket
cinta|n|Tira de roba, llarga i estreta|ribbon
pica|n|Lloc de la cuina on es renten els plats|sink
llista|n|Conjunt de noms o de coses escrits l'un sota l'altre|list
creu|n|Figura de dues ratlles que es travessen|cross
humor|n|Manera d'estar d'una persona, alegre o trista|mood
aixeta|n|Peça que s'obre i es tanca per fer sortir l'aigua|tap
paraigua|n|Estri portàtil que serveix per protegir-se de la pluja|umbrella
"""
NET=re.compile(r'\bmort[sa]?\b|\bmorir|matar|suïcid|cadàver|assass|ferida greu|violència|^Dit de qui pateix')
ESP=re.compile(r'\b(sordmut|deficient mental|retardat|subnormal|invàlid)\b')
L=[]
for x in out.values():
    w=x['w']
    if len(w)<3 and w not in('os','ou','pa','vi','te','sa','mà','nu','ús','or') or w in FORA or NET.search(x['d']) or ESP.search(x['d']): continue
    x['d']=re.sub(r'^[\s,;.]+','',x['d']).replace('dóna','dona').replace('sóc','soc').replace('fruït','fruit').replace(' per què un ',' perquè un '); x['d']=x['d'][0].upper()+x['d'][1:]
    if w in("frase","pànic"): x['en']=[e.lower() for e in x['en']]
    L.append(x)
ja={x['w']:x for x in L}
for l in A_MA.strip().split('\n'):
    w,c,d,e=l.split('|'); f=next((t['f'] for t in T if t['w']==w),3000)
    x=dict(w=w,c=c,g='',b=min(2,1 if f<=3000 else 2),d=d,en=e.split(','),x=0,f=f,sin=[])
    if w in ja: ja[w].update(x)
    else: L.append(x); ja[w]=x
L.sort(key=lambda x:(x['b'],pla(x['w'])))
json.dump(L,open('tria.json','w'),ensure_ascii=False)
# sinònims: només els que també són al diccionari, del mateix tipus
for x in L: x['sin']=[s for s in dict.fromkeys(x['sin']) if s in ja and ja[s]['c']==x['c'] and s!=x['w']][:3]
import sys
if len(sys.argv)>1:
    with open(sys.argv[1],'w') as o:
        o.write("// Diccionari de Cap clar: paraula|mena (n, a, v)|banda d'ús (1: molt corrent ... 5: rara)|1 si el significat ja porta la paraula|significat|en anglès|sinònims\n// Generat amb eines/cap-clar/diccionari/ (no l'editeu a mà). Significats i traduccions del Viccionari (CC BY-SA 4.0), contrastats amb el\n// diccionari anglès-català de Softcatalà (CC BY 4.0) i el Wiktionary. Aquest fitxer, per tant, és CC BY-SA 4.0.\nexport const DIC = String.raw`")
        o.write('\n'.join('|'.join([x['w'],x['c'],str(x['b']),str(x['x']),x['d'],','.join(x['en']),','.join(x['sin'])]) for x in L)+"`.split('\\n').map(l => { const [w, c, b, x, d, en, s] = l.split('|'); return { w, c, b: +b, x: +x, d, en: en.split(','), s: s ? s.split(',') : [] } });\n")
print(len(L),collections.Counter(x['b'] for x in L),'amb sinònims',sum(bool(x['sin']) for x in L))
