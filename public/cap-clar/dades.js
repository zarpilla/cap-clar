// Paraules, dites i preguntes. Les categories no comparteixen cap paraula amb la seva «propera» (L'intrús).
const p = s => s.split(',').map(x => { const [e, w] = x.trim().split(' '); return { e, w } });
export const DIBUIXOS = {
  fruita: p('🍎 poma,🍐 pera,🍊 taronja,🍋 llimona,🍌 plàtan,🍉 síndria,🍇 raïm,🍓 maduixa,🍒 cirera,🍑 préssec,🍍 pinya,🍈 meló,🥝 kiwi,🥥 coco,🥭 mango,🫐 nabiu'),
  menjar: p('🍞 pa,🥚 ou,🧀 formatge,🍫 xocolata,🍯 mel,🥛 llet,🍪 galeta,🍰 pastís,🍚 arròs,🍷 vi,🥕 pastanaga,🥔 patata,🍆 albergínia,🥒 cogombre,🥖 barra,🥗 amanida,🍲 sopa,🍦 gelat,🍬 caramel,🧈 mantega,🧅 ceba,🧄 all,🌽 panotxa,🥜 cacauet,🌰 castanya,🫒 oliva,🧂 sal,🍺 cervesa,☕ cafè,🥪 entrepà,🍤 gamba,🥩 carn'),
  mamifers: p('🐶 gos,🐱 gat,🐴 cavall,🐮 vaca,🐷 porc,🐰 conill,🐑 ovella,🐐 cabra,🦁 lleó,🐯 tigre,🐘 elefant,🐻 ós,🐺 llop,🦊 guineu,🐭 ratolí,🐪 camell,🐒 mico,🦒 girafa,🦓 zebra,🦔 eriçó,🐿️ esquirol,🦇 ratpenat,🐋 balena,🐬 dofí,🦭 foca,🦌 cérvol,🦏 rinoceront,🦛 hipopòtam,🦘 cangur,🦍 goril·la,🐗 senglar,🦦 llúdria,🦡 teixó'),
  ocells: p('🐔 gallina,🦆 ànec,🦉 mussol,🦅 àguila,🐧 pingüí,🐓 gall,🦢 cigne,🦚 paó,🦜 lloro,🕊️ colom,🦩 flamenc,🐤 pollet'),
  altresbesties: p('🐢 tortuga,🐸 granota,🐍 serp,🦎 sargantana,🐊 cocodril,🐌 cargol,🐝 abella,🦋 papallona,🐜 formiga,🕷️ aranya,🦂 escorpí,🐙 pop,🦀 cranc,🦈 tauró,🐞 marieta'),
  transports: p('🚗 cotxe,🚌 autobús,🚲 bicicleta,🚂 tren,✈️ avió,🚢 vaixell,🚁 helicòpter,🚕 taxi,🚜 tractor,🚑 ambulància,🏍️ moto,🚚 camió,🚀 coet,⛵ veler,🛴 patinet,🚋 tramvia'),
  roba: p('👗 vestit,👖 pantalons,👔 camisa,👒 barret,👞 sabata,👕 samarreta,🧦 mitjons,🧤 guants,🧣 bufanda,🧥 abric,👢 bota,👓 ulleres,👜 bossa,💍 anell,👑 corona'),
  musica: p('🎸 guitarra,🎹 piano,🎻 violí,🎺 trompeta,🥁 tambor,🎷 saxòfon,🪗 acordió,🔔 campana'),
  casa: p('🚪 porta,🔑 clau,📺 televisor,☎️ telèfon,🛁 banyera,💡 bombeta,⏰ despertador,✂️ tisores,☂️ paraigua,📷 càmera,🛏️ llit,🪑 cadira,🛋️ sofà,🧹 escombra,🪣 galleda,🧽 esponja,🧼 sabó,🪞 mirall,🕯️ espelma,🔨 martell,🪜 escala,🧺 cistella,📻 ràdio,🧸 osset,🔪 ganivet,🥄 cullera,🍴 coberts,🪡 agulla,🧵 fil,🖼️ quadre,📖 llibre,✏️ llapis,✉️ sobre,🎁 regal,🪥 raspall'),
  natura: p('🌹 rosa,🌲 avet,☀️ sol,🌙 lluna,⭐ estrella,🍄 bolet,🔥 foc,🌵 cactus,🌻 gira-sol,🍀 trèvol,🌈 arc,☁️ núvol,⚡ llamp,❄️ neu,🌊 onada,💧 gota,🌋 volcà,🏝️ illa,⛰️ muntanya,🍂 fulla'),
  esports: p('⚽ pilota,🎾 raqueta,🎳 bitlles,🎲 dau,🪁 estel,🛷 trineu,🏆 copa,🥊 boxa,🎣 pesca,🏹 arquer,♟️ escacs,🎈 globus'),
  llocs: p('⛪ església,🏰 castell,🏠 casa,🏥 hospital,🏫 escola,🌉 pont,⛲ font,🏖️ platja,⛺ tenda,🎪 circ,🏭 fàbrica,🏟️ estadi'),
};
export const NOM = {
  fruita: 'Fruites', menjar: 'Coses de menjar', mamifers: 'Mamífers', ocells: 'Ocells', transports: 'Transports', roba: 'Roba i calçat',
  musica: 'Instruments de música', casa: 'Coses de casa', natura: 'Natura', verdura: 'Verdures i hortalisses', rius: 'Rius',
  ciutats: 'Ciutats catalanes', capitals: 'Capitals d\'Europa', paisos: 'Països d\'Europa', pintors: 'Pintors', escriptors: 'Escriptors catalans',
  corda: 'Instruments de corda', vent: 'Instruments de vent', arbres: 'Arbres', flors: 'Flors', eines: 'Eines', mobles: 'Mobles',
  altresbesties: 'Altres bèsties', esports: 'Jocs i esports', llocs: 'Llocs i edificis',
  parents: 'Família', cos: 'Parts del cos', cuina: 'Estris de cuina', metalls: 'Metalls', temps: 'El temps que fa', escola: 'Coses d\'escola', colors: 'Colors', comarques: 'Comarques', plats: 'Plats de casa', herbes: 'Herbes i espècies', balls: 'Balls', vaixells: 'Embarcacions',
  oficis: 'Oficis', peixos: 'Peixos', insectes: 'Insectes',
};
const t = s => s.split(' ');
export const PARAULES = {
  verdura: t('enciam col espinacs carxofa pebrot ceba mongeta pastanaga bròquil carbassó tomàquet rave nap porro api bleda escarola endívia coliflor carbassa espàrrec cogombre albergínia pèsol fava moniato remolatxa rúcula'),
  rius: t('Ebre Segre Ter Llobregat Fluvià Besòs Francolí Tordera Foix Gaià Noguera Cardener Anoia Onyar Danubi Sena Rin Tàmesi Nil Volga Amazones'),
  ciutats: t('Girona Lleida Tarragona Vic Reus Manresa Figueres Olot Igualada Tortosa Mataró Granollers Sabadell Terrassa Berga Ripoll Tàrrega Cervera Balaguer Solsona Valls Blanes Amposta Mollerussa'),
  capitals: t('París Roma Londres Lisboa Madrid Berlín Viena Atenes Praga Varsòvia Budapest Estocolm Oslo Copenhaguen Dublín Sofia Bucarest Zagreb Tallinn Riga Vílnius Hèlsinki'),
  paisos: t('França Itàlia Portugal Grècia Alemanya Suècia Noruega Polònia Àustria Hongria Irlanda Islàndia Dinamarca Finlàndia Romania Bulgària Croàcia Eslovènia Eslovàquia Estònia Letònia Lituània Malta Xipre'),
  pintors: t('Miró Dalí Picasso Goya Velázquez Casas Fortuny Rusiñol Nonell Mir Tàpies Monet Renoir Cézanne Gauguin Matisse Rembrandt Vermeer Klimt Rafael'),
  escriptors: t('Rodoreda Verdaguer Maragall Pla Espriu Guimerà Oller Llull Martorell Carner Foix Calders Roig Pedrolo Manent Riba Fuster Estellés Sagarra Porcel'),
  corda: t('guitarra violí violoncel contrabaix arpa mandolina viola llaüt banjo bandúrria lira cítara ukulele guitarró'),
  vent: t('trompeta flauta clarinet saxòfon trombó oboè tenora tible fagot tuba flabiol gralla trompa harmònica fiscorn dolçaina corneta'),
  arbres: t('pi alzina roure faig avet pollancre om plàtan xiprer salze castanyer noguera olivera ametller cirerer bedoll freixe til·ler eucaliptus acàcia palmera garrofer'),
  flors: t('rosa clavell margarida lliri tulipa gerani gessamí rosella hortènsia orquídia camèlia violeta pensament begònia petúnia narcís dàlia crisantem gardènia azalea nenúfar'),
  eines: t('martell serra tornavís alicates tenalles aixada pala pic rasclet falç dalla llima trepant enclusa destral ribot paleta cisell'),
  mobles: t('cadira taula armari sofà calaixera prestatge butaca llit tauleta escriptori tamboret banc bagul bressol còmoda vitrina biblioteca penjador'),
  oficis: t('fuster forner mestra pagès sabater barber modista pastor carnisser peixater jardiner cuiner cambrer bomber carter infermera advocada periodista rellotger llauner electricista pintor pescador miner ferrer cisteller metge'),
  ocells: t('gallina ànec mussol àguila pingüí oreneta gavina merla cigonya perdiu colom pardal cadernera rossinyol garsa corb òliba voltor falcó pit-roig puput cigne flamenc estruç guatlla faisà lloro canari tórtora'),
  peixos: t('sardina lluç tonyina bacallà rap orada seitó llobarro salmó truita llenguado moll congre anguila sorell verat rèmol mero carpa turbot'),
  insectes: t('mosca formiga abella papallona mosquit escarabat grill vespa puça libèl·lula cigala llagosta marieta arna borinot tàvec xinxa tèrmit'),
  parents: t('pare mare avi àvia fill filla germà germana oncle tia nebot neboda cosí cosina sogre sogra gendre jove cunyat cunyada besavi padrina'),
  cos: t('mà peu braç cama genoll colze espatlla esquena coll front nas orella boca llavi dent ungla turmell canell barbeta galta cella panxa melic dit'),
  cuina: t('olla paella cassola cassó cullerot espàtula colador ratllador morter ganivet forquilla cullera plat got tassa gerra safata rodet embut obridor escumadora'),
  metalls: t('ferro coure plom estany zinc alumini níquel crom titani mercuri platí bronze acer llautó'),
  temps: t('pluja neu vent boira calamarsa tempesta tramuntana garbí xaloc mestral llevant gebre rosada xàfec ruixat ventada calitja'),
  escola: t('llibreta llapis goma regle pissarra guix motxilla bolígraf retolador compàs estoig pupitre llibre maquineta carpeta quadern'),
  colors: t('vermell blau verd groc blanc negre gris marró lila taronja rosa granat ocre turquesa beix malva'),
  comarques: t('Osona Bages Garrotxa Cerdanya Berguedà Ripollès Empordà Selva Maresme Vallès Garraf Penedès Anoia Segarra Urgell Garrigues Priorat Montsià Ribera Pallars Solsonès Barcelonès Moianès'),
  plats: t('escudella canelons paella fricandó escalivada truita croquetes mandonguilles sopa estofat suquet empedrat esqueixada samfaina fideuà macarrons crema botifarra'),
  herbes: t('farigola romaní julivert orenga alfàbrega menta llorer sàlvia fonoll comí safrà pebre canyella gingebre anet cúrcuma nou-moscada sajolida camamilla'),
  balls: t('sardana vals tango pasdoble jota bolero rumba masurca polca samba salsa flamenc txa-txa-txa contradansa'),
  vaixells: t('barca veler llagut canoa piragua galera góndola transbordador iot submarí petrolier rai fragata caravel·la patera'),
};
for (const k in DIBUIXOS) PARAULES[k] ??= DIBUIXOS[k].map(x => x.w);
export const PROPERES = [['rius', 'ciutats'], ['capitals', 'paisos'], ['pintors', 'escriptors'], ['corda', 'vent'], ['arbres', 'flors'],
  ['eines', 'mobles'], ['corda', 'balls'], ['herbes', 'flors'], ['comarques', 'ciutats'], ['rius', 'comarques'], ['parents', 'oficis'], ['plats', 'verdura'], ['cos', 'roba'], ['escola', 'cuina'], ['metalls', 'eines'], ['temps', 'metalls'], ['fruita', 'verdura'], ['mamifers', 'ocells'], ['peixos', 'insectes'], ['oficis', 'eines']];
