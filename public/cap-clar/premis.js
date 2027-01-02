// Punts, rangs, ratxes i medalles. Es guanya a poc a poc: pesa més venir cada dia que jugar moltes hores, i com a molt hi ha un premi (medalla o rang)
// al dia; els altres esperen el seu torn. Tot suma i res no es perd mai: ni punts per dies sense jugar ni per errors.
// Els dies són números de dia seguits (hora local), i es guarden a D.dies = { dia: punts }.
export const RANGS = [[0, '🌰', 'Llavor'], [20, '🌱', 'Brot'], [80, '🪴', 'Planta'], [200, '🌷', 'Flor'], [400, '🌻', 'Gira-sol'], [800, '🌳', 'Arbre'], [1400, '🍎', 'Fruiter'], [2200, '🫒', 'Olivera'], [3500, '🌲', 'Pi centenari'], [5500, '🏞️', 'Bosc'], [8500, '🏔️', 'Muntanya'], [13000, '⭐', 'Estrella']];
const ABANS = [0, 100, 300, 700, 1500, 3000, 6000, 10000, 16000, 25000, 50000, 100000]; // els punts de cada rang fins al 2 de gener del 2027
export const PLENS = 12; // jocs del dia que valen sencers: a partir d'aquí, 1 punt per joc
export const FITES = { 3: 10, 7: 25, 15: 60, 30: 120, 60: 200, 100: 300, 180: 500, 365: 1000 }; // dies seguits que tenen premi, i punts de més cada vegada que s'hi arriba
export const PAUSA = 3; // una pausa activa val sempre igual: ni pel nivell, ni per les repeticions, ni per anar de pressa, ni per acabar-la
export const PRIMER = 10, SOSTRE = 30; // objectiu del primer dia, i màxim que es demana: superar-se cada dia no ha de voler dir jugar cada dia més hores
export const diaDe = d => Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);
export const dilluns = dia => dia - (dia + 3) % 7;
export const rang = p => { const i = RANGS.findLastIndex(r => p >= r[0]); return { i, ic: RANGS[i][1], nom: RANGS[i][2], des: RANGS[i][0], seguent: RANGS[i + 1] } };
export const setmana = (D, dia) => Array.from({ length: 7 }, (_, i) => dilluns(dia) + i in D.dies);
export function objectiu(D, dia) { const abans = Object.keys(D.dies).map(Number).filter(x => x < dia), u = abans.length ? Math.max(...abans) : null, p = u === null ? 0 : D.dies[u]; return { ultim: u, punts: p, cal: u === null ? PRIMER : Math.min(p + 1, SOSTRE) } }
const dies = D => Object.keys(D.dies).length;
// Dies seguits jugant. Si avui encara no s'ha jugat, la ratxa d'ahir continua viva
export const ratxa = (D, dia) => { let k = 0, d = dia in D.dies ? dia : dia - 1; while (d in D.dies) { k++; d-- } return k };
export const millorRatxa = D => { let m = 0, k = 0, abans; for (const d of Object.keys(D.dies).map(Number).sort((a, b) => a - b)) { k = d - 1 === abans ? k + 1 : 1; abans = d; m = Math.max(m, k) } return m };
export const fita = k => +Object.keys(FITES).find(f => f > k) || null; // la ratxa següent amb premi
// El rang que es mostra: el guanyat i celebrat. Si amb els punts ja n'hi ha un altre, espera el seu dia
export const rangDe = D => { const r = rang(D.punts); if (r.i <= D.rangVist) return r; const v = RANGS[D.rangVist]; return { i: D.rangVist, ic: v[1], nom: v[2], des: v[0], seguent: RANGS[D.rangVist + 1], espera: true } };
const esRatxa = (q, nom, ic) => ['r' + q, ic, nom, `Juga ${q} dies seguits`, (D, x) => [millorRatxa(D) >= q ? q : x.ratxa || 0, q]];
// Medalles: [id, dibuix, nom, com es guanya, (D, x) => [en porta, en calen]], per temes. x és el joc que s'acaba d'acabar (buit quan només es miren).
// Són per a mesos: el primer dia en cau una i després van a poc a poc. Moltes compten dies diferents, i així no es poden fer totes en una tarda
// (prova-premis.mjs simula mig any de partides i mira que el ritme sigui aquest).
const ara = c => [c ? 1 : 0, 1], bons = (D, q, id) => [D.comptes.dB[id] || 0, q], fins = (D, n, ...ids) => [ids.filter(id => (D.comptes.max[id] || 0) >= n).length, ids.length], alts = (D, n, q) => [Object.values(D.comptes.max).filter(v => v >= n).length, q];
const data = (x, ...l) => ara(x.data && l.includes(`${x.data.getDate()}/${x.data.getMonth() + 1}`)), un = (x, id, n, tipus) => ara(x.id == id && (!tipus || x.tipus == tipus) && x.nivell >= n && x.nota > 0);
export const TEMES = [
  ['Ratxes', [esRatxa(3, 'Tres dies seguits', '🔥'), esRatxa(7, 'Una setmana sencera', '🔥'), esRatxa(15, 'Quinze dies seguits', '🎇'), esRatxa(30, 'Un mes sense fallar', '🏅'), esRatxa(60, 'Dos mesos seguits', '🎗️'), esRatxa(100, 'Cent dies seguits', '💯'), esRatxa(180, 'Mig any seguit', '🏆'), esRatxa(365, 'Un any sencer', '👑')]],
  ['Per començar', [
    ['primer', '🎉', 'Benvinguda', 'Acaba el primer joc', D => ara(D.comptes.jocs)], ['tasta', '🥄', 'Un tastet', 'Prova 10 jocs diferents', D => [Object.keys(D.comptes.max).length, 10]],
    ['avui', '✅', 'Els tres d\'avui', 'Fes els tres jocs de «Per avui» en 5 dies diferents', D => bons(D, 5, '_avui')], ['s5', '🎖️', 'Bona setmana', 'Juga 5 dies d\'una mateixa setmana', (D, x) => [x.set || 0, 5]]]],
  ['De números', [
    ['pastisser2', '🍕', 'Mestre del pastís', 'Fes bé Fraccions en 15 dies diferents', D => bons(D, 15, 'm-fraccions')], ['botiga2', '💶', 'A la botiga', 'Fes bé Monedes en 15 dies diferents', D => bons(D, 15, 'monedes')],
    ['rebaixes2', '🏷️', 'Rei de les rebaixes', 'Fes bé Percentatges en 20 dies diferents', D => bons(D, 20, 'm-percent')], ['rellotger2', '🕓', 'Mans de rellotger', 'Fes bé El rellotge en 15 dies diferents', D => bons(D, 15, 'rellotge')],
    ['roma2', '🏛️', 'Com els romans', 'A Números curiosos, fes «Llegir números romans» a nivell 7, gairebé sense errors', (D, x) => un(x, 'm-curiosos', 7, 'Llegir números romans')], ['einstein2', '🧪', 'Com l\'Einstein', 'Fes bé unes Equacions de nivell 9', D => fins(D, 9, 'm-algebra')]]],
  ['De paraules', [
    ['dites2', '👵', 'Savi de les dites', 'Fes bé Dites en 20 dies diferents', D => bons(D, 20, 'dites')], ['mestra2', '🍎', 'Sense faltes', 'Fes una Ortografia de nivell 8, gairebé sense errors', (D, x) => un(x, 'l-ortografia', 8)],
    ['poeta2', '🪶', 'Ànima de poeta', 'Fes bé Jugar amb les paraules en 20 dies diferents', D => bons(D, 20, 'l-lletres')], ['flor2', '🌼', 'Tots els pètals', 'Fes bé La margarida en 15 dies diferents', D => bons(D, 15, 'margarida')],
    ['espia2', '🕵️', 'Agent secret', 'A Enginy, fes «Missatge secret» a nivell 8, gairebé sense errors', (D, x) => un(x, 'e-enginy', 8, 'Missatge secret')], ['ciencia2', '📚', 'Pou de ciència', 'Fes bé Cultura general en 30 dies diferents', D => bons(D, 30, 'cultura')]]],
  ['De cap i de vista', [
    ['elefant2', '🐘', 'Memòria d\'elefant', 'Fes bé els tres jocs de Memòria a nivell 7', D => fins(D, 7, 'parelles', 'compra', 'ordre')], ['linx2', '👁️', 'Ull de linx', 'Fes bé El diferent i la Sopa de lletres a nivell 9', D => fins(D, 9, 'diferent', 'sopa')],
    ['detectiu2', '🔎', 'Detectiu', 'Fes bé El codi secret i Qui és qui a nivell 8', D => fins(D, 8, 'codi', 'quiesqui')], ['arquitecte2', '🏗️', 'Arquitecte', 'Fes bé Les torres, Compta els cubs i El cub desplegat a nivell 8', D => fins(D, 8, 'torres', 'cubs', 'cub')],
    ['sudoku2', '🧩', 'Sudoku dels grossos', 'Fes bé un sudoku de nivell 8', D => fins(D, 8, 'sudoku')], ['ratlla2', '🤖', 'Més llest que la màquina', 'Guanya l\'ordinador al Quatre en ratlla 25 vegades', D => [D.comptes.guanyades, 25]]]],
  ['D\'explorar', [
    ['explora2', '🧭', 'Cul inquiet', 'Prova 25 jocs diferents', D => [Object.keys(D.comptes.max).length, 25]], ['volta2', '🗺️', 'La volta al món', 'Prova 54 jocs diferents', D => [Object.keys(D.comptes.max).length, 54]],
    ['arc2', '🌈', 'Arc de Sant Martí', 'Juga a tots sis grups en un sol dia, 5 vegades', D => bons(D, 5, '_arc')], ['cafe2', '☕', 'Bona companyia', 'Feu-la petar en 10 dies diferents', D => bons(D, 10, 'converses')]]],
  ['De caràcter', [
    ['torna2', '💪', 'No em rendeixo', '20 vegades, torna a un joc que t\'ha costat i que surti bé', D => [D.comptes.revenges, 20]], ['ratxa2', '🔥', 'En ratxa', 'Fes 8 jocs seguits de nivell 5 o més, gairebé sense errors', D => [D.comptes.ratxa, 8]],
    ['supera2', '📈', 'Sempre amunt', 'Supera l\'últim dia 40 vegades', D => [D.comptes.superats, 40]], ['avui2', '🗝️', 'Paraula donada', 'Fes els tres jocs de «Per avui» en 40 dies diferents', D => bons(D, 40, '_avui')],
    ['alt2', '🦅', 'Molt amunt', 'Fes bé 15 jocs diferents a nivell 8', D => alts(D, 8, 15)], ['geni2', '👑', 'Geni', 'Fes bé 20 jocs diferents a nivell 10', D => alts(D, 10, 20)]]],
  ['De cada dia', [
    ['mati2', '🐓', 'Amb el gall', 'Juga abans de les 9 del matí en 15 dies diferents', D => bons(D, 15, '_mati')], ['migdia2', '🍲', 'Fent gana', 'Juga entre les 12 i les 2 del migdia en 15 dies diferents', D => bons(D, 15, '_migdia')],
    ['retorn', '🤗', 'Quina alegria veure\'t!', 'Torna a jugar després d\'uns quants dies sense venir', (D, x) => ara(x.fora >= 5)], ['d30', '🌙', 'Una lluna sencera', 'Juga 30 dies diferents', D => [dies(D), 30]],
    ['setmanes', '🗓️', 'Costum de la casa', 'Fes 10 setmanes de 5 dies', D => bons(D, 10, '_setmana')], ['d150', '☀️', 'Cent cinquanta dies', 'Juga 150 dies diferents', D => [dies(D), 150]]]],
  ['De festa', [
    ['reis', '🐪', 'Els Reis', 'Juga el 5 o el 6 de gener', (D, x) => data(x, '5/1', '6/1')], ['santjordi', '🌹', 'Sant Jordi', 'Juga el 23 d\'abril', (D, x) => data(x, '23/4')],
    ['santjoan', '🎆', 'Sant Joan', 'Juga el 23 o el 24 de juny', (D, x) => data(x, '23/6', '24/6')], ['castanya', '🌰', 'La castanyada', 'Juga el 31 d\'octubre o l\'1 de novembre', (D, x) => data(x, '31/10', '1/11')],
    ['nadal', '🎄', 'Nadal', 'Juga el dia de Nadal o de Sant Esteve', (D, x) => data(x, '25/12', '26/12')], ['capdany', '🍇', 'Cap d\'any', 'Juga el 31 de desembre o l\'1 de gener', (D, x) => data(x, '31/12', '1/1')]]]];
