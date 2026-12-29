/* Comptes et sauvegarde en ligne, quand le site est hébergé sur Cloudflare.
   Ailleurs (page Claude, fichier ouvert seul), ce fichier ne fait rien et l’application garde son stockage habituel. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ETAT=null,fini;
const C=window.CE2_COMPTE={actif:false,attente:0,moi:null,suivi:null,maj:()=>{}};

/* ---------- appels au serveur ---------- */
async function api(nom,b,opt){
  const r=await fetch('/api/'+nom,{method:'POST',headers:{'content-type':'application/json','x-ce2':'1'},body:JSON.stringify(b||{}),credentials:'same-origin',...opt});
  const j=await r.json().catch(()=>null);
  if(!r.ok||!j){const e=new Error(j&&j.erreur||'Le site ne répond pas. Réessaie.');e.statut=r.status;e.nous=!!(j&&j.erreur);throw e}
  return j;
}
/* le code secret ne quitte jamais l’appareil : on envoie une empreinte longue à calculer */
const cleDe=t=>String(t||'').normalize('NFC').replace(/[^\p{L}\p{N} '’.-]/gu,'').replace(/\s+/g,' ').trim().normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
async function empreinte(pseudo,code){
  const e=new TextEncoder();const k=await crypto.subtle.importKey('raw',e.encode(code.normalize('NFC').trim()),'PBKDF2',false,['deriveBits']);
  const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('ce2-stade|'+cleDe(pseudo)),iterations:300000},k,256);
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
}

/* ---------- base de données : même forme que celle attendue par app.js ----------
   Chaque écriture est d’abord notée sur l’appareil, puis envoyée. Sans connexion, elle attend et part plus tard. */
function creerBase(joueur){
  const COLS=['reponses','ecole','temps','reglages','club'];
  const P='ce2c.'+(joueur||C.moi.id)+'.';const mem=new Map();
  const garde={set(k,v){try{localStorage.setItem(P+k,v)}catch(e){mem.set(k,v)}},get(k){return mem.get(k)??localStorage.getItem(P+k)},del(k){mem.delete(k);try{localStorage.removeItem(P+k)}catch(e){}},
    cles(){const l=[...mem.keys()];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(P))l.push(k.slice(P.length))}}catch(e){}return [...new Set(l)]}};
  const D=Object.fromEntries(COLS.map(c=>[c,new Map()]));const abo={};let rev=0,pret=false,occupe=false,encore=false,pause=0,minuteur=0;
  const dire=()=>{const n=garde.cles().length;C.attente=pause?n:0;C.maj()};
  const envoie=c=>{if(abo[c])abo[c].cb({docs:[...D[c]].map(([id,v])=>({id,data:()=>JSON.parse(v)})),metadata:{fromCache:false}})};
  const pose=(c,id,v)=>{if(v==null)D[c].delete(id);else D[c].set(id,v)};
  async function synchro(opt){
    if(occupe){encore=true;return}occupe=true;clearTimeout(minuteur);
    try{
      let suite;const change=new Set();
      do{
        const lot=garde.cles().slice(0,200).map(k=>[k,garde.get(k)]).filter(x=>x[1]!=null);
        const r=await api('sync',{joueur,depuis:rev,ops:lot.map(([k,v])=>{const i=k.indexOf('/');return {c:k.slice(0,i),id:k.slice(i+1),d:JSON.parse(v)}})},opt);
        for(const [k,v] of lot)if(garde.get(k)===v)garde.del(k);
        const enAttente=new Set(garde.cles());
        for(const x of r.docs){if(!D[x.c]||enAttente.has(x.c+'/'+x.id))continue;const v=x.d==null?null:JSON.stringify(x.d);if((D[x.c].get(x.id)??null)!==v){pose(x.c,x.id,v);change.add(x.c)}}
        rev=r.rev;suite=r.suite||(enAttente.size&&lot.length===200);
      }while(suite);
      pause=0;
      if(!pret){pret=true;for(const k of garde.cles()){const i=k.indexOf('/');const v=garde.get(k);pose(k.slice(0,i),k.slice(i+1),v==='null'?null:v)}COLS.forEach(envoie)}
      else change.forEach(envoie);
    }catch(e){
      if(e.statut===401){location.reload();return}
      if(e.statut===400||e.statut===413){for(const c of COLS)if(abo[c]&&abo[c].err){abo[c].err({code:e.message});break}pause=6e4}
      else pause=Math.min(6e4,(pause||2500)*2);
    }finally{occupe=false}
    dire();
    if(encore){encore=false;return synchro()}
    minuteur=setTimeout(()=>{if(document.visibilityState==='visible'||garde.cles().length)synchro()},pause||45000);
  }
  let t=0;const bientot=()=>{clearTimeout(t);t=setTimeout(synchro,150)};
  addEventListener('online',()=>synchro());
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')synchro();else if(garde.cles().length)synchro({keepalive:true})});
  const note=(c,id,v)=>{garde.set(c+'/'+id,v);pose(c,id,v==='null'?null:v);bientot();return Promise.resolve()};
  return {collection:c=>({
    onSnapshot(cb,err){abo[c]={cb,err};if(pret)envoie(c);else if(COLS.every(x=>abo[x]))synchro();return()=>{delete abo[c]}},
    doc:id=>({set:o=>note(c,id,JSON.stringify(o)),delete:()=>note(c,id,'null')})
  }),vider:async()=>{await synchro();return garde.cles().length}};
}
let BASE=null;
function brancher(joueur){
  C.actif=true;BASE=creerBase(joueur);
  window.claude={use:async n=>n==='db'?BASE:n==='sample'&&ETAT.ia?{json:async t=>{try{return await api('correction',{demande:t})}catch(e){if(e.statut===429)e.code='rate_limited';throw e}}}:null};
}

