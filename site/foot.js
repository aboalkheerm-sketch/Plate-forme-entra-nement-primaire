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
/* joueur vu de dos : calques en niveaux de gris (img/j-*.webp) teintés à la couleur du maillot, de la peau et des cheveux.
   Les vrais joueurs n’ont ni visage ni silhouette : seulement un maillot avec leur nom et leur numéro. */
const REG={};
const CAL={};for(const k of ['maillot','vide','peau','chev0','chev1','chev2','chev3','chev4']){const im=new Image();im.src='img/j-'+k+'.webp';CAL[k]=im;im.onload=()=>peindre()}
const clair=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return .3*v[0]+.59*v[1]+.11*v[2]>150};
const toile=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
function teinte(im,coul,n,dessus){const c=toile(n),g=c.getContext('2d');g.drawImage(im,0,0,n,n);g.globalCompositeOperation='multiply';g.fillStyle=coul;g.fillRect(0,0,n,n);if(dessus)dessus(g);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0,n,n);return c}
function calques(p){return p.star?[['vide',p.coul]]:[['peau',p.skin],['maillot',p.coul],['chev'+(p.hs||0),p.hair]]}
function peint(cv){
  const p=REG[cv.dataset.pl];if(!p)return;const L=calques(p);if(L.some(([k])=>!CAL[k].complete||!CAL[k].naturalWidth))return;
  const n=Math.min(420,Math.round((cv.clientWidth||120)*Math.min(2,window.devicePixelRatio||1)));cv.width=cv.height=n;const g=cv.getContext('2d');
  const flocage=q=>{q.globalCompositeOperation='multiply';q.globalCompositeOperation='source-over';q.globalAlpha=.94;q.fillStyle=clair(p.coul)?'#14181a':'#ffffff';q.textAlign='center';q.textBaseline='alphabetic';
    const nm=(p.nom||'').split(' ').slice(-1)[0].toUpperCase(),F='"Sofia Sans Extra Condensed","Arial Narrow",sans-serif';let t=n*.105;q.font='800 '+t+'px '+F;const w=q.measureText(nm).width;if(w>n*.36){t*=n*.36/w;q.font='800 '+t+'px '+F}
    const h=p.hs===4&&!p.star?.03:0;q.fillText(nm,n*.5,n*(.505+h));q.font='900 '+n*.36+'px '+F;q.fillText(p.num,n*.5,n*(.785+h));q.globalAlpha=.30;q.globalCompositeOperation='multiply';q.drawImage(CAL[p.star?'vide':'maillot'],0,0,n,n);q.globalAlpha=1};
  for(const [k,c] of L)g.drawImage(teinte(CAL[k],c,n,k==='maillot'||k==='vide'?flocage:null),0,0);
  cv.dataset.ok=1}
/* on ne dessine que les joueurs visibles à l’écran : l’album en compte plus de cent */
const oeil='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){peint(e.target);if(e.target.dataset.ok)oeil.unobserve(e.target)}},{rootMargin:'300px'}):null;
function peindre(){for(const c of document.querySelectorAll('canvas.pl:not([data-ok])')){if(oeil){oeil.unobserve(c);oeil.observe(c)}else peint(c)}}
document.fonts?.load('900 40px "Sofia Sans Extra Condensed"').then(()=>{for(const c of document.querySelectorAll('canvas.pl'))delete c.dataset.ok;peindre()}).catch(()=>{});
const joueur=p=>{REG[p.id]=p;return `<canvas class="pl" data-pl="${esc(p.id)}" aria-hidden="true"></canvas>`};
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
/* ---- clubs rivaux inventés : écusson, couleurs, stade, effectif ---- */
const ADVX=[
 ['Les Tortues Rapides',56,'tortue','#2f9e44','#ffd43b','Stade de la Mare'],['US Escargots',59,'escargot','#a9743a','#f1e3c8','Parc des Limaces'],['FC Pingouins',62,'pingouin','#1c1c1c','#ffffff','Arena Banquise'],['Les Castors Têtus',65,'castor','#8a4b20','#4dabf7','Stade du Barrage'],['Racing Hiboux',68,'hibou','#5f3dc4','#fab005','Stade de Minuit'],['AS Loups Gris',71,'loup','#495057','#ced4da','Forêt Arena'],['Olympique Faucons',74,'faucon','#c92a2a','#ffffff','Stade des Falaises'],['Les Requins Bleus',77,'requin','#1864ab','#74c0fc','Stade de l’Océan'],['Dynamo Tigres',80,'tigre','#f76707','#111111','Jungle Stadium'],['Les Dragons d’Or',83,'dragon','#b8860b','#c92a2a','Volcan Arena'],['Titans FC',86,'titan','#343a40','#e64980','Stade Olympe'],['Les Invincibles',90,'lion','#7b2ff7','#ffd700','Stade des Étoiles']];