export const MEDALLES = TEMES.flatMap(t => t[1]); const FESTES = new Set(TEMES.find(t => t[0] == 'De festa')[1].map(m => m[0]));
// Les d'abans ja no es guanyen, però qui en tenia alguna la conserva
export const ANTIGUES = [['pastisser', '🍕', 'Mestre del pastís'], ['botiga', '💶', 'A la botiga'], ['rebaixes', '🏷️', 'Rei de les rebaixes'], ['rellotger', '🕓', 'Mans de rellotger'], ['roma', '🏛️', 'Com els romans'], ['einstein', '🧪', 'Com l\'Einstein'], ['dites', '👵', 'Savi de les dites'], ['mestra', '🍎', 'Sense faltes'], ['poeta', '🪶', 'Ànima de poeta'], ['flor', '🌼', 'Tots els pètals'], ['espia', '🕵️', 'Agent secret'], ['bibliotecari', '📚', 'Pou de ciència'], ['elefant', '🐘', 'Memòria d\'elefant'], ['linx', '👁️', 'Ull de linx'], ['detectiu', '🔎', 'Detectiu'], ['arquitecte', '🏗️', 'Arquitecte'], ['sudoku', '🧩', 'Sudoku dels grossos'], ['ratlla', '🤖', 'Més llest que la màquina'], ['explora10', '🧭', 'Cul inquiet'], ['explora30', '🗺️', 'La volta al món'], ['arc', '🌈', 'Arc de Sant Martí'], ['cafe', '☕', 'Bona companyia'], ['torna', '💪', 'No em rendeixo'], ['ratxa', '🔥', 'En ratxa'], ['supera', '📈', 'Més que l\'últim dia'], ['n10', '🦅', 'Molt amunt'], ['n15', '👑', 'Geni'], ['mati', '🐓', 'Amb el gall'], ['migdia', '🍲', 'Fent gana'], ['j10', '🥉', 'Deu jocs'], ['j50', '🥈', 'Cinquanta jocs'], ['j200', '🥇', 'Dos-cents jocs'], ['j1000', '🏆', 'Mil jocs'], ['d3', '📅', 'Tres dies'], ['d10', '🗓️', 'Deu dies'], ['d100', '☀️', 'Cent dies'], ['supera10', '🚀', 'Sempre amunt'], ['grups', '🎨', 'De tot una mica'], ['mates', '🧮', 'Cap de números'], ['llengua', '✍️', 'Bona lletra'], ['net10', '💎', 'Molt fi'], ['n5', '🧗', 'Cap amunt']];
const assolida = ([a, b]) => a >= b;
export function prepara(D) { D.punts ||= 0; D.dies ||= {}; D.medalles ||= {}; D.comptes = { jocs: 0, nets: 0, nivell: 0, superats: 0, ratxa: 0, grups: {}, bons: {}, max: {}, costa: {}, dB: {}, uB: {}, revenges: 0, guanyades: 0, ...D.comptes };
  if (D.escalaP != 2) { // abans els punts eren molt més grossos: es passen a la mida nova, al mateix lloc del mateix rang
    const i = ABANS.findLastIndex(p => D.punts >= p), passa = (D.punts - ABANS[i]) / ((ABANS[i + 1] ?? 2e5) - ABANS[i]), fi = RANGS[i + 1]?.[0] ?? 26000;
    D.passats = D.punts > 0; D.punts = Math.min(fi - 1, Math.round(RANGS[i][0] + passa * (fi - RANGS[i][0]))); for (const d in D.dies) D.dies[d] = Math.round(D.dies[d] / 10); D.rangVist = i; D.escalaP = 2 }
  D.pendents ||= []; D.rangVist ??= 0; return D }