/* ---------- écrans ---------- */
const app=()=>$('#app');
function dit(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(e._t);e._t=setTimeout(()=>e.style.display='none',4500)}
function ecran(titre,sous,corps){
  document.body.className='kidbody';$('#stage').dataset.s='home';
  app().innerHTML=`<main class="entree"><div class="entree-t"><h1>${titre}</h1>${sous?`<p>${sous}</p>`:''}</div><div class="card entree-c">${corps}</div></main>`;scrollTo(0,0);
}
const codeEnfant='Au moins 6 chiffres ou lettres. Ne le dis à personne, sauf à tes parents.';
const champ=(id,lab,o={})=>`<label for="${id}">${lab}</label><input id="${id}" ${o.type?`type="${o.type}"`:''} autocomplete="${o.ac||'off'}" autocapitalize="none" spellcheck="false" maxlength="${o.max||60}" required value="${esc(o.v||'')}">${o.aide?`<p class="small mut aide">${o.aide}</p>`:''}`;
/* branche un formulaire : bouton bloqué pendant l’envoi, erreur affichée sous les champs */
function form(id,f){
  const el=$('#'+id);if(!el)return;const b=el.querySelector('button.p,button.sun');
  el.addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();if(b.disabled)return;let m=el.querySelector('.faute');if(!m){m=document.createElement('p');m.className='faute';m.setAttribute('role','alert');b.parentElement.before(m)}m.textContent='';b.disabled=true;
    try{await f()}catch(x){m.textContent=x.message||'Cela n’a pas marché.'}b.disabled=false});
  el.querySelector('input')?.focus({preventScroll:true});
}
const court=(v,n)=>{if(v.trim().length<n)throw new Error('Ce code est trop court : il en faut au moins '+n+'.')};

