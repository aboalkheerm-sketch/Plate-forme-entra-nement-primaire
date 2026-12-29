/* Phrase du jour : une phrase par jour, analysée étape par étape.
   Groupes : [S:…] sujet, [V:…] verbe conjugué, [COD:…], [COI:…], [ATT:…] attribut du sujet,
   [CCL:…] où, [CCT:…] quand, [CCM:…] comment. Niveau 1 à 4 (4 = notions de CM1). */
(()=>{
const P=[
/* ---- niveau 1 ---- */
{n:1,p:'[S:Le chat] [V:boit] [COD:son lait].',inf:'boire',t:'présent',nat:{chat:'nom',son:'déterminant'},tr:['Mets la phrase à la forme négative.','Le chat ne boit pas son lait.']},
{n:1,p:'[S:Léa] [V:range] [COD:sa chambre] [CCT:le samedi].',inf:'ranger',t:'présent',nat:{chambre:'nom',sa:'déterminant'},tr:['Remplace « Léa » par « Léa et Tom ».','Léa et Tom rangent leur chambre le samedi.|Léa et Tom rangent leurs chambres le samedi.|Léa et Tom rangent sa chambre le samedi.']},
{n:1,p:'[S:Les oiseaux] [V:chantent] [CCL:dans le jardin].',inf:'chanter',t:'présent',nat:{oiseaux:'nom',jardin:'nom',dans:'préposition'},tr:['Remplace « Les oiseaux » par « L’oiseau ».','L’oiseau chante dans le jardin.']},
{n:1,p:'[S:Mon frère] [V:mange] [COD:une pomme rouge].',inf:'manger',t:'présent',nat:{rouge:'adjectif',pomme:'nom'},tr:['Mets la phrase au futur.','Mon frère mangera une pomme rouge.']},
{n:1,p:'[CCT:Ce matin], [S:nous] [V:sommes] [CCL:à la piscine].',inf:'être',t:'présent',nat:{nous:'pronom',piscine:'nom'},tr:['Remplace « nous » par « je ».','Ce matin, je suis à la piscine.']},
{n:1,p:'[S:Tu] [V:as] [COD:un beau cahier].',inf:'avoir',t:'présent',nat:{beau:'adjectif',tu:'pronom'},tr:['Remplace « Tu » par « Vous ».','Vous avez un beau cahier.']},
{n:1,p:'[S:La maîtresse] [V:écrit] [COD:la date] [CCL:au tableau].',inf:'écrire',t:'présent',nat:{maîtresse:'nom',la:'déterminant'},tr:['Mets la phrase à la forme négative.','La maîtresse n’écrit pas la date au tableau.']},
{n:1,p:'[S:Les enfants] [V:jouent] [CCM:calmement].',inf:'jouer',t:'présent',nat:{calmement:'adverbe',enfants:'nom'},tr:['Remplace « Les enfants » par « L’enfant ».','L’enfant joue calmement.']},
{n:1,p:'[S:Papa] [V:prépare] [COD:des crêpes] [CCT:le dimanche].',inf:'préparer',t:'présent',nat:{crêpes:'nom',des:'déterminant'},tr:['Mets la phrase au futur.','Papa préparera des crêpes le dimanche.']},
{n:1,p:'[S:Je] [V:lis] [COD:une histoire] [CCT:le soir].',inf:'lire',t:'présent',nat:{histoire:'nom',je:'pronom'},tr:['Remplace « Je » par « Nous ».','Nous lisons une histoire le soir.']},
{n:1,p:'[S:Le petit chien] [V:dort] [CCL:sous la table].',inf:'dormir',t:'présent',nat:{petit:'adjectif',sous:'préposition'},tr:['Remplace « Le petit chien » par « Les petits chiens ».','Les petits chiens dorment sous la table.']},
{n:1,p:'[S:Ma sœur] [V:fait] [COD:ses devoirs] [CCL:dans sa chambre].',inf:'faire',t:'présent',nat:{devoirs:'nom',ses:'déterminant'},tr:['Mets la phrase à la forme négative.','Ma sœur ne fait pas ses devoirs dans sa chambre.']},
/* ---- niveau 2 ---- */
{n:2,p:'[CCT:Demain], [S:nous] [V:irons] [CCL:au musée].',inf:'aller',t:'futur',nat:{demain:'adverbe',musée:'nom'},tr:['Remplace « nous » par « ils ».','Demain, ils iront au musée.']},
{n:2,p:'[S:Autrefois, les enfants]',skip:1},
{n:2,p:'[CCT:Autrefois], [S:la fillette] [V:écrivait] [COD:ses leçons] [CCM:à la plume].',inf:'écrire',t:'imparfait',nat:{ses:'déterminant',plume:'nom'},tr:['Mets le verbe au présent (commence par « Aujourd’hui, »).','Aujourd’hui, la fillette écrit ses leçons à la plume.']},
{n:2,p:'[S:Le vieux pêcheur] [V:répare] [COD:son filet] [CCL:sur le port].',inf:'réparer',t:'présent',nat:{vieux:'adjectif',port:'nom'},tr:['Mets la phrase à l’imparfait.','Le vieux pêcheur réparait son filet sur le port.']},
{n:2,p:'[CCT:Pendant les vacances], [S:mes cousins] [V:viendront] [CCL:chez nous].',inf:'venir',t:'futur',nat:{cousins:'nom',pendant:'préposition'},tr:['Remplace « mes cousins » par « mon cousin ».','Pendant les vacances, mon cousin viendra chez nous.']},
{n:2,p:'[S:Les élèves attentifs] [V:écoutent] [COD:la consigne] [CCM:en silence].',inf:'écouter',t:'présent',nat:{attentifs:'adjectif',consigne:'nom'},tr:['Mets la phrase au futur.','Les élèves attentifs écouteront la consigne en silence.']},
{n:2,p:'[S:Tu] [V:finiras] [COD:ton dessin] [CCT:ce soir].',inf:'finir',t:'futur',nat:{dessin:'nom',ton:'déterminant'},tr:['Remplace « Tu » par « Vous ».','Vous finirez votre dessin ce soir.|Vous finirez ton dessin ce soir.']},
{n:2,p:'[CCT:Chaque hiver], [S:la neige] [V:recouvrait] [COD:les montagnes].',inf:'recouvrir',t:'imparfait',nat:{neige:'nom',montagnes:'nom'},tr:['Mets le verbe au présent.','Chaque hiver, la neige recouvre les montagnes.']},
{n:2,p:'[S:Un énorme camion] [V:bloque] [COD:la rue] [CCT:depuis ce matin].',inf:'bloquer',t:'présent',nat:{énorme:'adjectif',un:'déterminant'},tr:['Remplace « Un énorme camion » par « Deux énormes camions ».','Deux énormes camions bloquent la rue depuis ce matin.']},
{n:2,p:'[S:Nous] [V:avions] [COD:un chat noir] [CCL:à la ferme].',inf:'avoir',t:'imparfait',nat:{noir:'adjectif',nous:'pronom'},tr:['Mets le verbe au futur.','Nous aurons un chat noir à la ferme.']},
{n:2,p:'[S:Le boulanger] [V:prépare] [COD:le pain] [CCT:très tôt].',inf:'préparer',t:'présent',nat:{boulanger:'nom',très:'adverbe'},tr:['Mets la phrase à la forme négative.','Le boulanger ne prépare pas le pain très tôt.']},
{n:2,p:'[CCL:Dans la forêt], [S:les écureuils] [V:cachent] [COD:des noisettes].',inf:'cacher',t:'présent',nat:{écureuils:'nom',noisettes:'nom'},tr:['Mets la phrase à l’imparfait.','Dans la forêt, les écureuils cachaient des noisettes.']},
{n:2,p:'[S:Vous] [V:ferez] [COD:une belle affiche] [CCM:avec des feutres].',inf:'faire',t:'futur',nat:{belle:'adjectif',affiche:'nom'},tr:['Remplace « Vous » par « Je ».','Je ferai une belle affiche avec des feutres.']},
/* ---- niveau 3 ---- */
{n:3,p:'[CCT:Hier], [S:Inès] [V:a trouvé] [COD:un coquillage] [CCL:sur la plage].',inf:'trouver',t:'passé composé',nat:{coquillage:'nom',hier:'adverbe'},tr:['Mets le verbe au futur (commence par « Demain, »).','Demain, Inès trouvera un coquillage sur la plage.']},
{n:3,p:'[S:Les joueurs] [V:sont entrés] [CCL:sur le terrain] [CCM:sous les applaudissements].',inf:'entrer',t:'passé composé',nat:{joueurs:'nom',terrain:'nom'},tr:['Remplace « Les joueurs » par « La joueuse ».','La joueuse est entrée sur le terrain sous les applaudissements.']},
{n:3,p:'[CCT:La semaine dernière], [S:notre classe] [V:a visité] [COD:un château fort].',inf:'visiter',t:'passé composé',nat:{fort:'adjectif',notre:'déterminant'},tr:['Mets la phrase à la forme négative.','La semaine dernière, notre classe n’a pas visité un château fort.|La semaine dernière, notre classe n’a pas visité de château fort.']},
{n:3,p:'[S:Le chien de mon voisin] [V:aboie] [CCM:très fort] [CCT:la nuit].',inf:'aboyer',t:'présent',nat:{voisin:'nom',fort:'adverbe'},tr:['Remplace « Le chien de mon voisin » par « Les chiens de mon voisin ».','Les chiens de mon voisin aboient très fort la nuit.']},
{n:3,p:'[CCL:Au fond du jardin], [S:grand-père] [V:a planté] [COD:des tomates] [CCT:au printemps].',inf:'planter',t:'passé composé',nat:{tomates:'nom',fond:'nom'},tr:['Mets le verbe à l’imparfait.','Au fond du jardin, grand-père plantait des tomates au printemps.']},
{n:3,p:'[S:Elles] [V:sont parties] [CCT:avant la pluie].',inf:'partir',t:'passé composé',nat:{elles:'pronom',avant:'préposition'},tr:['Remplace « Elles » par « Il ».','Il est parti avant la pluie.']},
{n:3,p:'[S:La petite fille aux cheveux bouclés] [V:observe] [COD:les étoiles] [CCM:avec une lunette].',inf:'observer',t:'présent',nat:{bouclés:'adjectif',étoiles:'nom'},tr:['Mets le verbe au passé composé.','La petite fille aux cheveux bouclés a observé les étoiles avec une lunette.']},
{n:3,p:'[CCT:Chaque soir], [S:le gardien] [V:fermait] [COD:les grilles du parc] [CCM:à clé].',inf:'fermer',t:'imparfait',nat:{gardien:'nom',grilles:'nom'},tr:['Mets le verbe au futur.','Chaque soir, le gardien fermera les grilles du parc à clé.']},
{n:3,p:'[S:Nous] [V:avons pris] [COD:le train] [CCL:à Marseille] [CCT:ce matin].',inf:'prendre',t:'passé composé',nat:{train:'nom',matin:'nom'},tr:['Remplace « Nous » par « Je ».','J’ai pris le train à Marseille ce matin.']},
{n:3,p:'[CCM:Doucement], [S:la maman chatte] [V:porte] [COD:ses petits] [CCL:dans le panier].',inf:'porter',t:'présent',nat:{doucement:'adverbe',petits:'nom'},tr:['Mets le verbe au passé composé.','Doucement, la maman chatte a porté ses petits dans le panier.']},
{n:3,p:'[S:Tes amis] [V:ont construit] [COD:une cabane] [CCT:pendant les vacances].',inf:'construire',t:'passé composé',nat:{cabane:'nom',tes:'déterminant'},tr:['Mets la phrase à la forme négative.','Tes amis n’ont pas construit de cabane pendant les vacances.|Tes amis n’ont pas construit une cabane pendant les vacances.']},
{n:3,p:'[CCT:Après le repas], [S:on] [V:a joué] [COD:une partie de cartes].',inf:'jouer',t:'passé composé',nat:{on:'pronom',partie:'nom'},tr:['Remplace « on » par « nous ».','Après le repas, nous avons joué une partie de cartes.']},
/* ---- niveau 4 (CM1) ---- */
{n:4,p:'[S:Mes grands-parents] [V:ont téléphoné] [COI:à leur voisin] [CCT:hier soir].',inf:'téléphoner',t:'passé composé',nat:{voisin:'nom',leur:'déterminant'},tr:['Mets la phrase à la forme négative.','Mes grands-parents n’ont pas téléphoné à leur voisin hier soir.']},
{n:4,p:'[CCT:En 800], [S:le pape] [V:a couronné] [COD:Charlemagne] [CCL:à Rome].',inf:'couronner',t:'passé composé',nat:{pape:'nom',en:'préposition'},tr:['Mets le verbe au présent.','En 800, le pape couronne Charlemagne à Rome.']},
{n:4,p:'[S:Mes parents] [V:parlent] [COI:à la directrice] [CCT:ce soir].',inf:'parler',t:'présent',nat:{directrice:'nom',ce:'déterminant'},tr:['Mets le verbe au futur.','Mes parents parleront à la directrice ce soir.']},
{n:4,p:'[CCL:Sur la colline], [S:le chevalier] [V:apercevait] [COD:un dragon gigantesque].',inf:'apercevoir',t:'imparfait',nat:{gigantesque:'adjectif',colline:'nom'},tr:['Remplace « le chevalier » par « les chevaliers ».','Sur la colline, les chevaliers apercevaient un dragon gigantesque.']},
{n:4,p:'[S:Les élèves de la classe de CM1] [V:discutent] [COI:de leur sortie] [CCM:avec enthousiasme].',inf:'discuter',t:'présent',nat:{sortie:'nom',avec:'préposition'},tr:['Mets le verbe au futur.','Les élèves de la classe de CM1 discuteront de leur sortie avec enthousiasme.']},
{n:4,p:'[S:Le capitaine] [V:obéit] [COI:à l’arbitre] [CCM:sans discuter].',inf:'obéir',t:'présent',nat:{capitaine:'nom',arbitre:'nom'},tr:['Mets le verbe au passé composé.','Le capitaine a obéi à l’arbitre sans discuter.']},
{n:4,p:'[CCT:Soudain], [S:les lumières du stade] [V:ont clignoté] [CCM:très vite].',inf:'clignoter',t:'passé composé',nat:{soudain:'adverbe',stade:'nom'},tr:['Mets le verbe au futur.','Soudain, les lumières du stade clignoteront très vite.']},
{n:4,p:'[S:Cette rivière dangereuse] [V:déborde] [CCT:après chaque orage].',inf:'déborder',t:'présent',nat:{dangereuse:'adjectif',cette:'déterminant'},tr:['Remplace « Cette rivière dangereuse » par « Ces rivières dangereuses ».','Ces rivières dangereuses débordent après chaque orage.']},
{n:4,p:'[S:Vous] [V:penserez] [COI:à votre maillot] [CCT:samedi matin].',inf:'penser',t:'futur',nat:{maillot:'nom',votre:'déterminant'},tr:['Remplace « Vous » par « Tu ».','Tu penseras à ton maillot samedi matin.']},
{n:4,p:'[CCT:Au Moyen Âge], [S:le paysan] [V:cultivait] [COD:les terres du seigneur].',inf:'cultiver',t:'imparfait',nat:{paysan:'nom',seigneur:'nom'},tr:['Remplace « le paysan » par « les paysans ».','Au Moyen Âge, les paysans cultivaient les terres du seigneur.']},
{n:4,p:'[CCL:Dans la cour], [V:jouaient] [S:des enfants bruyants].',inf:'jouer',t:'imparfait',inv:1,nat:{bruyants:'adjectif',cour:'nom'},tr:['Mets le verbe au présent.','Dans la cour, jouent des enfants bruyants.']},
{n:4,p:'[S:Le gardien de but] [V:a arrêté] [COD:le penalty] [CCM:d’une seule main].',inf:'arrêter',t:'passé composé',nat:{gardien:'nom',seule:'adjectif'},tr:['Remplace « Le gardien de but » par « Les gardiennes de but ».','Les gardiennes de but ont arrêté le penalty d’une seule main.']},
].filter(x=>!x.skip);

const ROLE={S:'le sujet',V:'le verbe',COD:'le complément d’objet direct (COD)',COI:'le complément d’objet indirect (COI)',ATT:'l’attribut du sujet',CCL:'le complément circonstanciel de lieu (où ?)',CCT:'le complément circonstanciel de temps (quand ?)',CCM:'le complément circonstanciel de manière (comment ?)'};
const ASK={CCL:'Où ? Touche les mots du complément qui dit OÙ.',CCT:'Quand ? Touche les mots du complément qui dit QUAND.',CCM:'Comment ? Touche les mots du complément qui dit COMMENT.',COD:'Touche les mots du complément du verbe (COD) : on se demande « qui ? » ou « quoi ? » après le verbe.',COI:'Touche les mots du complément du verbe introduit par « à » ou « de » (COI).',ATT:'Touche les mots qui disent comment est le sujet (l’attribut du sujet), après le verbe d’état.'};
function parse(p){
  const words=[],roles={};const re=/\[(\w+):([^\]]+)\]|([^\s\[]+)/g;let m;
  while((m=re.exec(p))){
    if(m[1]){const ws=m[2].split(/\s+/);const idx=[];for(const w of ws){idx.push(words.length);words.push(w)}(roles[m[1]]=roles[m[1]]||[]).push(idx)}
    else{const t=m[3];if(/^[,.;!?]+$/.test(t)&&words.length)words[words.length-1]+=t;else words.push(t)}
  }
  /* la ponctuation est collée au mot qui précède */
  return {words,roles};
}
const clean=w=>w.replace(/[,.;!?]+$/,'');
const TEMPS=['présent','imparfait','futur','passé composé','passé simple'];
const NATS=['nom','verbe','adjectif','déterminant','pronom','adverbe','préposition'];
function steps(x){
  const {words,roles}=parse(x.p);const plain=x.p.replace(/\[\w+:([^\]]+)\]/g,'$1');const out=[];const key='pdj-'+plain.slice(0,30);
  const sel=(q,idx,h,xp,k)=>({t:'sel',q,w:words,a:idx,sol:idx.map(i=>clean(words[i])).join(' '),h,x:xp,key:key+k,texte:null});
  const v=roles.V[0];
  out.push(sel('Touche le verbe conjugué'+(v.length>1?' (tous ses mots)':'')+'.',v,'Le verbe change quand on change le temps : hier…, demain…',`Le verbe conjugué est « ${v.map(i=>clean(words[i])).join(' ')} ».`,'v'));
  out.push({t:'in',q:`Quel est l’infinitif du verbe « ${v.map(i=>clean(words[i])).join(' ')} » ?`,a:[x.inf,x.inf.replace(/^s’/,'se ')],sol:x.inf,h:'L’infinitif, c’est le nom du verbe : il finit par -er, -ir, -re ou -oir.',x:`« ${v.map(i=>clean(words[i])).join(' ')} » vient du verbe ${x.inf}.`,key:key+'i'});
  const tl=TEMPS.slice(0,4);
  out.push({t:'qcm',q:`À quel temps est conjugué « ${v.map(i=>clean(words[i])).join(' ')} » ?`,ch:tl,ok:x.t,keep:1,sol:x.t,h:'Essaie avec « aujourd’hui » (présent), « demain » (futur), « autrefois » (imparfait). Deux mots, être ou avoir + participe : passé composé.',x:`« ${v.map(i=>clean(words[i])).join(' ')} » est au ${x.t}.`,key:key+'t'});
  out.push(sel('Touche tous les mots du sujet du verbe.',roles.S[0],x.inv?'Attention, le sujet peut être placé après le verbe ! Pose la question « qui est-ce qui ? » devant le verbe.':'Pose la question « qui est-ce qui ? » ou « qu’est-ce qui ? » devant le verbe.',`Le sujet est « ${roles.S[0].map(i=>clean(words[i])).join(' ')} ».`,'s'));
  for(const r of ['COD','COI','ATT','CCL','CCT','CCM'])if(roles[r])out.push(sel(ASK[r],roles[r][0],r.startsWith('CC')?'Les compléments circonstanciels peuvent souvent être déplacés ou supprimés.':'Ce complément ne peut ni être supprimé ni déplacé.',`C’est « ${roles[r][0].map(i=>clean(words[i])).join(' ')} » : ${ROLE[r]}.`,r));
  const cc=['CCL','CCT','CCM'].filter(r=>roles[r]);
  if(cc.length){const groups=Object.entries(roles).filter(([r])=>r!=='V').map(([r,g])=>[r,g[0].map(i=>clean(words[i])).join(' ')]);
    const right=groups.filter(([r])=>r.startsWith('CC'));const good=right[0][1];const bad=groups.filter(([r])=>!r.startsWith('CC')).map(g=>g[1]);
    if(bad.length)out.push({t:'qcm',q:'Quel groupe dit où, quand ou comment, et peut changer de place dans la phrase ?',ch:[good,...bad.slice(0,3)],sol:good,h:'Essaie de le mettre au début ou à la fin de la phrase : a-t-elle toujours du sens ?',x:`« ${good} » est un complément circonstanciel : on peut le déplacer ou le supprimer.`,key:key+'dep'});}
  for(const [w,n] of Object.entries(x.nat||{})){const ch=[n,...NATS.filter(z=>z!==n&&z!=='verbe').slice(0,3)];out.push({t:'qcm',q:`Quelle est la nature du mot « ${w} » dans cette phrase ?`,ch:CE2.R.shuf(ch),ok:n,sol:n,h:'Nom : une chose, une personne. Déterminant : petit mot devant le nom. Adjectif : dit comment est le nom. Pronom : remplace un nom. Adverbe : précise le verbe, ne change jamais. Préposition : petit mot invariable devant un groupe (dans, sous, pendant, avec…).',x:`« ${w} » est ${n==='préposition'?'une':'un'} ${n}.`,key:key+'n'+w});}
  out.push({t:'in',q:x.tr[0],a:x.tr[1].split('|').flatMap(v=>[v,v.replace(',','')]),sol:x.tr[1].split('|')[0],h:'Recopie la phrase en changeant seulement ce qui est demandé, et vérifie les accords.',x:'Phrase attendue : '+x.tr[1].split('|')[0],key:key+'tr',long:1});
  return {plain,steps:out};
}
CE2.PDJ={list:P,steps,parse,ROLE};
CE2.theme({id:'FR-PDJ',mat:'FR',dom:'Grammaire',titre:'La phrase du jour',comps:['FR.GRAM.PHRASE','FR.GRAM.SUJET_VERBE','FR.GRAM.INFINITIF','FR.GRAM.CLASSES','FR.GRAM.FORMES','CM1.FR.COD_COI','CM1.FR.CIRC'],noSeries:1,
 cours:`<p>Chaque jour, une phrase à <b>analyser</b> comme en classe.</p>
<h4>1. Le verbe</h4><p>C’est le mot qui change quand on dit « hier… » ou « demain… ». On donne son <b>infinitif</b> (son nom : manger, finir, prendre…) et son <b>temps</b>.</p>
<h4>2. Le sujet</h4><p>On pose la question <b>« Qui est-ce qui ? »</b> devant le verbe. On peut l’encadrer par <b>« c’est … qui »</b> : <i>C’est le chat qui boit.</i></p>
<h4>3. Les compléments du verbe</h4><p><b>COD</b> : il répond à « qui ? » ou « quoi ? » après le verbe, sans petit mot devant. <i>Le chat boit <u>son lait</u>.</i><br><b>COI</b> (CM1) : il commence par <b>à</b> ou <b>de</b>. <i>Il parle <u>à la directrice</u>.</i><br>On ne peut <b>ni les supprimer ni les déplacer</b>.</p>
<h4>4. Les compléments circonstanciels (CC)</h4><div class="cols"><div><b>Où ?</b> CC de lieu<br><i>dans le jardin</i></div><div><b>Quand ?</b> CC de temps<br><i>le samedi, hier</i></div><div><b>Comment ?</b> CC de manière<br><i>calmement, en silence</i></div></div><p>On peut les <b>déplacer</b> ou les <b>supprimer</b> : <i>Le samedi, Léa range sa chambre.</i></p>
<div class="tip">Pour le sujet, les compléments et les groupes : touche <b>tous les mots</b> du groupe, puis valide.</div>`});
})();