export const DITES = `Qui no vulgui pols,|que no vagi a l'era.
Qui matina,|fa farina.
A poc a poc|i bona lletra.
De mica en mica|s'omple la pica.
Qui canta,|els seus mals espanta.
Val més boig conegut|que savi per conèixer.
Tal faràs,|tal trobaràs.
Qui dia passa,|any empeny.
Per l'abril,|cada gota val per mil.
A l'estiu,|tota cuca viu.
Pel juny,|la falç al puny.
Cel rogent,|pluja o vent.
Gat escaldat,|amb aigua tèbia en té prou.
Qui té boca,|s'equivoca.
Qui té padrins,|es bateja.
Roda el món|i torna al Born.
Pagant,|Sant Pere canta.
Al pot petit|hi ha la bona confitura.
No diguis blat|fins que no sigui al sac i ben lligat.
Quan el mal ve d'Almansa,|a tots alcança.
Qui paga,|mana.
Feta la llei,|feta la trampa.
Els testos|s'assemblen a les olles.
D'on no n'hi ha,|no en pot rajar.
Bon vent|i barca nova.
Qui la fa,|la paga.
Més val tard|que mai.
Més val prevenir|que curar.
Qui avisa|no és traïdor.
Una flor|no fa estiu.
Ull per ull,|dent per dent.
Qui tot ho vol,|tot ho perd.
A cavall regalat,|no li miris el dentat.
Mans fredes,|cor calent.
Si la Candelera plora,|l'hivern és fora.
Aigua passada|no mou molí.
Qui busca,|troba.
De Joans, Joseps i ases,|n'hi ha a totes les cases.
Cada terra|fa sa guerra.
Com més serem,|més riurem.
Fes bé|i no miris a qui.
Qui no s'arrisca,|no pisca.
Gos que lladra|no mossega.
Any de neu,|any de Déu.
Pel gener,|tanca la porta i encén el braser.
L'home proposa|i Déu disposa.
Tants caps,|tants barrets.
Barcelona és bona|si la bossa sona.
Hostes vingueren|que de casa ens tragueren.
Qui no té cap,|ha de tenir cames.`.split('\n').map(x => x.split('|'));
export const CONVERSES = `Quin era el teu joc preferit quan eres petit o petita?
Què es menjava a casa teva els dies de festa?
Com era el carrer on vas créixer?
Quina cançó et fa venir ganes de ballar?
Quina va ser la teva primera feina?
Recordes algun mestre o alguna mestra? Com era?
Com passàveu els estius?
Quin plat et surt millor? Com es fa?
Quin viatge recordes amb més ganes?
Quina pel·lícula tornaries a veure?
Què feies els diumenges quan eres jove?
Quina olor et porta un bon record?
Qui t'ha fet riure més a la vida?
Com es celebrava la festa major al teu poble o barri?
Quin invent t'ha canviat més la vida?
Recordes la primera vegada que vas veure el mar?
Quin animal has tingut o hauries volgut tenir?
Com vas conèixer el teu millor amic o la teva millor amiga?
Quin consell donaries a algú de vint anys?
Què t'agradava més de l'escola? I què menys?
Quina roba et posaves per anar a mudar?
Quin arbre o quina flor t'agrada més? Per què?
Com escalfàveu la casa a l'hivern?
Quin programa de ràdio o de televisió no et perdies mai?
Quina és la cosa més bonica que t'han regalat?
Si demà poguessis anar on volguessis, on aniries?
Què has après a fer amb les mans?
Quina estació de l'any t'agrada més? Què hi fas?
Quina dita deien sempre a casa teva?
Què t'ha fet contenta o content aquesta setmana?`.split('\n');
// Cultura: pregunta|bona|tres de dolentes
const q = s => s.trim().split('\n').map(l => { const [p, b, ...m] = l.split('|'); return { p, b, m } });
export const CULTURA = [q(`
Quants dies té una setmana?|7|5|6|8
Quin mes ve després de l'abril?|Maig|Juny|Març|Agost
Quina festa és el 23 d'abril?|Sant Jordi|Sant Joan|La Mercè|Sant Esteve
Quina nit s'encenen fogueres?|La de Sant Joan|La de Reis|La de Cap d'Any|La de Tots Sants
Què es menja per Tots Sants?|Panellets|La mona|Torrons|Neules
Qui porta regals la nit del 5 de gener?|Els Reis|El Tió|Els gegants|Sant Jordi
De quina fruita es fa el vi?|Del raïm|De la poma|De la pera|De la taronja
Quants anys té un segle?|100|10|50|1.000
Quants minuts té una hora?|60|30|100|24
Quin animal fa la mel?|L'abella|La mosca|La papallona|La formiga
Quina estació ve després de l'estiu?|La tardor|L'hivern|La primavera|Cap
Quina dansa es balla en rotllana a Catalunya?|La sardana|El vals|El tango|El pasdoble
Quin dia és Nadal?|El 25 de desembre|L'1 de gener|El 6 de gener|El 24 de juny`), q(`
Qui va pintar el «Guernica»?|Picasso|Dalí|Miró|Goya
Qui va projectar la Sagrada Família tal com la coneixem?|Antoni Gaudí|Lluís Domènech i Montaner|Josep Puig i Cadafalch|Ildefons Cerdà
Quin és el cim més alt de Catalunya?|La Pica d'Estats|El Pedraforca|El Puigmal|El Matagalls
A quin mar desemboca l'Ebre?|Al Mediterrani|Al Cantàbric|A l'Adriàtic|Al mar del Nord
Quin planeta és més a prop del Sol?|Mercuri|Venus|Mart|La Terra
Quants jugadors té un equip de futbol al camp?|11|9|10|12
Quin instrument tocava Pau Casals?|El violoncel|El violí|El piano|La guitarra
Quin any va trepitjar la Lluna la primera persona?|1969|1959|1975|1981
Qui va escriure «La plaça del Diamant»?|Mercè Rodoreda|Víctor Català|Montserrat Roig|Carme Riera
Quantes potes té una aranya?|8|6|10|12
Qui va escriure el «Quixot»?|Miguel de Cervantes|Lope de Vega|Francisco de Quevedo|Federico García Lorca
Quin és l'oceà més gran?|El Pacífic|L'Atlàntic|L'Índic|L'Àrtic
Quin riu passa per París?|El Sena|El Rin|El Danubi|El Tàmesi
A quina ciutat hi ha el Coliseu?|A Roma|A Atenes|A Nàpols|A Florència
Quin és el planeta més gran del sistema solar?|Júpiter|Saturn|Neptú|La Terra
On és el monestir de la Moreneta?|A Montserrat|Al Montseny|Al Tibidabo|Al Canigó
Quin any hi va haver Jocs Olímpics a Barcelona?|1992|1988|1996|1982
Quina llengua es parla al Brasil?|El portuguès|El castellà|El francès|L'italià
Quin és el país més gran del món?|Rússia|El Canadà|La Xina|Els Estats Units
Quantes cordes té un violí?|4|5|6|8`), q(`
Quants ossos té una persona adulta?|206|186|226|256
Quin és el símbol químic de l'or?|Au|Ag|Or|Fe
Quin és el símbol químic del ferro?|Fe|F|Fr|Ir
Quin any va caure el mur de Berlín?|1989|1985|1991|1979
Qui va escriure «Tirant lo Blanc»?|Joanot Martorell|Ausiàs March|Ramon Llull|Bernat Metge
Qui va escriure «L'Atlàntida»?|Jacint Verdaguer|Joan Maragall|Àngel Guimerà|Salvador Espriu
Qui va escriure «Terra baixa»?|Àngel Guimerà|Jacint Verdaguer|Narcís Oller|Josep Pla
Qui va compondre «Les quatre estacions»?|Vivaldi|Bach|Mozart|Verdi
Qui va pintar «La nit estrellada»?|Van Gogh|Monet|Cézanne|Gauguin
Qui va projectar l'Eixample de Barcelona?|Ildefons Cerdà|Antoni Gaudí|Lluís Domènech i Montaner|Josep Lluís Sert
Qui va descobrir la penicil·lina?|Alexander Fleming|Louis Pasteur|Robert Koch|Marie Curie
Quin és el riu més llarg de la península Ibèrica?|El Tajo|L'Ebre|El Duero|El Guadalquivir
Qui va pintar «Les menines»?|Velázquez|Goya|El Greco|Murillo
Quin any va començar la Primera Guerra Mundial?|1914|1905|1918|1939
On va néixer Salvador Dalí?|A Figueres|A Cadaqués|A Girona|A Barcelona
Qui va posar música al «Cant de la Senyera»?|Lluís Millet|Enric Morera|Amadeu Vives|Pau Casals`)];
const cap = s => s.split(',').map(x => x.split(':'));
export const CAPITALS = [cap('França:París,Itàlia:Roma,Portugal:Lisboa,Alemanya:Berlín,Regne Unit:Londres,Grècia:Atenes,Espanya:Madrid'),
  cap('Suècia:Estocolm,Noruega:Oslo,Àustria:Viena,Polònia:Varsòvia,Hongria:Budapest,Irlanda:Dublín,Rússia:Moscou,Egipte:El Caire,Japó:Tòquio,Cuba:L\'Havana,Argentina:Buenos Aires,Perú:Lima'),
  cap('Canadà:Ottawa,Austràlia:Canberra,Nova Zelanda:Wellington,Turquia:Ankara,Marroc:Rabat,Bulgària:Sofia,Romania:Bucarest,Finlàndia:Hèlsinki,Islàndia:Reykjavík,Kenya:Nairobi,Mongòlia:Ulan Bator,Eslovènia:Ljubljana,Croàcia:Zagreb,Uruguai:Montevideo,Equador:Quito,Vietnam:Hanoi')];