function installer(){
  ecran('Bienvenue !','On prépare le site en une minute.',`<form id="fI"><h2>Compte du parent</h2><p>Ce compte sert à créer les joueurs, à suivre leur travail et à inviter des copains.</p>
   ${champ('i1','Choisis un mot de passe',{type:'password',ac:'new-password',aide:'Au moins 8 caractères.'})}${champ('i2','Écris-le une deuxième fois',{type:'password',ac:'new-password'})}<div class="row"><button class="btn p big">Créer le compte</button></div></form>`);
  form('fI',async()=>{const v=$('#i1').value;court(v,8);if(v!==$('#i2').value)throw new Error('Les deux mots de passe sont différents.');
    const r=await api('installer',{secret:await empreinte('parent',v)});C.moi=r.compte;
    ecran('C’est prêt','',`<h2>Ton code de secours</h2><p>Note-le sur papier. Il est le seul moyen de revenir si tu oublies le mot de passe, et il ne sera plus affiché.</p><p class="secours">${esc(r.secours.replace(/(.{4})(?=.)/g,'$1 '))}</p><div class="row"><button class="btn p big" id="ok">Je l’ai noté</button></div>`);
    $('#ok').onclick=parent});
}
function connexion(qui){
  const P=qui==='parent';
  ecran(P?'Espace parent':'Prêt à jouer ?',P?'':'Entre ton surnom et ton code pour retrouver ton club.',`<form id="fC">${P?champ('c2','Mot de passe',{type:'password',ac:'current-password'}):champ('c1','Ton surnom',{ac:'username',max:20})+champ('c2','Ton code secret',{type:'password',ac:'current-password'})}
   <div class="row"><button class="btn ${P?'p':'sun'} big">${P?'Entrer':'Entrer sur le terrain'}</button></div></form>
   <div class="row liens"><button class="btn sm ghost" id="autre">${P?'Je suis un joueur':'Je suis le parent'}</button><button class="btn sm ghost" id="inv">${P?'Mot de passe oublié':'J’ai une invitation'}</button></div>`);
  $('#autre').onclick=()=>connexion(P?'':'parent');$('#inv').onclick=()=>P?oubli():inscription('');
  form('fC',async()=>{const n=P?'parent':$('#c1').value;const r=await api('connexion',{pseudo:n,secret:await empreinte(n,$('#c2').value)});C.moi=r.compte;entrer()});
}
function oubli(){
  ecran('Espace parent','',`<form id="fO"><h2>Mot de passe oublié</h2>${champ('o1','Code de secours')}${champ('o2','Nouveau mot de passe',{type:'password',ac:'new-password',aide:'Au moins 8 caractères.'})}<div class="row"><button class="btn p big">Changer</button><button type="button" class="btn ghost" id="ret">Retour</button></div></form>`);
  $('#ret').onclick=()=>connexion('parent');
  form('fO',async()=>{const v=$('#o2').value;court(v,8);const r=await api('recuperer',{secours:$('#o1').value,secret:await empreinte('parent',v)});C.moi=r.compte;dit('Mot de passe changé.');parent()});
}
async function inscription(code){
  if(!code){
    ecran('Tu es invité ?','Recopie le code que ton copain t’a donné.',`<form id="fK">${champ('k1','Code d’invitation')}<div class="row"><button class="btn sun big">Continuer</button><button type="button" class="btn ghost" id="ret">Retour</button></div></form>`);
    $('#ret').onclick=()=>connexion();form('fK',async()=>{const v=$('#k1').value;const r=await api('invitation',{code:v});inscrire(v,r.par)});return;
  }
  try{const r=await api('invitation',{code});inscrire(code,r.par)}catch(e){dit(e.message);connexion()}
}
function inscrire(code,par){
  ecran('Bienvenue dans l’équipe !',`Invitation de ${esc(par)}. Crée ton club et tes progrès seront gardés.`,`<form id="fN">${champ('n1','Choisis un surnom',{ac:'username',max:20,aide:'Pas ton nom de famille.'})}${champ('n2','Choisis un code secret',{type:'password',ac:'new-password',aide:codeEnfant})}${champ('n3','Écris ton code une deuxième fois',{type:'password',ac:'new-password'})}
   <label class="coche"><input type="checkbox" id="n4" required> <span>Mon parent est d’accord pour que je crée ce compte. Le site garde seulement mon surnom et mes réponses aux exercices.</span></label>
   <div class="row"><button class="btn sun big">Créer mon club</button></div></form>`);
  form('fN',async()=>{const n=$('#n1').value,v=$('#n2').value;court(v,6);if(v!==$('#n3').value)throw new Error('Les deux codes sont différents.');
    const r=await api('inscrire',{code,pseudo:n,secret:await empreinte(n,v)});history.replaceState(null,'','/');C.moi=r.compte;entrer()});
}
const quand=t=>t?new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long'}):'jamais';
async function parent(){
  history.replaceState(null,'','/');document.body.className='';
  let J;try{J=(await api('joueurs')).joueurs}catch(e){if(e.statut===401){connexion('parent');return}dit(e.message);J=[]}
  const fam=J.filter(j=>j.famille),cop=J.filter(j=>!j.famille);
  const ligne=j=>`<div class="joueur"><div class="grow"><h3>${esc(j.pseudo)}</h3><span class="small mut">${j.reponses} réponse${j.reponses>1?'s':''} · dernière visite : ${quand(j.vu)}</span></div>
   <div class="row">${j.famille?`<button class="btn sm p" data-p="suivi" data-id="${j.id}">Voir son suivi</button>`:''}<button class="btn sm" data-p="gerer" data-id="${j.id}">Gérer</button></div></div>`;
  app().innerHTML=`<header class="top"><div class="wrap" style="padding-bottom:18px"><h1 class="grow" style="font-size:44px">Espace parent</h1><button class="btn" data-p="sortir">Se déconnecter</button></div></header>
  <main class="wrap amain" style="padding-top:22px;padding-bottom:60px"><section class="card"><h2>Les enfants de la famille</h2>${fam.map(ligne).join('')||'<p>Crée le compte de ton enfant pour commencer. Il se connectera avec son surnom et son code.</p>'}
   <div class="row" style="margin-top:14px"><button class="btn ${fam.length?'':'p'}" data-p="creer">Ajouter un enfant</button></div></section>
  <section class="card" style="margin-top:16px"><h2>Les copains</h2>${cop.map(ligne).join('')||'<p>Aucun copain pour l’instant. Chaque invitation sert une fois et dure 14 jours.</p>'}
   <p class="small mut">Chaque copain a son propre club et ses propres progrès. Leur travail détaillé n’est pas visible ici.</p><div class="row"><button class="btn" data-p="inviter">Inviter un copain</button></div></section>
  <section class="card" style="margin-top:16px"><h2>Mot de passe</h2><button class="btn" data-p="mdp">Changer mon mot de passe</button></section></main>`;
  app().onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const j=J.find(x=>x.id===b.dataset.id);({suivi:()=>{location.hash='suivi='+j.id;location.reload()},gerer:()=>gerer(j),creer:creerEnfant,inviter:()=>C.inviter(),mdp:changerMdp,sortir:C.sortir})[b.dataset.p]()};
}
function dialogue(h){const d=$('#dlg');$('#dlgc').innerHTML=h;if(!d.open)d.showModal();const x=$('#dfin');if(x)x.onclick=()=>d.close()}
const fermer=()=>$('#dlg').close();
function creerEnfant(){
  dialogue(`<form id="fE"><h2>Ajouter un enfant</h2>${champ('e1','Surnom',{max:20,aide:'Évite le nom de famille.'})}${champ('e2','Code secret de l’enfant',{aide:'Au moins 6 chiffres ou lettres, faciles à retenir pour lui.'})}<div class="row"><button class="btn p">Créer</button><button type="button" class="btn ghost" id="dfin">Annuler</button></div></form>`);
  form('fE',async()=>{const n=$('#e1').value,v=$('#e2').value;court(v,6);await api('joueur-creer',{pseudo:n,secret:await empreinte(n,v)});fermer();dit('Compte créé.');parent()});
}
function changerMdp(){
  dialogue(`<form id="fM"><h2>Changer mon mot de passe</h2>${champ('m1','Mot de passe actuel',{type:'password',ac:'current-password'})}${champ('m2','Nouveau mot de passe',{type:'password',ac:'new-password',aide:'Au moins 8 caractères. Tes autres appareils seront déconnectés.'})}<div class="row"><button class="btn p">Changer</button><button type="button" class="btn ghost" id="dfin">Annuler</button></div></form>`);
  form('fM',async()=>{const v=$('#m2').value;court(v,8);await api('parent-secret',{ancien:await empreinte('parent',$('#m1').value),secret:await empreinte('parent',v)});fermer();dit('Mot de passe changé.')});
}
function gerer(j){
  dialogue(`<h2>${esc(j.pseudo)}</h2>
  <form id="fG">${champ('g1','Nouveau code secret',{aide:'Si le code est oublié. Au moins 6 chiffres ou lettres.'})}<div class="row"><button class="btn p sm">Changer le code</button></div></form>
  ${j.famille?`<label class="coche"><input type="checkbox" id="g2" ${j.inviter?'checked':''}> <span>Peut inviter des copains</span></label>
  <h3 style="margin-top:22px">Reprendre une sauvegarde</h3><p class="small">Pour retrouver les progrès de l’ancien site. Les réponses déjà faites ici sont gardées.</p><form id="fS"><label for="g3">Fichier de sauvegarde</label><input type="file" id="g3" accept=".json,application/json"><label for="g4">Ou colle la copie ici</label><textarea id="g4" rows="3"></textarea><div class="row"><button class="btn p sm">Reprendre</button></div></form>`:''}
  <h3 style="margin-top:22px">Supprimer</h3><p class="small">Efface le compte et tous ses progrès. On ne peut pas revenir en arrière.</p><form id="fD">${champ('g5',`Écris « ${esc(j.pseudo)} » pour confirmer`)}<div class="row"><button class="btn p sm">Supprimer ce compte</button><button type="button" class="btn sm ghost" id="dfin">Fermer</button></div></form>`);
  if(j.famille){$('#g2').onchange=e=>api('joueur-inviter',{id:j.id,oui:e.target.checked}).then(()=>{j.inviter=e.target.checked;dit('Enregistré.')},x=>dit(x.message));
    form('fS',async()=>{const f=$('#g3').files[0];const t=f?await f.text():$('#g4').value;const n=await importer(j.id,t);fermer();dit(n+' éléments repris.');parent()})}
  form('fD',async()=>{if(cleDe($('#g5').value)!==cleDe(j.pseudo))throw new Error('Ce n’est pas le bon surnom.');await api('joueur-supprimer',{id:j.id});fermer();dit('Compte supprimé.');parent()});
  form('fG',async()=>{const v=$('#g1').value;court(v,6);await api('joueur-secret',{id:j.id,secret:await empreinte(j.pseudo,v)});fermer();dit('Code changé.')});
}
async function importer(id,t){
  let o;try{o=JSON.parse(t)}catch(e){throw new Error('Ce n’est pas une sauvegarde du site.')}
  const ops=[];for(const c of ['reponses','ecole','temps','reglages','club'])for(const d of Array.isArray(o[c])?o[c]:[]){if(!d||typeof d.id!=='string')continue;const x={...d};if(c==='reglages'&&/masqu/.test(x.code||''))delete x.code;ops.push({c,id:x.id,d:x})}
  if(!ops.length)throw new Error('Cette sauvegarde est vide.');
  for(let i=0;i<ops.length;i+=200)await api('importer',{id,ops:ops.slice(i,i+200)});
  return ops.length;
}
C.inviter=async()=>{
  try{
    const {code}=await api('inviter');const lien=location.origin+'/#invite='+code;
    dialogue(`<h2>Inviter un copain</h2><p>Donne-lui ce lien ou ce code. Il sert une seule fois et dure 14 jours. Son parent doit être d’accord.</p><p class="secours">${esc(code)}</p><label for="lien">Lien</label><input id="lien" readonly value="${esc(lien)}"><div class="row"><button class="btn p" id="part">${navigator.share?'Envoyer':'Copier le lien'}</button><button class="btn ghost" id="dfin">Fermer</button></div>`);
    $('#part').onclick=async()=>{try{if(navigator.share)await navigator.share({title:'Viens t’entraîner avec moi',text:'Viens t’entraîner avec moi !',url:lien});else{await navigator.clipboard.writeText(lien);dit('Lien copié.')}}catch(e){if(e.name!=='AbortError'){$('#lien').select();dit('Sélectionne le lien et copie-le.')}}};
  }catch(e){dit(e.message)}
};
C.sortir=async()=>{
  if(BASE){const n=await BASE.vider().catch(()=>1);if(n){dit('Pas de connexion : reste connecté pour ne pas perdre tes dernières réponses.');return}}
  try{await api('deconnexion')}catch(e){dit(e.message);return}location.href='/';
};
C.retourParent=()=>{location.href='/'};