const SL=['GB','DEF','DEF','DEF','DEF','MIL','MIL','MIL','ATT','ATT','ATT'];
const used2=new Set(P.map(p=>p.nom));
const ADVC=ADVX.map(([nom,o,ic,c1,c2,stade],ai)=>{
  const roster=SL.map((poste,j)=>{let n;let g=0;do{n=pick(PRE)+' '+pick(NOM)}while(used2.has(n)&&g++<50);used2.add(n);const ovr=Math.max(45,Math.min(95,o+int(-5,5)+(j>=8?2:0)));
    return {id:'a'+ai+'-'+j,nom:n,poste,ovr,rar:ovr>=88?'legende':ovr>=77?'or':ovr>=67?'argent':'bronze',pays:'',flag:pick(PAYS)[1],club:nom,coul:c1,st:statsFor(poste,ovr),skin:pick(SKIN),hair:pick(HAIR),hs:int(0,4),num:j===0?1:int(2,30)}});
  return {nom,ovr:o,ic,c1,c2,stade,roster,capitaine:roster[10].nom};
});
const ADV=ADVC.map(a=>[a.nom,a.ovr]);
let nc=0;
function crest(c1,c2,txt,size=56){
  const e=CE2.EMB[txt],id='ec'+(++nc),D='M50 3 C62 11 78 14 94 13 V58 C94 86 74 104 50 115 C26 104 6 86 6 58 V13 C22 14 38 11 50 3Z';
  return `<svg viewBox="0 0 100 118" width="${size}" height="${Math.round(size*1.18)}" aria-hidden="true" style="flex:none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient><clipPath id="${id}c"><path d="${D}"/></clipPath></defs>
  <path d="${D}" fill="${c1}"/><g clip-path="url(#${id}c)"><path d="M50 0H100V118H50Z" fill="#000" opacity=".13"/><path d="${D}" fill="url(#${id})"/></g><path d="${D}" fill="none" stroke="${c2}" stroke-width="6"/><path d="${D}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="1.6"/>
  ${e?`<g transform="translate(19 25) scale(.121)" fill="${c2}">${e}</g>`:`<text x="50" y="${txt.length>2?71:74}" text-anchor="middle" font-size="${txt.length>2?40:50}" font-weight="900" fill="${c2}" font-family="'Sofia Sans Extra Condensed','Arial Narrow',sans-serif">${esc(txt)}</text>`}</svg>`}
/* terrain en perspective avec les joueurs en 4-3-3 */
const POS433=[[50,97],[13,79],[37,83],[63,83],[87,79],[21,56],[50,61],[79,56],[19,30],[50,24],[81,30]];
function pitch(players,opt={}){
  return `<div class="p3" role="img" aria-label="${esc(opt.label||'Terrain')} : ${players.map((p,i)=>p?esc(p.nom):SL[i]+' libre').join(', ')}"><div class="sol"><svg viewBox="0 0 100 128" preserveAspectRatio="none" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width=".7"><rect x="3" y="3" width="94" height="122"/><path d="M3 64H97M24 3V22H76V3M37 3V11H63V3M24 125V106H76V125M37 125V117H63V125M41 22A10 9 0 0 0 59 22M41 106A10 9 0 0 1 59 106"/><circle cx="50" cy="64" r="11"/></svg>
  ${players.map((p,i)=>{const [x,y]=POS433[i];return `<div class="jo${p?'':' vide'}" style="left:${x}%;top:${y}%">${p?joueur({...p,id:p.id+'t'+(opt.c1||''),coul:i===0?'#3a4048':opt.c1||p.coul})+`<span>${esc(p.nom.split(' ').slice(-1)[0])} ${p.ovr}</span>`:`<span>${SL[i]}</span>`}</div>`}).join('')}</div></div>`;
}
function card(p,opt={}){
  const L=['VIT','TIR','PAS','DRI','DEF','PHY'];const lab=opt.labels||{};const k=opt.locked;const long=Object.keys(lab).length>0;
  return `<div class="fcard r-${p.rar}${p.star&&!k?(p.icone?' icone':' star'):''}${opt.small?' sm':''}${long?' lab':''}${k?' locked':''}"><div class="corps">
   ${k?'<span class="q">?</span>':joueur(p)}
   <div class="fc-ovr"><b>${k?'':p.ovr}</b><small>${esc(p.poste)}</small>${k?'':flag(p.flag)}</div>
   <div class="bas"><div class="fc-name">${k?RARL[p.rar]:esc(p.nom)}</div>
   ${opt.small||k?'':`<div class="fc-stats">${L.map(s=>`<span><b>${p.st[s]}</b> ${esc(lab[s]||s)}</span>`).join('')}</div>`}${k?'':`<div class="fc-club">${opt.small?(p.icone?'Icône':p.star?'Star':RARL[p.rar]):esc(p.club||'')+' · '+(p.icone?'Icône':p.star?'Star':RARL[p.rar])}</div>`}</div></div></div>`;
}
CE2.FOOT={ADVC,crest,pitch,peindre,SL,players:P,byId:Object.fromEntries(P.map(p=>[p.id,p])),ADV,RARL,card,joueur,flag,CLUBS};
})();