// Apunta un joc acabat i torna què s'ha guanyat
export function suma(D, { id, grup, nivell = 1, nota = 0 }, dia, perAvui, { data, tipus, pausa } = {}) { // comptes.max: nivell més alt fet bé de cada joc (0 si només s'ha provat); costa: jocs que l'últim cop han anat malament
  prepara(D); const o = objectiu(D, dia), abans = D.dies[dia] || 0, parts = [pausa ? ['Pausa activa', PAUSA] : ['Joc acabat', 1]];
  if (D.avui?.dia != dia) D.avui = { dia, fets: [] }; const ple = (D.avui.jocs || 0) < PLENS; if (!pausa) D.avui.jocs = (D.avui.jocs || 0) + 1;
  if (!pausa && ple && nivell >= 5) parts.push([`Nivell ${nivell}`, nivell >= 8 ? 2 : 1]);
  if (!pausa && ple && nota > 0) parts.push(['Molt bon resultat', 1]);
  if (!(dia in D.dies)) { D.dies[dia] = 0; const k = ratxa(D, dia); parts.push([k > 1 ? `${k} dies seguits` : 'Primer joc del dia', Math.min(k, 7)]); if (FITES[k]) parts.push([`🔥 Ratxa de ${k} dies!`, FITES[k]]) }
  D.avui.grups = [...new Set([...(D.avui.grups || []), ...(pausa ? [] : [grup])])];
  let tots = false; if (perAvui.includes(id) && !D.avui.fets.includes(id)) { D.avui.fets.push(id); parts.push(['Joc de «Per avui»', 1]); if (perAvui.every(x => D.avui.fets.includes(x))) { tots = true; parts.push(['Els tres d\'avui, fets!', 2]) } }
  const punts = parts.reduce((a, p) => a + p[1], 0), c = D.comptes; D.punts += punts; D.dies[dia] += punts;
  if (!pausa) { // la pausa no és cap joc: no compta per a les medalles de jocs ni talla la ratxa
  c.jocs++; c.grups[grup] = (c.grups[grup] || 0) + 1; if (nota > 0) c.nets++; if (nota >= 0) c.nivell = Math.max(c.nivell, nivell);
  const revenja = nota >= 0 && !!c.costa[id]; if (nota < 0) c.costa[id] = 1; else { delete c.costa[id]; c.bons[id] = (c.bons[id] || 0) + 1 } c.max[id] = Math.max(c.max[id] || 0, nota >= 0 ? nivell : 0); c.ratxa = nota <= 0 ? 0 : c.ratxa + (nivell >= 5 ? 1 : 0);
  if (revenja) c.revenges++; if (id == 'ratlla' && nota > 0) c.guanyades++; }
  const marca = (k, si) => { if (si && c.uB[k] != dia) { c.uB[k] = dia; c.dB[k] = (c.dB[k] || 0) + 1 } }, hora = data?.getHours(), set = setmana(D, dia).filter(Boolean).length; // dies diferents que ha passat cada cosa
  marca(id, nota >= 0); marca('_avui', tots); marca('_arc', D.avui.grups.length >= 6); marca('_mati', hora >= 5 && hora < 9); marca('_migdia', hora == 12 || hora == 13); marca('_setmana', set == 5 && !abans);
  const superat = abans < o.cal && D.dies[dia] >= o.cal; if (superat && o.ultim !== null) c.superats++;
  const x = { set, tots, ratxa: ratxa(D, dia), id, nota, nivell, tipus, data, fora: o.ultim === null || abans ? 0 : dia - o.ultim }, guanyades = MEDALLES.filter(m => !D.medalles[m[0]] && !D.pendents.includes(m[0]) && assolida(m[4](D, x))); D.pendents.push(...guanyades.map(m => m[0]));
  // Com a molt un premi al dia. Les ratxes i les festes, el mateix dia; la resta, d'una en una i deixant un dia pel mig: primer el rang i després la medalla que fa més que espera
  let noves = [], r = null; const lliure = D.premiDia !== dia, tanda = lliure && (D.premiDia === undefined || dia - D.premiDia > 1), cua = D.pendents.map(i => MEDALLES.find(m => m[0] == i)).filter(Boolean);
  const ratxes = cua.filter(m => m[0][0] == 'r' && m[0].slice(1) in FITES), primera = lliure && (ratxes.at(-1) || cua.find(m => FESTES.has(m[0])) || tanda && (D.comptes.jocs < 2 || rang(D.punts).i <= D.rangVist) && cua[0]);
  if (primera) { noves = [primera]; for (const m of ratxes.includes(primera) ? ratxes : noves) D.medalles[m[0]] = dia; /* una ratxa llarga ja porta les més curtes */ D.pendents = D.pendents.filter(i => !D.medalles[i]); D.premiDia = dia }
  else if (tanda && rang(D.punts).i > D.rangVist) { r = rang(D.punts); D.rangVist = r.i; D.premiDia = dia }
  return { punts, parts, superat, o, avui: D.dies[dia], noves, rang: r };
}