function entrer(){
  app().onclick=null;const m=location.hash.match(/suivi=([0-9a-f]+)/);
  if(C.moi.role==='parent'){if(!m){parent();return}C.suivi=m[1];brancher(m[1])}else brancher();
  app().innerHTML='<div class="attente"><i class="bl roule" style="width:84px"></i><span>Chargement…</span></div>';fini();
}
/* app.js attend cette promesse avant de démarrer */
window.CE2_ACCUEIL=new Promise(r=>{fini=r;
  if(window.claude||!/^https?:$/.test(location.protocol)||/claude/.test(location.hostname)){r();return}
  (async()=>{
    try{ETAT=await api('etat')}catch(e){
      let deja=false;try{deja=!!localStorage.getItem('ce2c.actif')}catch(x){}
      if(!e.nous&&!deja){r();return} /* pas notre serveur : stockage habituel */
      app().innerHTML='<div class="attente"><span>Pas de connexion. Vérifie Internet, puis réessaie.</span><button class="btn p" id="re">Réessayer</button></div>';$('#re').onclick=()=>location.reload();return}
    if(ETAT.app!=='ce2'){r();return}
    try{localStorage.setItem('ce2c.actif','1')}catch(e){}
    const inv=location.hash.match(/invite=([A-Za-z0-9]+)/);
    if(!ETAT.installe){installer();return}
    if(ETAT.compte){C.moi=ETAT.compte;entrer();return}
    if(inv)inscription(inv[1]);else connexion();
  })()});
})();
