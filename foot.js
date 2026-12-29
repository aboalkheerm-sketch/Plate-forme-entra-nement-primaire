/* Univers football : joueurs inventés + vraies stars (nom, poste, pays ; notes du jeu, sans photo ni logo), clubs rivaux inventés. */
(()=>{
/* générateur pseudo-aléatoire fixe : les mêmes joueurs à chaque chargement */
let seed=20262027;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];const int=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const PRE=['Léo','Kofi','Mateo','Yanis','Hugo','Ibrahim','Lucas','Rayan','Tiago','Noah','Amadou','Enzo','Kenji','Sami','Elio','Diego','Nils','Malik','Iker','Tom','Moussa','Luca','Adam','Jonas','Ilyes','Rafael','Oscar','Bilal','Théo','Aksel','Ismaël','Joaquim','Wassim','Liam','Nolan','Kaïs','Felipe','Marius','Soren','Ayoub','Gabin','Timéo','Mehdi','Raúl','Baptiste','Owen','Kylian','Aurélien','Djibril','Arthur'];
const NOM=['Marchetti','Andersen','Diallo','Okafor','Lambert','Moreau','Benali','Kowalski','Santoro','Nakamura','Traoré','Fernandes','Lindqvist','Haddad','Rossetti','Ndiaye','Vasquez','Dubreuil','Kamara','Oliveira','Brunner','Mansouri','Pereira','Takeda','Sylla','Castellano','Lefèvre','Koné','Albrecht','Rahmani','Delcourt','Mbeki','Aguilar','Fontaine','Bakayoko','Ferreira','Halvorsen','Cissé','Moretti','Ziani','Varga','Touré','Navarro','Gautier','Essien','Montero','Hallberg','Boukari','Ricci','Laurent'];
const PAYS=[['France',['#1f3c99','#ffffff','#e1262d']],['Brésil',['#1f9d3a','#f7d117','#1f3c99']],['Sénégal',['#1f9d3a','#f7d117','#e1262d']],['Espagne',['#c8102e','#f7d117','#c8102e']],['Maroc',['#c1272d','#006233','#c1272d']],['Portugal',['#046a38','#da291c','#da291c']],['Argentine',['#75aadb','#ffffff','#75aadb']],['Côte d’Ivoire',['#f77f00','#ffffff','#009e60']],['Italie',['#009246','#ffffff','#ce2b37']],['Japon',['#ffffff','#bc002d','#ffffff']],['Allemagne',['#000000','#dd0000','#ffce00']],['Algérie',['#006633','#ffffff','#d21034']],['Pays-Bas',['#ae1c28','#ffffff','#21468b']],['Cameroun',['#007a5e','#ce1126','#fcd116']],['Belgique',['#000000','#fdda24','#ef3340']]];
const CLUBS=[['FC Comètes','#3b5bdb'],['Olympique Tonnerre','#f59f00'],['Racing Étoile','#e03131'],['AS Volcans','#c92a2a'],['Sporting Marée','#1098ad'],['Dynamo Aurore','#7048e8'],['Phénix FC','#e8590c'],['Galaxie United','#2b8a3e']];
const POSTES=['GB','DEF','DEF','DEF','MIL','MIL','MIL','ATT','ATT','ATT'];
const RAR=[['bronze',30,[56,66]],['argent',18,[67,76]],['or',9,[77,86]],['legende',3,[88,94]]];
const SKIN=['#f1c7a3','#e0ac69','#c68642','#8d5524','#5c3a21','#ffdbac'];const HAIR=['#1b1b1b','#3b2314','#7a4b26','#d6b370','#a83a1a','#2d2d2d'];
const P=[];let k=0;const usedN=new Set();
for(const [rar,count,[lo,hi]] of RAR)for(let i=0;i<count;i++){
  let n;do{n=pick(PRE)+' '+pick(NOM)}while(usedN.has(n));usedN.add(n);
  const poste=POSTES[(k+i)%POSTES.length];const ovr=int(lo,hi);const pays=pick(PAYS);const club=pick(CLUBS);
  const st=(b,s)=>Math.max(30,Math.min(99,ovr+b+int(-s,s)));
  const S=poste==='GB'?{VIT:st(-12,6),TIR:st(-30,5),PAS:st(-10,6),DRI:st(-15,6),DEF:st(4,4),PHY:st(0,5)}:poste==='DEF'?{VIT:st(-4,6),TIR:st(-18,6),PAS:st(-6,6),DRI:st(-8,6),DEF:st(5,4),PHY:st(3,5)}:poste==='MIL'?{VIT:st(0,6),TIR:st(-4,6),PAS:st(5,4),DRI:st(3,5),DEF:st(-8,8),PHY:st(-2,6)}:{VIT:st(5,5),TIR:st(5,4),PAS:st(-2,6),DRI:st(4,5),DEF:st(-25,6),PHY:st(-1,6)};
  P.push({id:'j'+String(k+1).padStart(2,'0'),nom:n,poste,ovr,rar,pays:pays[0],flag:pays[1],club:club[0],coul:club[1],st:S,skin:pick(SKIN),hair:pick(HAIR),hs:int(0,4),num:int(1,30)});k++;}
P.sort((a,b)=>b.ovr-a.ovr);
const RARL={bronze:'Bronze',argent:'Argent',or:'Or',legende:'Légende'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function face(p,size=92){
  const hairs=[`<path d="M28 40 Q50 10 72 40 Q70 26 50 22 Q30 26 28 40Z" fill="${p.hair}"/>`,`<path d="M27 42 Q30 16 50 16 Q70 16 73 42 Q66 30 50 30 Q34 30 27 42Z" fill="${p.hair}"/>`,`<circle cx="50" cy="26" r="20" fill="${p.hair}"/>`,`<path d="M30 34 Q50 20 70 34 L70 30 Q50 14 30 30Z" fill="${p.hair}"/>`,`<path d="M26 44 Q24 14 50 14 Q76 14 74 44 L70 46 Q68 26 50 26 Q32 26 30 46Z" fill="${p.hair}"/>`];
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><path d="M14 100 Q16 72 50 70 Q84 72 86 100Z" fill="${p.coul}"/><path d="M40 70 L50 82 L60 70" fill="none" stroke="#fff" stroke-width="3"/><text x="50" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="sans-serif">${p.num}</text><rect x="43" y="56" width="14" height="16" fill="${p.skin}"/>${p.hs===2?hairs[2]:''}<ellipse cx="50" cy="42" rx="21" ry="24" fill="${p.skin}"/>${p.hs!==2?hairs[p.hs]:''}<circle cx="42" cy="44" r="2.6" fill="#222"/><circle cx="58" cy="44" r="2.6" fill="#222"/><path d="M43 54 Q50 59 57 54" fill="none" stroke="#7a3b2e" stroke-width="2.4" stroke-linecap="round"/></svg>`;
}
const flag=f=>`<span class="flag" aria-hidden="true">${f.map(c=>`<i style="background:${c}"></i>`).join('')}</span>`;
/* ---- vraies stars : noms réels, poste et pays ; notes inventées par le jeu ; aucune photo, aucun logo ---- */
const FL={FRA:['France',['#1f3c99','#ffffff','#e1262d']],NOR:['Norvège',['#ba0c2f','#ffffff','#00205b']],ESP:['Espagne',['#c8102e','#f7d117','#c8102e']],BRA:['Brésil',['#1f9d3a','#f7d117','#1f3c99']],ARG:['Argentine',['#75aadb','#ffffff','#75aadb']],POR:['Portugal',['#046a38','#da291c','#da291c']],EGY:['Égypte',['#ce1126','#ffffff','#000000']],ENG:['Angleterre',['#ffffff','#cf142b','#ffffff']],GEO:['Géorgie',['#ffffff','#e8112d','#ffffff']],POL:['Pologne',['#ffffff','#ffffff','#dc143c']],NGA:['Nigeria',['#008751','#ffffff','#008751']],BEL:['Belgique',['#000000','#fdda24','#ef3340']],GER:['Allemagne',['#000000','#dd0000','#ffce00']],URU:['Uruguay',['#ffffff','#0038a8','#ffffff']],CRO:['Croatie',['#ff0000','#ffffff','#171796']],NED:['Pays-Bas',['#ae1c28','#ffffff','#21468b']],MAR:['Maroc',['#c1272d','#006233','#c1272d']],CAN:['Canada',['#d52b1e','#ffffff','#d52b1e']],ITA:['Italie',['#009246','#ffffff','#ce2b37']],KOR:['Corée du Sud',['#ffffff','#cd2e3a','#0047a0']],SWE:['Suède',['#006aa7','#fecc00','#006aa7']],ALG:['Algérie',['#006233','#ffffff','#d21034']],SEN:['Sénégal',['#1f9d3a','#f7d117','#e1262d']]};
const STARS=[
 ['Kylian Mbappé','ATT','FRA',91],['Erling Haaland','ATT','NOR',91],['Ousmane Dembélé','ATT','FRA',90],['Harry Kane','ATT','ENG',90],['Lamine Yamal','ATT','ESP',89],['Vinícius Júnior','ATT','BRA',89],['Mohamed Salah','ATT','EGY',89],['Lionel Messi','ATT','ARG',88],['Raphinha','ATT','BRA',88],['Lautaro Martínez','ATT','ARG',87],['Bukayo Saka','ATT','ENG',87],['Khvicha Kvaratskhelia','ATT','GEO',87],['Cristiano Ronaldo','ATT','POR',86],['Robert Lewandowski','ATT','POL',86],['Michael Olise','ATT','FRA',86],['Antoine Griezmann','ATT','FRA',85],['Victor Osimhen','ATT','NGA',85],['Rafael Leão','ATT','POR',84],['Neymar Jr','ATT','BRA',84],['Son Heung-min','ATT','KOR',84],['Alexander Isak','ATT','SWE',86],['Désiré Doué','ATT','FRA',83],['Bradley Barcola','ATT','FRA',83],['Riyad Mahrez','ATT','ALG',82],
 ['Jude Bellingham','MIL','ENG',89],['Pedri','MIL','ESP',89],['Rodri','MIL','ESP',89],['Vitinha','MIL','POR',89],['Jamal Musiala','MIL','GER',88],['Federico Valverde','MIL','URU',88],['Florian Wirtz','MIL','GER',87],['Declan Rice','MIL','ENG',87],['Bruno Fernandes','MIL','POR',87],['Kevin De Bruyne','MIL','BEL',86],['Luka Modrić','MIL','CRO',85],['Aurélien Tchouaméni','MIL','FRA',84],
 ['Virgil van Dijk','DEF','NED',89],['Achraf Hakimi','DEF','MAR',89],['William Saliba','DEF','FRA',87],['Rúben Dias','DEF','POR',87],['Nuno Mendes','DEF','POR',87],['Marquinhos','DEF','BRA',86],['Jules Koundé','DEF','FRA',85],['Théo Hernandez','DEF','FRA',84],['Alphonso Davies','DEF','CAN',84],['Kalidou Koulibaly','DEF','SEN',82],
 ['Thibaut Courtois','GB','BEL',89],['Alisson','GB','BRA',89],['Gianluigi Donnarumma','GB','ITA',89],['Mike Maignan','GB','FRA',87],['Yassine Bounou','GB','MAR',85]];
const ICONES=[['Pelé','ATT','BRA',98],['Diego Maradona','MIL','ARG',97],['Zinédine Zidane','MIL','FRA',96],['Ronaldo Nazário','ATT','BRA',96],['Johan Cruyff','ATT','NED',95],['Ronaldinho','ATT','BRA',94],['Thierry Henry','ATT','FRA',94],['Paolo Maldini','DEF','ITA',94],['Lev Yachine','GB','URS',93]];
FL.URS=['URSS',['#cc0000','#cc0000','#ffd700']];
const statsFor=(poste,ovr)=>{const st=(b,s)=>Math.max(30,Math.min(99,ovr+b+int(-s,s)));
  return poste==='GB'?{VIT:st(-12,6),TIR:st(-30,5),PAS:st(-10,6),DRI:st(-15,6),DEF:st(4,4),PHY:st(0,5)}:poste==='DEF'?{VIT:st(-4,6),TIR:st(-18,6),PAS:st(-6,6),DRI:st(-8,6),DEF:st(5,4),PHY:st(3,5)}:poste==='MIL'?{VIT:st(-3,6),TIR:st(-4,6),PAS:st(4,4),DRI:st(3,4),DEF:st(-12,8),PHY:st(-3,6)}:{VIT:st(3,5),TIR:st(4,4),PAS:st(-4,6),DRI:st(3,4),DEF:st(-35,6),PHY:st(-2,6)}};
let sk=0;
for(const [nom,poste,c,ovr] of STARS){const f=FL[c];P.push({id:'s'+String(++sk).padStart(2,'0'),nom,poste,ovr,rar:ovr>=89?'legende':'or',star:1,pays:f[0],flag:f[1],club:f[0],coul:f[1][0]==='#ffffff'?f[1][1]:f[1][0],st:statsFor(poste,ovr),num:int(2,30)})}
let ik=0;
for(const [nom,poste,c,ovr] of ICONES){const f=FL[c];P.push({id:'i'+String(++ik).padStart(2,'0'),nom,poste,ovr,rar:'legende',star:1,icone:1,pays:f[0],flag:f[1],club:'Icône · '+f[0],coul:f[1][0]==='#ffffff'?f[1][1]:f[1][0],st:statsFor(poste,ovr),num:int(2,30)})}
P.sort((a,b)=>b.ovr-a.ovr);
/* silhouette dessinée pour les vrais joueurs : pas de portrait */
function sil(p,size=92){return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><circle cx="50" cy="38" r="17" fill="rgba(0,0,0,.28)"/><path d="M16 100 Q18 64 50 62 Q82 64 84 100Z" fill="${p.coul}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><text x="50" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="${p.coul==='#ffffff'||p.coul==='#fdda24'||p.coul==='#f7d117'?'#111':'#fff'}">${p.num}</text></svg>`}

/* ---- clubs rivaux inventés : écusson, couleurs, stade, effectif ---- */
const ADVX=[
 ['Les Tortues Rapides',56,'🐢','#2f9e44','#ffd43b','Stade de la Mare'],['US Escargots',59,'🐌','#a9743a','#f1e3c8','Parc des Limaces'],['FC Pingouins',62,'🐧','#1c1c1c','#ffffff','Arena Banquise'],['Les Castors Têtus',65,'🦫','#8a4b20','#4dabf7','Stade du Barrage'],['Racing Hiboux',68,'🦉','#5f3dc4','#fab005','Stade de Minuit'],['AS Loups Gris',71,'🐺','#495057','#ced4da','Forêt Arena'],['Olympique Faucons',74,'🦅','#c92a2a','#ffffff','Stade des Falaises'],['Les Requins Bleus',77,'🦈','#1864ab','#74c0fc','Stade de l’Océan'],['Dynamo Tigres',80,'🐯','#f76707','#111111','Jungle Stadium'],['Les Dragons d’Or',83,'🐉','#b8860b','#c92a2a','Volcan Arena'],['Titans FC',86,'🗿','#343a40','#e64980','Stade Olympe'],['Les Invincibles',90,'🦁','#7b2ff7','#ffd700','Stade des Étoiles']];
const SL=['GB','DEF','DEF','DEF','DEF','MIL','MIL','MIL','ATT','ATT','ATT'];
const used2=new Set(P.map(p=>p.nom));
const ADVC=ADVX.map(([nom,o,ic,c1,c2,stade],ai)=>{
  const roster=SL.map((poste,j)=>{let n;let g=0;do{n=pick(PRE)+' '+pick(NOM)}while(used2.has(n)&&g++<50);used2.add(n);const ovr=Math.max(45,Math.min(95,o+int(-5,5)+(j>=8?2:0)));
    return {id:'a'+ai+'-'+j,nom:n,poste,ovr,rar:ovr>=88?'legende':ovr>=77?'or':ovr>=67?'argent':'bronze',pays:'',flag:pick(PAYS)[1],club:nom,coul:c1,st:statsFor(poste,ovr),skin:pick(SKIN),hair:pick(HAIR),hs:int(0,4),num:j===0?1:int(2,30)}});
  return {nom,ovr:o,ic,c1,c2,stade,roster,capitaine:roster[10].nom};
});
const ADV=ADVC.map(a=>[a.nom,a.ovr]);
function crest(c1,c2,txt,size=56){return `<svg viewBox="0 0 60 70" width="${size}" height="${Math.round(size*70/60)}" aria-hidden="true"><path d="M30 2 L56 10 V34 C56 52 44 62 30 68 C16 62 4 52 4 34 V10Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><path d="M4 30 H56" stroke="${c2}" stroke-width="5" opacity=".9"/><text x="30" y="${/^\p{Extended_Pictographic}/u.test(txt)?47:44}" text-anchor="middle" font-size="${/^\p{Extended_Pictographic}/u.test(txt)?24:18}" font-weight="800" fill="${c2}" font-family="system-ui,sans-serif">${esc(txt)}</text></svg>`}
/* terrain vertical avec les joueurs en 4-3-3 */
const POS433=[[50,124],[13,98],[37,103],[63,103],[87,98],[22,70],[50,76],[78,70],[18,40],[50,32],[82,40]];
function pitch(players,opt={}){
  const c1=opt.c1||'#1d4ed8',c2=opt.c2||'#ffffff';const dark=c=>['#ffffff','#ffd43b','#f1e3c8','#ced4da','#74c0fc','#ffd700','#fab005','#fdda24','#f7d117'].includes(c);
  const tok=(p,i)=>{const [x,y]=POS433[i];if(!p)return `<g><circle cx="${x}" cy="${y}" r="6" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-dasharray="2 2" stroke-width=".8"/><text x="${x}" y="${y+2}" text-anchor="middle" font-size="5" fill="#fff">${SL[i]}</text></g>`;
    const nm=p.nom.split(' ').slice(-1)[0];
    return `<g><circle cx="${x}" cy="${y}" r="6.4" fill="${i===0?c2:c1}" stroke="${i===0?c1:c2}" stroke-width="1.4"/><text x="${x}" y="${y+2.1}" text-anchor="middle" font-size="5.6" font-weight="800" fill="${dark(i===0?c2:c1)?'#111':'#fff'}">${p.ovr}</text><rect x="${x-12}" y="${y+7.6}" width="24" height="7" rx="3.5" fill="rgba(0,0,0,.55)"/><text x="${x}" y="${y+12.8}" text-anchor="middle" font-size="4.6" fill="#fff">${esc(nm.length>11?nm.slice(0,10)+'.':nm)}</text></g>`};
  return `<svg class="pitchsvg" viewBox="0 0 100 140" role="img" aria-label="${esc(opt.label||'Terrain')}"><defs><pattern id="gz" width="100" height="20" patternUnits="userSpaceOnUse"><rect width="100" height="10" fill="#2f9e44"/><rect y="10" width="100" height="10" fill="#37b24d"/></pattern></defs><rect width="100" height="140" fill="url(#gz)" rx="4"/><g fill="none" stroke="rgba(255,255,255,.85)" stroke-width=".7"><rect x="4" y="4" width="92" height="132"/><line x1="4" y1="70" x2="96" y2="70"/><circle cx="50" cy="70" r="11"/><rect x="24" y="4" width="52" height="20"/><rect x="37" y="4" width="26" height="8"/><rect x="24" y="116" width="52" height="20"/><rect x="37" y="128" width="26" height="8"/><path d="M41 24 A10 10 0 0 0 59 24"/><path d="M41 116 A10 10 0 0 1 59 116"/><rect x="44" y="1.5" width="12" height="2.5"/><rect x="44" y="136" width="12" height="2.5"/></g><circle cx="50" cy="70" r=".9" fill="#fff"/>${players.map(tok).join('')}</svg>`;
}

function card(p,opt={}){
  const L=['VIT','TIR','PAS','DRI','DEF','PHY'];const lab=opt.labels||{};
  return `<div class="fcard r-${p.rar}${p.star&&!opt.locked?(p.icone?' icone':' star'):''}${opt.small?' sm':''}${opt.locked?' locked':''}" ${opt.attr||''}>
   <div class="fc-top"><div class="fc-ovr">${opt.locked?'?':p.ovr}<small>${esc(p.poste)}</small></div>${opt.locked?'':flag(p.flag)}</div>
   <div class="fc-face">${opt.locked?'<span style="font-size:48px;opacity:.5">?</span>':(opt.faceHTML||(p.star?sil(p):face(p)))}</div>
   <div class="fc-name">${opt.locked?'???':esc(p.nom)}</div>
   ${opt.small||opt.locked?'':`<div class="fc-stats">${L.map(s=>`<span><b>${p.st[s]}</b> ${esc(lab[s]||s)}</span>`).join('')}</div><div class="fc-club">${esc(p.club||'')}</div>`}
   <div class="fc-rar">${p.icone&&!opt.locked?'Icône':p.star&&!opt.locked?'★ Star':RARL[p.rar]}</div></div>`;
}
CE2.FOOT={ADVC,crest,pitch,sil,SL,players:P,byId:Object.fromEntries(P.map(p=>[p.id,p])),ADV,RARL,card,face,flag,CLUBS};
})();
