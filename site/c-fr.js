/* Contenus de français : fiches de cours et générateurs d'exercices (4 niveaux). */
(()=>{
const {R,theme}=CE2;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const VOY=/^[aeiouyéèêâîôûh]/i;

/* ---------- conjugaison ---------- */
const PERS=['je','tu','il','nous','vous','ils'];
const V={
 etre:{inf:'être',pres:['suis','es','est','sommes','êtes','sont'],fut:'ser',imp:'ét',pc:['avoir','été'],c:['à l’école','en vacances','dans le jardin']},
 avoir:{inf:'avoir',pres:['ai','as','a','avons','avez','ont'],fut:'aur',imp:'av',pc:['avoir','eu'],c:['un vélo','faim','une bonne idée']},
 aller:{inf:'aller',pres:['vais','vas','va','allons','allez','vont'],fut:'ir',imp:'all',pc:['etre','allé'],c:['à la piscine','au parc','chez Mamie']},
 faire:{inf:'faire',pres:['fais','fais','fait','faisons','faites','font'],fut:'fer',imp:'fais',pc:['avoir','fait'],c:['un gâteau','du vélo','un dessin']},
 dire:{inf:'dire',pres:['dis','dis','dit','disons','dites','disent'],fut:'dir',imp:'dis',pc:['avoir','dit'],c:['bonjour','la vérité','merci']},
 venir:{inf:'venir',pres:['viens','viens','vient','venons','venez','viennent'],fut:'viendr',imp:'ven',pc:['etre','venu'],c:['à la fête','en bus','à la maison']},
 pouvoir:{inf:'pouvoir',pres:['peux','peux','peut','pouvons','pouvez','peuvent'],fut:'pourr',imp:'pouv',pc:['avoir','pu'],c:['jouer dehors','nager','courir vite']},
 voir:{inf:'voir',pres:['vois','vois','voit','voyons','voyez','voient'],fut:'verr',imp:'voy',pc:['avoir','vu'],c:['un arc-en-ciel','la mer','un film']},
 vouloir:{inf:'vouloir',pres:['veux','veux','veut','voulons','voulez','veulent'],fut:'voudr',imp:'voul',pc:['avoir','voulu'],c:['un gâteau','jouer','partir']},
 prendre:{inf:'prendre',pres:['prends','prends','prend','prenons','prenez','prennent'],fut:'prendr',imp:'pren',pc:['avoir','pris'],c:['le bus','un goûter','le train']},
};
const G1=[['chanter','une chanson'],['jouer','au ballon'],['parler','fort'],['marcher','vite'],['danser','sur la musique'],['regarder','les étoiles'],['aimer','les crêpes'],['écouter','une histoire'],['dessiner','un chat'],['sauter','à la corde'],['trouver','un trésor'],['porter','un sac'],['gagner','le match'],['préparer','le repas'],['laver','la voiture'],['travailler','bien']];
for(const [inf,c] of G1){const r=inf.slice(0,-2);V[inf]={inf,g1:1,pres:['e','es','e','ons','ez','ent'].map(t=>r+t),fut:inf,imp:r,pc:['avoir',r+'é'],c:[c]}}
const FUT=['ai','as','a','ons','ez','ont'],IMP=['ais','ais','ait','ions','iez','aient'];
const AUX={avoir:V.avoir.pres,etre:V.etre.pres};
const TN={pres:'présent',fut:'futur',imp:'imparfait',pc:'passé composé'};
const TAU={pres:'au présent',fut:'au futur',imp:'à l’imparfait',pc:'au passé composé'};
const MARK={pres:['Aujourd’hui,','En ce moment,','Ce soir,'],fut:['Demain,','L’été prochain,','Plus tard,'],imp:['Autrefois,','Avant,','Chaque été, autrefois,'],pc:['Hier,','Ce matin,','La semaine dernière,']};
const SUBP=[{t:'je',p:0},{t:'tu',p:1},{t:'il',p:2,g:'m'},{t:'elle',p:2,g:'f'},{t:'nous',p:3},{t:'vous',p:4},{t:'ils',p:5,g:'m'},{t:'elles',p:5,g:'f'}];
const SUBN=[{t:'Léa',p:2,g:'f'},{t:'Tom',p:2,g:'m'},{t:'mon frère',p:2,g:'m'},{t:'ma sœur',p:2,g:'f'},{t:'les enfants',p:5,g:'m'},{t:'les filles',p:5,g:'f'},{t:'mes cousins',p:5,g:'m'},{t:'Tom et moi',p:3,g:'m'},{t:'Léa et toi',p:4}];
/* toutes les formes acceptées ; la première est la forme affichée */
function forms(v,t,s){
  const p=s.p,x=V[v];
  if(t==='pres')return [x.pres[p]];
  if(t==='fut')return [x.fut+FUT[p]];
  if(t==='imp')return [x.imp+IMP[p]];
  const [aux,pp]=x.pc;const a=AUX[aux][p];
  if(aux==='avoir')return [a+' '+pp];
  const pl=p>=3,ends=[];
  if(s.g==='m')ends.push(pl?'s':'');else if(s.g==='f')ends.push(pl?'es':'e');else ends.push(...(pl?['s','es']:['','e']));
  if(p===4&&s.t==='vous')ends.push('','e');
  return [...new Set(ends)].map(e=>a+' '+pp+e);
}
const subj=(s,f)=>s.t==='je'&&VOY.test(f)?'j’':s.t+' ';
function sentence(v,t,s,blank){const f=forms(v,t,s)[0];const m=R.pick(MARK[t]);const c=R.pick(V[v].c);return `${m} ${subj(s,f)}${blank?'___':f} ${c}.`.replace('’ ','’')}
const ERR={
 pres:{faire:['faisez','faisent'],dire:['disez','dident'],prendre:['prendent','prendons'],aller:['allent','vas'],venir:['venent','viens'],pouvoir:['pouvent','peus'],voir:['voyent','voie'],vouloir:['voulent','veus'],etre:['sont','est'],avoir:['avont','a']},
 fut:{aller:['allerai','allera'],faire:['faisera','fairai'],venir:['venirai','viendera'],voir:['voirai','voira'],pouvoir:['pouverai','pouvrai'],vouloir:['voulerai','voulrai'],prendre:['prenderai','prendera'],dire:['direrai','disera'],etre:['êterai','sera'],avoir:['avoirai','avera']},
 imp:{etre:['êtais','étais'],faire:['faisait','fesais'],voir:['voyais','voiais'],prendre:['prendais','prenait'],aller:['allait','vais'],venir:['venait','viendrais'],pouvoir:['pouvait','peuvais'],dire:['disait','dirais'],vouloir:['voulait','veuillais'],avoir:['avait','avé']},
};
function wrongs(v,t,s){
  const good=forms(v,t,s);const out=new Set();
  for(let q=0;q<6;q++){if(q!==s.p){const f=forms(v,t,{p:q,g:s.g})[0];if(!good.includes(f))out.add(f)}}
  for(const o of ['pres','fut','imp','pc'])if(o!==t){const f=forms(v,o,s)[0];if(!good.includes(f))out.add(f)}
  const e=(ERR[t]||{})[v];if(e)for(const w of e)if(!good.includes(w))out.add(w);
  if(t==='pc'){const [aux,pp]=V[v].pc;const other=aux==='avoir'?'etre':'avoir';out.add(AUX[other][s.p]+' '+pp)}
  const arr=[...out];const special=e?e.filter(w=>!good.includes(w)):[];
  return [...new Set([...R.shuf(special).slice(0,1),...R.shuf(arr)])].slice(0,3);
}
function errOnly(v,t,s){const good=forms(v,t,s);const e=((ERR[t]||{})[v]||[]).filter(w=>!good.includes(w));const pp=[];for(let q=0;q<6;q++)if(q!==s.p){const f=forms(v,t,{p:q,g:s.g})[0];if(!good.includes(f))pp.push(f)}
  if(t==='pc'){const [aux,ppp]=V[v].pc;e.push(AUX[aux==='avoir'?'etre':'avoir'][s.p]+' '+ppp)}return R.pick(e.length&&R.chance(.6)?e:pp.length?pp:e)}
const HINT={pres:'Regarde le sujet : avec nous la terminaison est souvent -ons, avec vous -ez (sauf vous êtes, vous faites, vous dites).',
 fut:'Au futur, il y a toujours un r avant la terminaison : -rai, -ras, -ra, -rons, -rez, -ront.',
 imp:'À l’imparfait, les terminaisons sont -ais, -ais, -ait, -ions, -iez, -aient.',
 pc:'Passé composé = auxiliaire être ou avoir au présent + participe passé. Avec être, le participe s’accorde avec le sujet.'};
function conjGen(t,easy,all){
  return (lvl)=>{
    const pool=lvl===1?easy:all;
    const v=R.pick(pool);
    if(lvl<=2){
      const s=lvl===1?R.pick(SUBP):R.pick(R.chance(.6)?SUBN:SUBP);
      const fs=forms(v,t,s);
      return {t:'in',q:`${sentence(v,t,s,true).replace(/___/,'___')}  (${V[v].inf}, ${TN[t]})`,a:fs,sol:fs[0],h:HINT[t],x:`${cap(TN[t])} de ${V[v].inf} avec « ${s.t} » : ${subj(s,fs[0])}${fs[0]}.`.replace('’ ','’'),key:`${t}-${v}-${s.p}`};
    }
    if(lvl===3){
      const s=R.pick([...SUBP,...SUBN]);const fs=forms(v,t,s);
      if(R.chance(.5)){
        return {t:'qcm',q:`Choisis la bonne forme ${TAU[t]} : ${s.t==='je'?'je / j’':s.t} … (${V[v].inf})`,ch:[fs[0],...wrongs(v,t,s)],sol:fs[0],h:HINT[t],x:`${cap(TN[t])} de ${V[v].inf} : ${subj(s,fs[0])}${fs[0]}.`.replace('’ ','’'),key:`${t}-${v}-${s.p}`};
      }
      const src=t==='pres'?'fut':'pres';const f0=forms(v,src,s)[0];
      const m0=MARK[src][0],m1=MARK[t][0];const c=R.pick(V[v].c);
      return {t:'in',q:`Transforme : « ${m0} ${subj(s,f0)}${f0} ${c}. »\n${m1} ${subj(s,fs[0])}___ ${c}.`.replace(/’ /g,'’'),a:fs,sol:fs[0],h:HINT[t],x:`${cap(TN[t])} de ${V[v].inf} : ${subj(s,fs[0])}${fs[0]}.`.replace('’ ','’'),key:`${t}-${v}-${s.p}`};
    }
    /* niveau 4 : trouver l'erreur ou transformer depuis un autre temps avec un sujet groupe nominal */
    if(R.chance(.5)){
      const vs=all.length>=4?R.sample(all,4):[0,1,2,3].map(i=>all[i%all.length]);
      const vb=R.pick(vs);const sb=R.pick([...SUBP,...SUBN]);const w=errOnly(vb,t,sb);
      const sol=`${R.pick(MARK[t])} ${subj(sb,w)}${w} ${R.pick(V[vb].c)}.`.replace('’ ','’');
      const goods=new Set();let guard=0;
      while(goods.size<3&&guard++<60){const vv=R.pick(vs);const l=sentence(vv,t,R.pick([...SUBP,...SUBN]),false);if(l!==sol)goods.add(l)}
      return {t:'qcm',q:`Une seule phrase contient une erreur de conjugaison ${TAU[t]}. Laquelle ?`,ch:[sol,...goods],sol,h:HINT[t],x:`L’erreur est dans : « ${sol} » Il fallait écrire : ${subj(sb,forms(vb,t,sb)[0])}${forms(vb,t,sb)[0]}.`,key:`${t}-err`};
    }
    const s=R.pick(SUBN);const fs=forms(v,t,s);const others=['pres','fut','imp','pc'].filter(o=>o!==t);const src=R.pick(others);const f0=forms(v,src,s)[0];const c=R.pick(V[v].c);
    return {t:'in',q:`Récris le verbe ${TAU[t]} :\n« ${MARK[src][0]} ${s.t} ${f0} ${c}. »\n${MARK[t][0]} ${s.t} ___ ${c}.`,a:fs,sol:fs[0],h:HINT[t]+' Trouve d’abord l’infinitif du verbe.',x:`Le verbe est ${V[v].inf}. ${cap(TN[t])} : ${s.t} ${fs[0]}.`,key:`${t}-${v}-${s.p}`};
  };
}
CE2.CONJ={V,forms,subj,SUBP,SUBN,MARK,TAU,TN};
const IRR=['aller','faire','dire','venir','pouvoir','voir','vouloir','prendre'];
const g1=G1.map(x=>x[0]);
const tbl=(v,t)=>`<table class="conj">${[0,1,2,3,4,5].map(p=>{const s=SUBP.find(x=>x.p===p);const F=forms(v,t,s),f=F.length>1?F.slice(0,2).join(' / '):F[0];return `<tr><td>${subj(s,f).trim()}${p===2?'/elle':p===5?'/elles':''}</td><td><b>${f}</b></td></tr>`}).join('')}</table>`;

theme({id:'FR-PRES-EA',mat:'FR',dom:'Conjugaison',titre:'Présent : être et avoir',comps:['FR.CONJ.PRES_ETRE','FR.CONJ.PRES_AVOIR'],
 cours:`<p>Le <b>présent</b> sert à dire ce qui se passe <b>maintenant</b> ou ce qui est toujours vrai.</p>
 <p><b>Être</b> et <b>avoir</b> sont les deux verbes les plus utilisés. Il faut les connaître par cœur.</p>
 <div class="cols"><div><h4>Être</h4>${tbl('etre','pres')}</div><div><h4>Avoir</h4>${tbl('avoir','pres')}</div></div>
 <p class="tip"><b>Attention :</b> « il <b>a</b> » (verbe avoir) s’écrit sans accent. « Ils <b>sont</b> » (être) et « ils <b>ont</b> » (avoir) ne se ressemblent pas : écoute bien le son [s].</p>
 <p><b>Exemple :</b> Nous <b>sommes</b> en CE2 et nous <b>avons</b> une nouvelle maîtresse.</p>`,
 gen:conjGen('pres',['etre','avoir'],['etre','avoir'])});
theme({id:'FR-PRES-ER',mat:'FR',dom:'Conjugaison',titre:'Présent : verbes en -er',comps:['FR.CONJ.PRES_G1'],
 cours:`<p>Les verbes dont l’infinitif finit par <b>-er</b> (chanter, jouer, parler…) sont les verbes du <b>1<sup>er</sup> groupe</b>. Ils se conjuguent tous pareil (sauf <b>aller</b>, qui est à part).</p>
 <p><b>La règle :</b> on enlève <b>-er</b> pour garder le <b>radical</b> (chant-), puis on ajoute les terminaisons :</p>
 <p class="big">-e, -es, -e, -ons, -ez, -ent</p>${tbl('chanter','pres')}
 <p class="tip"><b>Attention :</b> « ils chant<b>ent</b> » : le -ent ne se prononce pas, mais il faut l’écrire !</p>
 <p><b>Exemple :</b> Les enfants jou<b>ent</b> dans la cour. Tu regard<b>es</b> les nuages.</p>`,
 gen:conjGen('pres',g1.slice(0,8),g1)});
theme({id:'FR-PRES-IRR',mat:'FR',dom:'Conjugaison',titre:'Présent : aller, faire, dire, venir, pouvoir, voir, vouloir, prendre',comps:['FR.CONJ.PRES_ALLER','FR.CONJ.PRES_FAIRE','FR.CONJ.PRES_DIRE','FR.CONJ.PRES_VENIR','FR.CONJ.PRES_POUVOIR','FR.CONJ.PRES_VOIR','FR.CONJ.PRES_VOULOIR','FR.CONJ.PRES_PRENDRE'],
 cours:`<p>Ces verbes sont <b>irréguliers</b> : ils ne suivent pas la règle des verbes en -er. Il faut les apprendre.</p>
 <div class="cols"><div><h4>Aller</h4>${tbl('aller','pres')}</div><div><h4>Faire</h4>${tbl('faire','pres')}</div><div><h4>Dire</h4>${tbl('dire','pres')}</div><div><h4>Venir</h4>${tbl('venir','pres')}</div></div>
 <div class="cols"><div><h4>Pouvoir</h4>${tbl('pouvoir','pres')}</div><div><h4>Vouloir</h4>${tbl('vouloir','pres')}</div><div><h4>Voir</h4>${tbl('voir','pres')}</div><div><h4>Prendre</h4>${tbl('prendre','pres')}</div></div>
 <p class="tip"><b>Les pièges :</b> vous <b>faites</b>, vous <b>dites</b> (jamais « faisez », « disez »). Je peu<b>x</b>, je veu<b>x</b> : avec un <b>x</b>. Ils <b>prennent</b> : deux <b>n</b>.</p>`,
 gen:conjGen('pres',['aller','faire','venir','prendre'],IRR)});
theme({id:'FR-FUT',mat:'FR',dom:'Conjugaison',titre:'Le futur simple',comps:['FR.CONJ.FUT_ETRE','FR.CONJ.FUT_AVOIR','FR.CONJ.FUT_ALLER','FR.CONJ.FUT_FAIRE','FR.CONJ.FUT_DIRE','FR.CONJ.FUT_VENIR','FR.CONJ.FUT_POUVOIR','FR.CONJ.FUT_VOIR','FR.CONJ.FUT_VOULOIR','FR.CONJ.FUT_PRENDRE','FR.CONJ.FUT_G1'],
 cours:`<p>Le <b>futur</b> sert à dire ce qui va se passer <b>plus tard</b> : demain, l’an prochain…</p>
 <p><b>La règle :</b> pour les verbes en -er, on garde <b>tout l’infinitif</b> et on ajoute :</p><p class="big">-ai, -as, -a, -ons, -ez, -ont</p>${tbl('chanter','fut')}
 <p><b>Les verbes irréguliers</b> changent de radical, mais gardent les mêmes terminaisons :</p>
 <p>être → je <b>ser</b>ai · avoir → j’<b>aur</b>ai · aller → j’<b>ir</b>ai · faire → je <b>fer</b>ai · dire → je <b>dir</b>ai · venir → je <b>viendr</b>ai · pouvoir → je <b>pourr</b>ai · voir → je <b>verr</b>ai · vouloir → je <b>voudr</b>ai · prendre → je <b>prendr</b>ai</p>
 <p class="tip"><b>L’astuce :</b> au futur, on entend toujours le son <b>[r]</b> juste avant la terminaison : je chante<b>r</b>ai, nous i<b>r</b>ons.</p>`,
 gen:conjGen('fut',['etre','avoir','chanter','jouer','aller','faire'],[...IRR,'etre','avoir',...g1])});
theme({id:'FR-IMP',mat:'FR',dom:'Conjugaison',titre:'L’imparfait',comps:['FR.CONJ.IMP_ETRE','FR.CONJ.IMP_AVOIR','FR.CONJ.IMP_ALLER','FR.CONJ.IMP_FAIRE','FR.CONJ.IMP_DIRE','FR.CONJ.IMP_VENIR','FR.CONJ.IMP_POUVOIR','FR.CONJ.IMP_VOIR','FR.CONJ.IMP_VOULOIR','FR.CONJ.IMP_PRENDRE','FR.CONJ.IMP_G1'],
 cours:`<p>L’<b>imparfait</b> est un temps du <b>passé</b>. Il sert à décrire comment c’était, ou ce qu’on faisait souvent : « Autrefois, les enfants <b>allaient</b> à l’école à pied. »</p>
 <p><b>La règle :</b> on prend le radical de « nous » au présent (nous <b>chant</b>ons, nous <b>fais</b>ons) et on ajoute :</p><p class="big">-ais, -ais, -ait, -ions, -iez, -aient</p>
 <div class="cols"><div><h4>Chanter</h4>${tbl('chanter','imp')}</div><div><h4>Être (radical ét-)</h4>${tbl('etre','imp')}</div></div>
 <p>Exemples : nous <b>pren</b>ons → je <b>pren</b>ais · nous <b>voy</b>ons → je <b>voy</b>ais · nous <b>dis</b>ons → je <b>dis</b>ais</p>
 <p class="tip"><b>Attention :</b> je, tu, il : on entend pareil [è], mais on écrit -ais, -ais, -ait. Ils chant<b>aient</b> : -aient.</p>`,
 gen:conjGen('imp',['etre','avoir','chanter','jouer','aller'],[...IRR,'etre','avoir',...g1])});
theme({id:'FR-PC',mat:'FR',dom:'Conjugaison',titre:'Le passé composé',comps:['FR.CONJ.PC_ETRE','FR.CONJ.PC_AVOIR','FR.CONJ.PC_ALLER','FR.CONJ.PC_FAIRE','FR.CONJ.PC_DIRE','FR.CONJ.PC_VENIR','FR.CONJ.PC_POUVOIR','FR.CONJ.PC_VOIR','FR.CONJ.PC_VOULOIR','FR.CONJ.PC_PRENDRE','FR.CONJ.PC_G1'],
 cours:`<p>Le <b>passé composé</b> raconte une action <b>terminée</b> dans le passé : « Hier, j’<b>ai mangé</b> une glace. »</p>
 <p><b>Il est composé de deux mots :</b> l’<b>auxiliaire</b> avoir ou être <b>au présent</b> + le <b>participe passé</b> du verbe.</p>
 <p>Participes passés à connaître : chanter → chant<b>é</b> · être → <b>été</b> · avoir → <b>eu</b> · faire → <b>fait</b> · dire → <b>dit</b> · pouvoir → <b>pu</b> · voir → <b>vu</b> · vouloir → <b>voulu</b> · prendre → <b>pris</b> · aller → <b>allé</b> · venir → <b>venu</b></p>
 <div class="cols"><div><h4>Avec avoir : prendre</h4>${tbl('prendre','pc')}</div><div><h4>Avec être : aller</h4>${tbl('aller','pc')}</div></div>
 <p class="tip"><b>Avec être, le participe s’accorde avec le sujet</b> : Léa est allé<b>e</b> · les garçons sont allé<b>s</b> · les filles sont allé<b>es</b>. Aller et venir se conjuguent avec <b>être</b>.</p>`,
 gen:conjGen('pc',['avoir','chanter','jouer','faire','aller'],[...IRR,'etre','avoir',...g1])});

/* ---------- homophones ---------- */
const HOM={
 aa:{lab:'a / à',h:'Remplace par « avait ». Si la phrase a encore du sens, écris « a » (verbe avoir). Sinon, écris « à ».',it:[['Léa ___ un chat.','a'],['Tom va ___ la piscine.','à'],['Il ___ froid.','a'],['Nous jouons ___ cache-cache.','à'],['Mon frère ___ perdu sa clé.','a'],['Elle habite ___ Paris.','à'],['Le chien ___ faim.','a'],['Je pense ___ toi.','à'],['Sami ___ huit ans.','a'],['Il rentre ___ pied.','à']]},
 ee:{lab:'et / est',h:'Remplace par « était ». Si ça marche, écris « est » (verbe être). Si tu peux dire « et puis », écris « et ».',it:[['Le ciel ___ bleu.','est'],['Léa ___ Tom jouent.','et'],['Il ___ tard.','est'],['J’ai un crayon ___ une gomme.','et'],['La soupe ___ chaude.','est'],['Il fait froid ___ il pleut.','et'],['Mon chat ___ gris.','est'],['Je prends du pain ___ du fromage.','et']]},
 ss:{lab:'son / sont',h:'Remplace par « étaient ». Si ça marche, écris « sont » (verbe être). Si tu peux dire « mon », écris « son ».',it:[['Les enfants ___ dans la cour.','sont'],['Tom range ___ cartable.','son'],['Ils ___ contents.','sont'],['Léa a perdu ___ bonnet.','son'],['Mes amis ___ en retard.','sont'],['Il promène ___ chien.','son']]},
 oo:{lab:'on / ont',h:'Remplace par « avaient ». Si ça marche, écris « ont » (verbe avoir). Si tu peux dire « il », écris « on ».',it:[['Les élèves ___ fini.','ont'],['___ va au cinéma ce soir.','On'],['Mes parents ___ une voiture.','ont'],['Demain, ___ jouera dehors.','on'],['Ils ___ faim.','ont'],['___ entend la pluie.','On']]},
};
const pairOf={a:'à','à':'a',et:'est',est:'et',son:'sont',sont:'son',on:'ont',ont:'on',On:'Ont'};
const HOM4=[['Il ___ mangé ___ la cantine.',['a','à']],['Léa ___ contente ___ elle chante.',['est','et']],['Ils ___ partis avec ___ chien.',['sont','son']],['___ dit qu’ils ___ gagné.',['On','ont']],['Mon frère ___ un vélo ___ il roule jusqu’___ l’école.',['a','et','à']],['Les filles ___ là ___ elles ___ apporté un gâteau.',['sont','et','ont']],['Tom ___ grand ___ ___ sac ___ lourd.',['est','et','son','est']],['___ va ___ la plage ___ c’___ génial.',['On','à','et','est']]];
const fill=(s,arr)=>{let i=0;return s.replace(/___/g,()=>arr[i++])};
theme({id:'FR-HOMO',mat:'FR',dom:'Orthographe',titre:'Les homophones : a / à, et / est, son / sont, on / ont',comps:['FR.GRAM.CLASSES','FR.ECR.DICTEE'],
 cours:`<p>Des <b>homophones</b> sont des mots qui se prononcent pareil mais s’écrivent différemment. Pour choisir, on utilise une <b>astuce de remplacement</b>.</p>
 <table class="conj"><tr><td><b>a</b> (avoir)</td><td>on peut dire « avait » : Léa <b>a</b> (avait) un chat.</td></tr><tr><td><b>à</b></td><td>petit mot qui indique un lieu, un moment… : il va <b>à</b> l’école.</td></tr>
 <tr><td><b>est</b> (être)</td><td>on peut dire « était » : le ciel <b>est</b> (était) bleu.</td></tr><tr><td><b>et</b></td><td>on peut dire « et puis » : Léa <b>et</b> Tom.</td></tr>
 <tr><td><b>sont</b> (être)</td><td>on peut dire « étaient » : ils <b>sont</b> (étaient) contents.</td></tr><tr><td><b>son</b></td><td>on peut dire « mon » : <b>son</b> (mon) cartable.</td></tr>
 <tr><td><b>ont</b> (avoir)</td><td>on peut dire « avaient » : ils <b>ont</b> (avaient) faim.</td></tr><tr><td><b>on</b></td><td>on peut dire « il » : <b>on</b> (il) joue.</td></tr></table>
 <p class="tip"><b>Méthode :</b> 1. Je lis la phrase. 2. J’essaie le remplacement. 3. Si la phrase a toujours du sens, c’est le verbe.</p>`,
 gen:(lvl)=>{
  if(lvl===4){const [s,a]=R.pick(HOM4);const wrong=new Set();while(wrong.size<3){const b=[...a];const i=R.int(0,b.length-1);b[i]=pairOf[b[i]]||b[i];const sw=fill(s,b);if(sw!==fill(s,a))wrong.add(sw);if(wrong.size<3&&b.length>1){const c=[...b];const j=R.int(0,c.length-1);c[j]=pairOf[c[j]]||c[j];const s2=fill(s,c);if(s2!==fill(s,a))wrong.add(s2)}}
    return {t:'qcm',q:'Quelle phrase est bien écrite ?',ch:[fill(s,a),...[...wrong].slice(0,3)],sol:fill(s,a),h:'Fais l’astuce de remplacement pour chaque trou : avait, était, étaient, avaient.',x:`La bonne phrase : ${fill(s,a)}`,key:'hom4'}}
  const sets=lvl===1?['aa']:lvl===2?['aa','ee']:['aa','ee','ss','oo'];
  const k=R.pick(lvl===3?['ss','oo','ss','oo','ee','aa']:sets);const H=HOM[k];const [s,a]=R.pick(H.it);const w=pairOf[a];
  return {t:'qcm',q:`Complète avec ${H.lab} :\n${s}`,ch:[a,w],sol:s.replace('___',a),h:H.h,x:`${s.replace('___',a)} ${H.h.split('.')[0]}.`,key:'hom-'+k};
 }});

/* ---------- groupe nominal ---------- */
const NOM=[['chat','m','chats'],['chien','m','chiens'],['garçon','m','garçons'],['livre','m','livres'],['ballon','m','ballons'],['crayon','m','crayons'],['fille','f','filles'],['maison','f','maisons'],['table','f','tables'],['fleur','f','fleurs'],['voiture','f','voitures'],['pomme','f','pommes']];
const NOMI=[['cheval','m','chevaux'],['oiseau','m','oiseaux'],['jeu','m','jeux'],['bateau','m','bateaux'],['château','m','châteaux'],['journal','m','journaux'],['genou','m','genoux']];
const ADJ=[['petit','petite','petits','petites','av'],['grand','grande','grands','grandes','av'],['noir','noire','noirs','noires'],['vert','verte','verts','vertes'],['rond','ronde','ronds','rondes'],['bleu','bleue','bleus','bleues'],['joli','jolie','jolis','jolies','av']];
const ADJI=[['gris','grise','gris','grises'],['blanc','blanche','blancs','blanches'],['beau','belle','beaux','belles','av'],['gentil','gentille','gentils','gentilles','av'],['nouveau','nouvelle','nouveaux','nouvelles','av'],['doux','douce','doux','douces']];
const FEM=[['ami','amie'],['voisin','voisine'],['cousin','cousine'],['marchand','marchande'],['lion','lionne'],['chien','chienne']];
/* un bel oiseau, un nouvel ami */
const devant=(a,n)=>/^[aeiouéèh]/.test(n)?({beau:'bel',nouveau:'nouvel'}[a]||a):a;
function gnPlural(nom,adjs){
  if(/^(garçon|fille)$/.test(nom[0]))nom=R.pick(NOM.filter(x=>!/^(garçon|fille)$/.test(x[0])));
  const [n,g,pl]=nom;const ix=g==='m'?0:1;
  const before=adjs.filter(a=>a[4]),after=adjs.filter(a=>!a[4]);
  const sg=[g==='m'?'un':'une',...before.map(a=>g==='m'?devant(a[0],n):a[1]),n,...after.map(a=>a[ix])].join(' ');
  const pw=[...before.map(a=>a[ix+2]),pl,...after.map(a=>a[ix+2])].join(' ');
  const acc=['des '+pw];if(before.length)acc.push('de '+pw);
  return {sg,acc};
}
theme({id:'FR-GN',mat:'FR',dom:'Grammaire',titre:'Les accords dans le groupe nominal',comps:['FR.GRAM.GN'],
 cours:`<p>Le <b>groupe nominal</b> (GN) est formé d’un <b>déterminant</b>, d’un <b>nom</b> et parfois d’<b>adjectifs</b> : <i>une petite maison bleue</i>.</p>
 <p><b>La règle d’or :</b> dans le GN, tous les mots s’accordent avec le <b>nom</b>. Si le nom est au féminin, les adjectifs aussi. Si le nom est au pluriel, tous les mots prennent la marque du pluriel.</p>
 <p>un petit chat noir → <b>des</b> petit<b>s</b> chat<b>s</b> noir<b>s</b> (on peut aussi écrire : <b>de</b> petits chats noirs)<br>une grande maison bleue → <b>des</b> grande<b>s</b> maison<b>s</b> bleue<b>s</b></p>
 <p><b>Le féminin</b> se fait souvent avec un <b>-e</b> : un ami → une ami<b>e</b>, petit → petit<b>e</b>. Quelques mots changent plus : blanc → blan<b>che</b>, beau → <b>belle</b>, gentil → gentil<b>le</b>, lion → lio<b>nne</b>.</p>
 <p><b>Les pluriels spéciaux :</b> un oiseau → des oiseau<b>x</b>, un jeu → des jeu<b>x</b>, un cheval → des chev<b>aux</b>, un journal → des journ<b>aux</b>, un genou → des genou<b>x</b>. Un mot qui finit déjà par -s ou -x ne change pas : gris → gris.</p>
 <p class="tip"><b>Méthode :</b> je trouve le nom, je regarde s’il est au singulier ou au pluriel, au masculin ou au féminin, puis j’accorde chaque mot.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const g=gnPlural(R.pick(NOM),[R.pick(ADJ.filter(a=>a[4]))]);return {t:'in',q:`Écris au pluriel :\n${g.sg}`,a:g.acc,sol:g.acc[0],h:'Au pluriel, « un » ou « une » devient « des », et on ajoute -s au nom et à l’adjectif.',x:`${g.sg} → ${g.acc[0]}`,key:'gn1'}}
  if(lvl===2){const g=gnPlural(R.pick(NOM),[R.pick(ADJ.filter(a=>a[4])),R.pick(ADJ.filter(a=>!a[4]))]);return {t:'in',q:`Écris au pluriel :\n${g.sg}`,a:g.acc,sol:g.acc[0],h:'Chaque mot du groupe nominal prend la marque du pluriel : le déterminant, le nom et les deux adjectifs.',x:`${g.sg} → ${g.acc[0]}`,key:'gn2'}}
  if(lvl===3){const nm=R.pick(NOMI),g=gnPlural(nm,[R.pick([...ADJI,...ADJ].filter(a=>a[0]!=='gentil'||/^(cheval|oiseau)$/.test(nm[0])))]);return {t:'in',q:`Écris au pluriel (attention, piège !) :\n${g.sg}`,a:g.acc,sol:g.acc[0],h:'Les noms en -eau, -eu prennent un x ; les noms en -al font -aux ; gris et doux ne changent pas.',x:`${g.sg} → ${g.acc[0]}`,key:'gn3'}}
  if(R.chance(.5)){const [m,f]=R.pick(FEM);const a=R.pick(ADJI.filter(x=>x[4]));const sg=`un ${devant(a[0],m)} ${m}`;const acc=[`des ${a[3]} ${f}s`,`de ${a[3]} ${f}s`];
    return {t:'in',q:`Écris au féminin pluriel :\n${sg}`,a:acc,sol:acc[0],h:'Fais en deux étapes : d’abord le féminin (une …), puis le pluriel (des …).',x:`${sg} → une ${a[1]} ${f} → ${acc[0]}`,key:'gn4f'}}
  const n=R.pick([...NOM.filter(x=>!/^(garçon|fille)$/.test(x[0])),...NOMI]);const a=R.pick([...ADJ,...ADJI].filter(x=>!x[4]));const ix=n[1]==='m'?0:1;
  const good=`les ${n[2]} ${a[ix+2]}`;const w=[`les ${n[2]} ${a[ix]}`,`les ${n[0]} ${a[ix+2]}`,`les ${n[2]} ${a[n[1]==='m'?3:2]}`].filter(x=>x!==good);
  return {t:'qcm',q:`Quel groupe nominal est bien accordé ?`,ch:[good,...new Set(w)],sol:good,h:'Le nom est-il masculin ou féminin ? L’adjectif doit avoir le même genre et le même nombre.',x:`${good} : nom ${n[1]==='m'?'masculin':'féminin'} pluriel, l’adjectif s’accorde.`,key:'gn4'};
 }});

/* ---------- sujet et verbe ---------- */
const SV=[['Le chat dort sur le lit.','dort','Le chat',['le lit','Le chat dort'],1],['Les oiseaux chantent le matin.','chantent','Les oiseaux',['le matin','Les'],1],['Ma petite sœur dessine une maison.','dessine','Ma petite sœur',['une maison','petite'],1],['Nous mangeons à la cantine.','mangeons','Nous',['la cantine','à la cantine'],1],['Elle regarde les étoiles.','regarde','Elle',['les étoiles','étoiles'],1],['Demain, Tom ira au stade.','ira','Tom',['Demain','au stade'],2],['Chaque matin, le boulanger fait du pain.','fait','le boulanger',['Chaque matin','du pain'],2],['Le frère de Léa joue au foot.','joue','Le frère de Léa',['Léa','au foot'],3],['Les enfants de la classe préparent un spectacle.','préparent','Les enfants de la classe',['la classe','un spectacle'],3],['Dans la forêt vivent des loups.','vivent','des loups',['la forêt','Dans la forêt'],3],['Sur la branche, un écureuil grignote une noisette.','grignote','un écureuil',['la branche','une noisette'],3],['Mon voisin et son chien marchent dans la rue.','marchent','Mon voisin et son chien',['son chien','la rue'],3],['Les fleurs du jardin poussent vite.','poussent','Les fleurs du jardin',['du jardin','le jardin'],3]];
const SG={mangeons:'mange',chantent:'chante',préparent:'prépare',vivent:'vit',marchent:'marche',poussent:'pousse'}; /* « qui est-ce qui » + singulier */
const ACC=[['Les chiens du voisin ___ la nuit.','aboient','aboie','Le sujet est « les chiens » (pluriel), pas « le voisin ».'],['Le chat des voisins ___ au soleil.','dort','dorment','Le sujet est « le chat » (singulier).'],['Léa et Tom ___ aux billes.','jouent','joue','Deux sujets réunis par « et » = pluriel.'],['Les feuilles de l’arbre ___ en automne.','tombent','tombe','Le sujet est « les feuilles » (pluriel).'],['La maîtresse des enfants ___ doucement.','parle','parlent','Le sujet est « la maîtresse » (singulier).'],['Chaque soir, mes parents ___ une histoire.','lisent','lit','Le sujet est « mes parents » (pluriel).'],['Dans le pré ___ trois chevaux.','galopent','galope','Le sujet est placé après le verbe : « trois chevaux » (pluriel).']];
theme({id:'FR-SUJV',mat:'FR',dom:'Grammaire',titre:'Le sujet et le verbe',comps:['FR.GRAM.SUJET_VERBE','FR.GRAM.PHRASE'],
 cours:`<p>Dans une phrase, le <b>verbe</b> indique une action ou un état. C’est le mot qui change quand on change le temps : il <b>joue</b>, il <b>jouait</b>, il <b>jouera</b>.</p>
 <p>Le <b>sujet</b> indique <b>qui fait l’action</b>. Pour le trouver, on pose la question <b>« Qui est-ce qui … ? »</b> avant le verbe.</p>
 <p><i>Le frère de Léa joue au foot.</i> → Qui est-ce qui joue ? <b>Le frère de Léa</b>. C’est le sujet.</p>
 <p>Le sujet peut être un pronom (il, nous…), un nom (Tom) ou un groupe nominal (les enfants de la classe). Il peut aussi être placé <b>après</b> le verbe : <i>Dans la forêt vivent <b>des loups</b>.</i></p>
 <p><b>L’accord :</b> le verbe s’accorde avec son sujet. Sujet au pluriel → verbe au pluriel : les oiseaux chant<b>ent</b>.</p>
 <p class="tip"><b>Piège :</b> <i>Les chiens du voisin aboient</i> : le sujet est « les chiens », pas « le voisin ». Cherche toujours avec « Qui est-ce qui … ? ».</p>`,
 gen:(lvl)=>{
  if(lvl===4&&R.chance(.6)){const [s,g,w,x]=R.pick(ACC);return {t:'qcm',q:`Complète avec le bon verbe :\n${s}`,ch:[g,w],sol:s.replace('___',g),h:'Pose la question « Qui est-ce qui … ? » pour trouver le vrai sujet.',x,key:'acc'}}
  const pool=SV.filter(x=>lvl===1?x[4]===1:lvl===2?x[4]<=2:x[4]>=2);const [ph,v,s,d]=R.pick(pool);
  if(lvl===1||(lvl===2&&R.chance(.4))){const w=ph.split(' ');return {t:'mot',q:'Touche le verbe de la phrase.',w,a:[w.findIndex(t=>t.replace(/[.,]/g,'')===v)],sol:v,h:'Le verbe change si on dit la phrase hier ou demain.',x:`Le verbe est « ${v} ».`,key:'sv-v'}}
  return {t:'qcm',q:`Quel est le sujet du verbe « ${v} » ?\n${ph}`,ch:[s,...d],sol:s,h:`Pose la question : « Qui est-ce qui ${SG[v]||v} ? »`,x:`Qui est-ce qui ${SG[v]||v} ? ${s}. C’est le sujet.`,key:'sv-s'};
 }});

/* ---------- classes de mots ---------- */
const CL={N:'un nom commun',NP:'un nom propre',D:'un déterminant',A:'un adjectif',V:'un verbe',PR:'un pronom personnel',ADV:'un adverbe'};
const CLS=['Le/D petit/A chat/N noir/A dort/V ./P','Léa/NP mange/V une/D pomme/N rouge/A ./P','Mon/D grand/A frère/N lit/V souvent/ADV ./P','Elle/PR chante/V très/ADV bien/ADV ./P','Les/D enfants/N jouent/V dans/X la/D cour/N ./P','Paris/NP est/V une/D belle/A ville/N ./P','Nous/PR marchons/V lentement/ADV vers/X la/D grande/A forêt/N ./P','Ce/D gros/A chien/N aboie/V fort/ADV ./P','Ils/PR regardent/V un/D film/N amusant/A ./P','Tom/NP range/V vite/ADV ses/D jouets/N ./P'].map(s=>s.split(' ').map(t=>t.split('/')));
theme({id:'FR-CLASSES',mat:'FR',dom:'Grammaire',titre:'La nature des mots',comps:['FR.GRAM.CLASSES'],
 cours:`<p>Chaque mot a une <b>nature</b> (on dit aussi une classe). Voici celles à connaître en CE2 :</p>
 <table class="conj"><tr><td><b>Nom commun</b></td><td>une personne, un animal, une chose : chat, maison, idée</td></tr><tr><td><b>Nom propre</b></td><td>prend une majuscule : Léa, Paris, la Loire</td></tr>
 <tr><td><b>Déterminant</b></td><td>petit mot devant le nom : le, la, les, un, une, des, mon, ce, ses…</td></tr><tr><td><b>Adjectif</b></td><td>dit comment est le nom : petit, rouge, amusant</td></tr>
 <tr><td><b>Verbe</b></td><td>action ou état, il se conjugue : manger, être</td></tr><tr><td><b>Pronom personnel</b></td><td>remplace un nom : je, tu, il, elle, nous, vous, ils, elles</td></tr>
 <tr><td><b>Adverbe</b></td><td>mot invariable qui précise le verbe ou l’adjectif : vite, souvent, très, bien, lentement</td></tr></table>
 <p class="tip"><b>Astuces :</b> on peut mettre « le » ou « un » devant un nom commun. On peut changer le temps d’un verbe. Beaucoup d’adverbes finissent par <b>-ment</b>.</p>`,
 gen:(lvl)=>{
  const want=lvl===1?['N','V']:lvl===2?['D','A']:['PR','ADV','NP','A'];
  const cands=CLS.filter(s=>s.some(t=>want.includes(t[1])));const s=R.pick(cands);const has=want.filter(c=>s.some(t=>t[1]===c));const c=R.pick(has);
  const w=s.map(t=>t[0]);const ph=w.join(' ').replace(' .','.');
  if(lvl===4){const i=R.pick(s.map((t,i)=>i).filter(i=>['A','ADV','PR','D','NP'].includes(s[i][1])));const good=CL[s[i][1]];const others=R.shuf(Object.values(CL).filter(x=>x!==good)).slice(0,3);
    return {t:'qcm',q:`Dans « ${ph} », quelle est la nature du mot « ${w[i]} » ?`,ch:[good,...others],sol:good,h:'Utilise les astuces du cours : peut-on mettre « le » devant ? peut-on le conjuguer ? finit-il par -ment ?',x:`« ${w[i]} » est ${good}.`,key:'cl4'}}
  const okIdx=s.map((t,i)=>t[1]===c?i:-1).filter(i=>i>=0);
  return {t:'mot',q:`Touche ${CL[c]}.`,w:w.filter((x,i)=>s[i][1]!=='P').map((x,i,arr)=>i===arr.length-1?x+'.':x),a:okIdx,sol:okIdx.map(i=>w[i]).join(' ou '),h:'Relis la fiche de cours : chaque nature a son astuce.',x:`${cap(CL[c])} ici : ${okIdx.map(i=>'« '+w[i]+' »').join(', ')}.`,key:'cl-'+c};
 }});

/* ---------- types et formes de phrases ---------- */
const TYP=[['Le soleil brille.','déclarative'],['Tom mange une pomme.','déclarative'],['Mes amis arrivent demain.','déclarative'],['Est-ce que tu viens ?','interrogative'],['Où habites-tu ?','interrogative'],['Quelle heure est-il ?','interrogative'],['Range ta chambre.','impérative'],['Ferme la porte, s’il te plaît.','impérative'],['Prenez vos cahiers.','impérative']];
const EXC=[['Quelle belle journée !','exclamative'],['Comme il fait chaud !','exclamative'],['Que tu cours vite !','exclamative']];
const NEG1=[['Tom joue au foot.','Tom ne joue pas au foot.'],['Il pleut.','Il ne pleut pas.'],['Nous partons.','Nous ne partons pas.'],['Léa aime la musique.','Léa n’aime pas la musique.'],['Le chien dort.','Le chien ne dort pas.'],['Tu es en retard.','Tu n’es pas en retard.'],['J’ai froid.','Je n’ai pas froid.'],['Elles chantent.','Elles ne chantent pas.']];
const NEG2=[['Il mange toujours à la cantine.','Il ne mange jamais à la cantine.','jamais'],['Tom joue encore.','Tom ne joue plus.','plus'],['Léa regarde quelque chose.','Léa ne regarde rien.','rien'],['Nous allons souvent au parc.','Nous n’allons jamais au parc.','jamais'],['Les enfants ont encore faim.','Les enfants n’ont plus faim.','plus']];
const INT=[['Tu viens.','Est-ce que tu viens ?'],['Il pleut.','Est-ce qu’il pleut ?'],['Léa a un chat.','Est-ce que Léa a un chat ?'],['Vous aimez le chocolat.','Est-ce que vous aimez le chocolat ?']];
const TYPD={déclarative:'Elle donne une information et finit par un point.',interrogative:'Elle pose une question et finit par un point d’interrogation.',impérative:'Elle donne un ordre ou un conseil ; il n’y a pas de sujet écrit.',exclamative:'Elle exprime une émotion (surprise, joie…) et finit par un point d’exclamation.'};
theme({id:'FR-PHRASES',mat:'FR',dom:'Grammaire',titre:'Les types et formes de phrases',comps:['FR.GRAM.TYPES','FR.GRAM.FORMES','FR.GRAM.PONCT'],
 cours:`<p>Une phrase commence par une <b>majuscule</b> et se termine par un <b>point</b> (. ? !).</p>
 <table class="conj"><tr><td><b>Déclarative</b></td><td>donne une information : <i>Le soleil brille.</i></td></tr><tr><td><b>Interrogative</b></td><td>pose une question : <i>Où habites-tu ?</i></td></tr>
 <tr><td><b>Impérative</b></td><td>donne un ordre, un conseil : <i>Range ta chambre.</i></td></tr></table>
 <p><b>La forme exclamative</b> exprime une émotion et finit par un point d’exclamation : <i>Comme il fait chaud !</i></p>
 <p><b>La forme négative</b> : on encadre le verbe avec <b>ne … pas</b> (ou ne … jamais, ne … plus, ne … rien).<br><i>Tom joue.</i> → <i>Tom <b>ne</b> joue <b>pas</b>.</i> · Devant une voyelle, ne devient <b>n’</b> : <i>Léa <b>n’</b>aime <b>pas</b>…</i></p>
 <p><b>Les guillemets</b> « … » encadrent les paroles d’un personnage : <i>Léa dit : « J’ai faim. »</i></p>`,
 gen:(lvl)=>{
  if(lvl===1){const [p,t]=R.pick(TYP);return {t:'qcm',q:`Quel est le type de cette phrase ?\n${p}`,ch:['déclarative','interrogative','impérative'],ok:t,keep:1,sol:t,h:'Regarde le point à la fin et demande-toi : est-ce une information, une question ou un ordre ?',x:`Phrase ${t} : ${TYPD[t]}`,key:'typ'}}
  if(lvl===2){if(R.chance(.5)){const [p,t]=R.pick([...TYP.filter(z=>!z[0].endsWith('!')),...EXC,...EXC]);const ex=t==='exclamative';return R.chance(.4)&&!ex?{t:'qcm',q:`Quel est le type de cette phrase ?\n${p}`,ch:['déclarative','interrogative','impérative'],ok:t,keep:1,sol:t,h:'Regarde la ponctuation et le sens.',x:`Phrase ${t} : ${TYPD[t]}`,key:'typ2'}:{t:'qcm',q:`Cette phrase est-elle à la forme exclamative ?\n${p}`,ch:['oui','non'],ok:ex?'oui':'non',keep:1,sol:ex?'oui':'non',h:'Exprime-t-elle une émotion forte ? Regarde aussi le point final.',x:ex?TYPD.exclamative:`Non : c’est une phrase ${t}, sans émotion particulière.`,key:'typ2x'}}
    const [a,n]=R.pick(NEG1);const neg=R.chance(.5);return {t:'qcm',q:`Cette phrase est-elle à la forme affirmative ou négative ?\n${neg?n:a}`,ch:['affirmative','négative'],ok:neg?'négative':'affirmative',keep:1,sol:neg?'négative':'affirmative',h:'Cherche « ne … pas » autour du verbe.',x:neg?'Il y a « ne … pas » : forme négative.':'Pas de « ne … pas » : forme affirmative.',key:'forme'}}
  if(lvl===3){const [a,n]=R.pick(NEG1);return {t:'in',q:`Écris cette phrase à la forme négative :\n${a}`,a:[n],sol:n,h:'Encadre le verbe avec « ne … pas ». Devant une voyelle, ne devient n’.',x:`${a} → ${n}`,key:'neg1'}}
  if(R.chance(.5)){const [a,n,m]=R.pick(NEG2);return {t:'in',q:`Écris le contraire de cette phrase avec « ne … ${m} » :\n${a}`,a:[n],sol:n,h:`Toujours, souvent → ne … jamais ; encore → ne … plus ; quelque chose → ne … rien.`,x:`${a} → ${n}`,key:'neg2'}}
  const [a,i]=R.pick(INT);return {t:'in',q:`Transforme en phrase interrogative avec « Est-ce que » :\n${a}`,a:[i],sol:i,h:'Commence par « Est-ce que » (ou « Est-ce qu’ » devant une voyelle) et termine par un point d’interrogation.',x:`${a} → ${i}`,key:'int'};
 }});

/* ---------- infinitif, radical, terminaison ---------- */
theme({id:'FR-INF',mat:'FR',dom:'Grammaire',titre:'L’infinitif, le radical et la terminaison',comps:['FR.GRAM.INFINITIF'],
 cours:`<p>L’<b>infinitif</b> est le « nom » du verbe, celui qu’on trouve dans le dictionnaire : <i>chanter, finir, prendre, être</i>.</p>
 <p><b>Pour trouver l’infinitif</b> d’un verbe conjugué, on dit : « <b>il faut …</b> ». <i>Nous irons</i> → il faut <b>aller</b>. <i>Tu prends</i> → il faut <b>prendre</b>.</p>
 <p>Un verbe conjugué a deux parties : le <b>radical</b> (le début, qui porte le sens) et la <b>terminaison</b> (la fin, qui change selon la personne et le temps).</p>
 <p><i>nous <b>chant</b>|<span style="color:var(--red)">ons</span></i> : radical <b>chant-</b>, terminaison <b>-ons</b>.</p>
 <p class="tip"><b>Attention :</b> certains verbes changent de radical : aller → je <b>v</b>ais, nous <b>all</b>ons, j’<b>ir</b>ai.</p>`,
 gen:(lvl)=>{
  if(lvl===4){const v=R.pick(g1);const t=R.pick(['pres','imp']);const s=R.pick(SUBP);const f=forms(v,t,s)[0];const rad=v.slice(0,-2);const term=f.slice(rad.length);
    if(R.chance(.5))return {t:'in',q:`Quelle est la terminaison de « ${subj(s,f)}${f} » ?`,a:[term,'-'+term],sol:term,h:`Le radical de ${v} est « ${rad} ». La terminaison est ce qui vient après.`,x:`${subj(s,f)}${rad}|${term} : terminaison « ${term} ».`,key:'term'};
    return {t:'in',q:`Quel est le radical de « ${subj(s,f)}${f} » ?`,a:[rad,rad+'-'],sol:rad,h:`Enlève la terminaison. Le radical d’un verbe en -er, c’est l’infinitif sans -er.`,x:`${subj(s,f)}${rad}|${term} : radical « ${rad} ».`,key:'rad'}}
  const v=lvl===1?R.pick(g1):R.pick(lvl===2?IRR:[...IRR,'etre','avoir',...g1]);const t=lvl<=2?'pres':R.pick(['fut','imp','pc']);const s=R.pick(SUBP);const f=forms(v,t,s)[0];
  return {t:'in',q:`Quel est l’infinitif du verbe ?\n${subj(s,f)}${f}`.replace('’ ','’'),a:[V[v].inf],sol:V[v].inf,h:'Dis « il faut … » devant le verbe.',x:`${subj(s,f)}${f} → il faut ${V[v].inf}.`.replace('’ ','’'),key:'inf-'+v};
 }});

/* ---------- vocabulaire ---------- */
const VOC={1:[['Quel est le contraire de « grand » ?',['petit','haut','gros']],['Quel est le contraire de « ouvrir » ?',['fermer','pousser','partir']],['Quel est le contraire de « monter » ?',['descendre','grimper','sauter']],['Quel est le contraire de « rapide » ?',['lent','vite','fort']],['Quel est le contraire de « triste » ?',['joyeux','fatigué','méchant']],['Quel mot veut dire presque la même chose que « joli » ?',['beau','laid','grand']],['Quel mot veut dire presque la même chose que « crier » ?',['hurler','chuchoter','chanter']],['Quel mot veut dire presque la même chose que « regarder » ?',['observer','écouter','oublier']],['Quel mot veut dire presque la même chose que « commencer » ?',['débuter','terminer','arrêter']]],
 2:[['Quel mot n’est pas de la famille de « chant » ?',['champ','chanter','chanteur','chanson']],['Quel mot n’est pas de la famille de « terre » ?',['tirer','terrain','enterrer','terrasse']],['Quel mot n’est pas de la famille de « jardin » ?',['jargon','jardinier','jardiner','jardinage']],['Quel mot n’est pas de la famille de « lait » ?',['laid','laitier','laitage','allaiter']],['Quel mot n’est pas de la famille de « fleur » ?',['flûte','fleuriste','fleurir','fleuri']],['Pomme, cerise, banane sont des …',['fruits','légumes','fleurs']],['Chaise, table, armoire sont des …',['meubles','outils','jouets']],['Marteau, scie, tournevis sont des …',['outils','instruments de musique','meubles']],['Violon, flûte, piano sont des …',['instruments de musique','outils','jeux']]],
 3:[['Quel mot veut dire « lire à nouveau » ?',['relire','délire','lisible']],['Quel est le contraire de « possible » ?',['impossible','dépossible','repossible']],['Quel est le contraire de « faire » ?',['défaire','refaire','parfaire']],['Quel est le contraire de « content » ?',['mécontent','incontent','décontent']],['Celui qui vend des fleurs est un …',['fleuriste','fleurier','fleureur']],['Le magasin du boulanger est la …',['boulangerie','boulangeoire','boulangette']],['Une petite maison est une …',['maisonnette','maisonnerie','maisonnier']],['Celui qui s’occupe du jardin est le …',['jardinier','jardineur','jardiniste']],['Dans « dé-coller », que veut dire « dé- » ?',['le contraire','encore une fois','très']]],
 4:[['Dans « Il a un cœur de pierre », le mot « pierre » est employé au sens …',['figuré','propre']],['Dans « Tom lance une pierre dans l’eau », le mot « pierre » est employé au sens …',['propre','figuré']],['« Léa est tombée dans les pommes » veut dire :',['Léa s’est évanouie','Léa est tombée dans un panier de pommes','Léa adore les pommes']],['« Avoir la tête dans les nuages » veut dire :',['être distrait, rêver','être très grand','voler en avion']],['Dans « la souris de l’ordinateur », le mot « souris » désigne :',['l’objet qui sert à cliquer','un petit animal','un fromage']],['Quel mot est familier ?',['bagnole','voiture','automobile']],['Quel mot est soutenu ?',['se restaurer','manger','bouffer']],['« Il pleut des cordes » veut dire :',['il pleut très fort','il pleut un peu','des cordes tombent du ciel']],['Choisis le mot le plus précis : « Le lion … dans la savane. »',['rugit','fait du bruit','parle']]]};
theme({id:'FR-VOC',mat:'FR',dom:'Vocabulaire',titre:'Le vocabulaire : sens et familles de mots',comps:['FR.LEX.MORPHO','FR.LEX.RESEAU','FR.LEX.FIGURE','FR.LEX.CONTEXTE','FR.LEX.REGISTRES'],
 cours:`<p><b>Synonymes</b> : des mots de sens proche (joli / beau). <b>Contraires</b> : des mots de sens opposé (grand / petit).</p>
 <p><b>Famille de mots</b> : des mots construits à partir du même <b>radical</b> : <i>jardin, jardinier, jardiner, jardinage</i>. Attention aux faux amis : « champ » n’est pas de la famille de « chant ».</p>
 <p><b>Préfixe</b> : morceau ajouté <b>devant</b> le mot. <i>re-</i> = encore (relire), <i>dé-</i> / <i>in-</i> / <i>im-</i> / <i>mé-</i> = le contraire (défaire, impossible, mécontent).<br><b>Suffixe</b> : morceau ajouté <b>derrière</b> : fleur → fleur<b>iste</b>, maison → maison<b>nette</b>.</p>
 <p><b>Mot générique</b> : un mot qui regroupe d’autres mots : <i>fruits</i> regroupe pomme, cerise, banane.</p>
 <p><b>Sens propre et sens figuré</b> : « une pierre » (sens propre, le caillou) ; « un cœur de pierre » (sens figuré : quelqu’un de dur, sans pitié).</p>
 <p><b>Registres</b> : familier (bagnole), courant (voiture), soutenu (automobile). On parle différemment à un copain et à la directrice.</p>`,
 gen:(lvl)=>{const [q,ch]=R.pick(VOC[lvl]);return {t:'qcm',q,ch:ch.includes('propre')?['propre','figuré']:ch,ok:ch[0],keep:ch.length<=2?1:0,sol:ch[0],h:'Relis la partie du cours qui correspond : synonymes, familles, préfixes ou sens figuré.',x:`Réponse : ${ch[0]}.`,key:'voc'+lvl+'-'+q.slice(0,20)}}});

/* ---------- ordre alphabétique ---------- */
const MOTS=['arbre','balle','bateau','biscuit','bonbon','bus','cabane','cadeau','café','camion','canard','carotte','dauphin','école','fusée','girafe','hibou','igloo','jardin','kiwi','lampe','lapin','lion','loup','lune','maison','montagne','nuage','orange','pomme','poule','prince','quille','renard','robot','sapin','soleil','tigre','tortue','usine','vélo','violon','wagon','yaourt','zèbre'];
const sortFr=a=>[...a].sort((x,y)=>x.localeCompare(y,'fr'));
theme({id:'FR-DICO',mat:'FR',dom:'Vocabulaire',titre:'L’ordre alphabétique et le dictionnaire',comps:['FR.LEX.DICTIONNAIRE'],
 cours:`<p>Dans le dictionnaire, les mots sont rangés dans l’<b>ordre alphabétique</b> : a b c d e f g h i j k l m n o p q r s t u v w x y z.</p>
 <p><b>Comment ranger ?</b> On regarde la <b>1<sup>re</sup> lettre</b>. Si elle est pareille, on regarde la <b>2<sup>e</sup></b>, puis la <b>3<sup>e</sup></b>…</p>
 <p><i>camion, cabane, canard</i> → ca-<b>b</b>ane, ca-<b>m</b>ion, ca-<b>n</b>ard (b avant m avant n).</p>
 <p>Un <b>article de dictionnaire</b> donne : le mot, sa nature (nom, verbe…), son ou ses sens, et souvent un exemple.</p>
 <p class="tip"><b>Astuce :</b> le dictionnaire s’ouvre à peu près au milieu sur la lettre M. Avant M, c’est la première moitié.</p>`,
 gen:(lvl)=>{
  let set;
  if(lvl===1){const by={};for(const m of MOTS)(by[m[0]]=by[m[0]]||[]).push(m);set=R.sample(Object.keys(by),4).map(k=>R.pick(by[k]))}
  else if(lvl===2){const g=R.pick([['balle','bateau','biscuit','bonbon','bus'],['lampe','lapin','lion','loup','lune'],['pomme','poule','prince'],['sapin','soleil'],['tigre','tortue']].filter(x=>x.length>=3));set=R.sample(g,Math.min(4,g.length))}
  else if(lvl===3){set=R.sample(['cabane','cadeau','café','camion','canard','carotte'],4)}
  else{const s=sortFr(R.sample(MOTS,6));const i=R.int(0,3);const a=s[i],b=s[i+2],good=s[i+1];const others=R.shuf(MOTS.filter(m=>m.localeCompare(a,'fr')<0||m.localeCompare(b,'fr')>0)).slice(0,2);
    return {t:'qcm',q:`Dans le dictionnaire, quel mot se trouve entre « ${a} » et « ${b} » ?`,ch:[good,...others],sol:good,h:'Compare lettre par lettre avec les deux mots donnés.',x:`${a} < ${good} < ${b}`,key:'dico4'}}
  const ok=sortFr(set);
  return {t:'ord',q:'Range ces mots dans l’ordre alphabétique.',items:ok,sol:ok.join(', '),h:lvl===1?'Regarde la première lettre de chaque mot.':'La première lettre est la même : regarde la deuxième, puis la troisième.',x:`Ordre : ${ok.join(', ')}.`,key:'dico'+lvl};
 }});

/* ---------- lecture ---------- */
const TXT=[
 {t:'Le chat de Nina',x:'Nina a un petit chat roux qui s’appelle Caramel. Chaque matin, il attend devant la porte de la cuisine. Quand Nina verse les croquettes, il ronronne très fort. Un jour, Caramel n’est pas venu. Nina l’a cherché partout. Elle l’a enfin trouvé dans le panier à linge, endormi sur les pulls tout chauds.',
  q:{1:[['Comment s’appelle le chat ?',['Caramel','Nina','Roux']],['De quelle couleur est le chat ?',['roux','noir','blanc']]],2:[['Dans « il ronronne très fort », qui est « il » ?',['le chat Caramel','Nina','le panier']],['Où Nina a-t-elle trouvé Caramel ?',['dans le panier à linge','dans la cuisine','dans le jardin']]],3:[['Pourquoi Caramel dormait-il dans le panier à linge ?',['parce que les pulls étaient chauds','parce qu’il avait peur de Nina','parce qu’il était puni']],['Pourquoi Nina a-t-elle cherché Caramel ?',['parce qu’il n’était pas venu manger','parce qu’il avait mangé ses pulls','parce qu’elle voulait jouer dehors']]],4:[['Que veut dire « ronronner » ?',['faire un petit bruit doux quand on est content','miauler très fort','courir partout']],['Que ressent Nina quand elle trouve Caramel ? (le texte ne le dit pas, devine)',['du soulagement','de la colère','de l’ennui']]]}},
 {t:'La sortie au musée',x:'Jeudi, la classe de CE2 est allée au musée d’histoire. Les élèves ont vu des outils de la Préhistoire : des pointes de flèche et des haches en pierre taillée. Le guide a expliqué que les hommes chassaient pour se nourrir. À la fin de la visite, Sami a demandé s’il pouvait toucher une hache. Le guide a souri et lui a tendu une copie.',
  q:{1:[['Quel jour la classe est-elle allée au musée ?',['jeudi','lundi','samedi']],['Qu’ont vu les élèves ?',['des outils de la Préhistoire','des tableaux','des dinosaures']]],2:[['Dans « lui a tendu une copie », qui est « lui » ?',['Sami','le guide','la classe']],['Pourquoi les hommes de la Préhistoire chassaient-ils ?',['pour se nourrir','pour s’amuser','pour vendre les animaux']]],3:[['Pourquoi le guide donne-t-il une copie et pas la vraie hache ?',['pour protéger la vraie hache, très ancienne','parce que la vraie hache est perdue','parce que Sami est trop petit']],['Le guide a souri. Que pense-t-il probablement de la question de Sami ?',['qu’elle est gentille et curieuse','qu’elle est méchante','qu’elle est interdite']]],4:[['Que veut dire « pierre taillée » ?',['une pierre qu’on a frappée pour lui donner une forme','une pierre très lourde','une pierre peinte']],['Ce texte raconte surtout :',['une visite de classe','la vie d’un chasseur','une recette']]]}},
 {t:'Le hérisson',x:'Le hérisson est un petit mammifère couvert de piquants. Il vit dans les haies, les jardins et les bois. La nuit, il cherche sa nourriture : des vers de terre, des insectes et des escargots. Quand il a peur, il se roule en boule. En hiver, il hiberne : il dort pendant plusieurs mois dans un nid de feuilles.',
  q:{1:[['Que mange le hérisson ?',['des vers, des insectes et des escargots','des fruits et du pain','des petits poissons']],['De quoi est couvert le hérisson ?',['de piquants','de plumes','d’écailles']]],2:[['Que fait le hérisson quand il a peur ?',['il se roule en boule','il s’enfuit en sautant','il crie']],['Où dort-il en hiver ?',['dans un nid de feuilles','dans un arbre','sous l’eau']]],3:[['Pourquoi voit-on rarement le hérisson pendant la journée ?',['parce qu’il cherche sa nourriture la nuit','parce qu’il vit dans la mer','parce qu’il est invisible']],['Ce texte est :',['un documentaire','un conte','une recette']]],4:[['« Il hiberne » veut dire :',['il dort pendant l’hiver','il mange beaucoup en hiver','il part dans un pays chaud']],['Pourquoi se rouler en boule le protège-t-il ?',['ses piquants pointent vers l’extérieur','il devient plus rapide','il devient invisible']]]}},
 {t:'La salade de fruits',x:'Ingrédients : 2 pommes, 1 banane, 10 fraises, le jus d’une orange. 1. Lave les fruits. 2. Demande à un adulte de couper les pommes en petits morceaux. 3. Coupe la banane en rondelles. 4. Mélange tous les fruits dans un saladier. 5. Verse le jus d’orange et mets au frais.',
  q:{1:[['Combien de fraises faut-il ?',['10','2','1']],['Que faut-il faire en premier ?',['laver les fruits','couper la banane','mélanger']]],2:[['Que fait-on juste après avoir coupé la banane ?',['on mélange les fruits dans un saladier','on lave les fruits','on verse le jus']],['Qui coupe les pommes ?',['un adulte','l’enfant seul','personne']]],3:[['Ce texte est :',['une recette, qui explique comment faire','une histoire','une lettre']],['Pourquoi les étapes sont-elles numérotées ?',['pour les faire dans le bon ordre','pour compter les fruits','pour faire joli']]],4:[['Combien de sortes de fruits y a-t-il dans la salade, sans compter le jus d’orange ?',['3','4','2']],['Pourquoi met-on la salade au frais ?',['pour qu’elle soit fraîche et se conserve','pour que les fruits cuisent','pour que la banane grandisse']]]}},
 {t:'La noisette',x:'Un matin, l’écureuil Pipo trouva une grosse noisette. « Elle est à moi ! » cria la pie en se posant à côté de lui. Pipo réfléchit, puis proposa : « Celui qui la cassera en premier pourra la partager. » La pie frappa la noisette avec son bec, sans succès. Pipo, lui, prit un caillou et la cassa d’un coup. Il donna pourtant la moitié à la pie, qui resta muette de surprise.',
  q:{1:[['Qui a trouvé la noisette ?',['l’écureuil Pipo','la pie','un caillou']],['Avec quoi Pipo casse-t-il la noisette ?',['un caillou','son bec','ses dents']]],2:[['Qui dit « Elle est à moi ! » ?',['la pie','Pipo','la noisette']],['Dans « la cassa d’un coup », que désigne « la » ?',['la noisette','la pie','la moitié']]],3:[['Pourquoi la pie reste-t-elle « muette de surprise » ?',['elle ne pensait pas que Pipo partagerait','elle a mal au bec','elle n’aime pas les noisettes']],['Pourquoi Pipo propose-t-il ce concours ?',['pour éviter une dispute','pour se moquer de la pie','parce qu’il a faim']]],4:[['Quel mot décrit le mieux Pipo ?',['malin et généreux','peureux','méchant']],['Que veut dire « sans succès » ?',['sans réussir','très vite','en criant']]]}},
];
theme({id:'FR-LECT',mat:'FR',dom:'Lecture',titre:'Lire et comprendre un texte',comps:['FR.LECT.EXPLICITE','FR.LECT.ANAPHORE','FR.LECT.INFER','FR.LECT.MOT_INCONNU','FR.LECT.TYPES','FR.LECT.RETOUR'],
 cours:`<p>Pour bien comprendre un texte :</p>
 <ol><li><b>Je lis le titre</b> et je me demande de quoi va parler le texte.</li><li><b>Je lis tout le texte</b> une première fois.</li><li><b>Je lis la question</b>, puis <b>je retourne dans le texte</b> pour chercher la réponse. Je ne réponds pas de mémoire !</li></ol>
 <p><b>Les mots qui remplacent</b> : « il », « elle », « lui », « la »… remplacent un personnage ou une chose déjà nommés. Je cherche qui ou quoi ils remplacent.</p>
 <p><b>Lire entre les lignes</b> : parfois, la réponse n’est pas écrite. Je la <b>devine</b> avec des indices du texte (des bottes et un parapluie → il pleut).</p>
 <p><b>Un mot inconnu</b> : je relis la phrase autour pour deviner son sens, ou je cherche dans le dictionnaire.</p>
 <p><b>Types de textes</b> : un <b>récit</b> raconte une histoire ; un <b>documentaire</b> donne des informations vraies ; une <b>recette</b> ou une règle de jeu explique comment faire.</p>`,
 gen:(lvl)=>{const T=R.pick(TXT);const [q,ch]=R.pick(T.q[lvl]);return {t:'qcm',texte:T.x,titreTexte:T.t,q,ch,sol:ch[0],h:lvl>=3?'La réponse n’est pas écrite mot pour mot : cherche des indices dans le texte.':'Retourne dans le texte et cherche la phrase qui parle de cela.',x:`Réponse : ${ch[0]}.`,key:'lect-'+T.t+lvl+q.slice(0,12)}}});

/* ---------- dictée de mots ---------- */
const DIC={1:['avec','dans','pour','mais','sur','sous','chez','puis','ici','très'],2:['toujours','beaucoup','maintenant','aujourd’hui','pendant','depuis','ensuite','souvent','encore','jamais','longtemps','quelquefois','bientôt','dehors','parce que','peut-être','combien','comment','pourquoi','déjà'],3:['fenêtre','forêt','tête','élève','rivière','château','hôpital','île','bâton','chèvre','fête','frère'],4:['Les petites filles jouent.','Mes amis sont contents.','Le chien noir aboie.','Nous chantons toujours.','Les oiseaux bleus volent.','Tu manges beaucoup.','Ils sont partis hier.','Elle a une jolie robe.']};
/* mots qui se prononcent comme un autre : une phrase d’exemple lève le doute */
const EX={mais:'Il pleut, mais je sors.',sur:'Le livre est sur la table.',sous:'Le chat est sous le lit.',dans:'Il est dans sa chambre.',puis:'Je mange, puis je joue.','très':'Il est très grand.','fête':'C’est la fête de l’école.','île':'Le bateau arrive sur une île.',chez:'Je vais chez Mamie.',pour:'C’est pour toi.','forêt':'On marche dans la forêt.'};
theme({id:'FR-DICT',mat:'FR',dom:'Orthographe',titre:'Dictée de mots',comps:['FR.LEX.MOTS_DICTEE','FR.ECR.DICTEE','FR.LEX.ANALOGIE'],
 cours:`<p>Certains mots reviennent très souvent. Il faut savoir les écrire <b>sans réfléchir</b>.</p>
 <p><b>Mots invariables</b> (ils ne changent jamais) : toujours, beaucoup, maintenant, aujourd’hui, pendant, depuis, ensuite, souvent, encore, jamais, longtemps, bientôt, dehors, parce que, peut-être, déjà…</p>
 <p><b>Les accents</b> changent le son : <b>é</b> (été), <b>è</b> (père), <b>ê</b> (fête, forêt, tête). Le <b>î</b> de île, le <b>â</b> de château.</p>
 <p class="tip"><b>Méthode pour apprendre un mot :</b> je le regarde, je l’épelle les yeux fermés, je l’écris sans modèle, puis je vérifie.</p>
 <p><b>Dans une phrase</b>, je pense aux accords : les petite<b>s</b> fille<b>s</b> joue<b>nt</b>.</p>`,
 gen:(lvl)=>{const w=R.pick(DIC[lvl]);const ex=EX[w];return {t:'dict',say:ex?`${w}… ${ex}… ${w}`:w.replace(/\.$/,''),q:lvl===4?'Écoute la phrase et écris-la.':ex?'Écoute le mot, puis la phrase d’exemple. Écris seulement le mot.':'Écoute le mot et écris-le.',a:w==='île'?[w,'ile']:[w],sol:w,h:lvl===4?'Pense aux accords du pluriel : -s pour les noms et adjectifs, -nt pour les verbes.':'Écoute bien chaque son. Pense aux accents.',x:`On écrit : ${w}`,key:'dict-'+w}}});

/* ---------- missions (écrit et oral, validées par un adulte) ---------- */
theme({id:'FR-ECR',mat:'FR',dom:'Écriture',titre:'Écrire des textes',mission:1,comps:['FR.ECR.CURSIVE','FR.ECR.COPIE','FR.ECR.DESTINATAIRE','FR.ECR.REINVEST','FR.ECR.TEXTE','FR.ECR.RELIRE'],
 cours:`<p><b>Pour écrire un bon texte :</b></p><ol><li>Je réfléchis à ce que je veux raconter (qui ? où ? quoi ?).</li><li>J’écris des phrases complètes : une majuscule au début, un point à la fin.</li><li>J’utilise des mots précis et je varie : ensuite, puis, soudain, enfin…</li><li><b>Je me relis</b> : les majuscules, les points, les accords (pluriel, verbe avec son sujet), les mots que je connais.</li></ol>
 <p class="tip">Pour une <b>copie</b>, je lis un groupe de mots, je le garde en tête et je l’écris d’un coup, puis je vérifie.</p>`,
 missions:{1:['Copie sans erreur, en écriture attachée, ces deux phrases : « Le vent souffle sur la plage. Les mouettes crient au-dessus des vagues. »','Écris en attaché toutes les lettres majuscules de A à Z.'],2:['Écris 3 phrases pour décrire ton animal préféré : comment il est, ce qu’il mange, où il vit.','Écris une carte de 3 lignes à quelqu’un de ta famille pour lui raconter ta journée.'],3:['Écris un texte de 5 lignes pour raconter ton dernier week-end. Relis-toi : majuscules, points, accords.','Écris 4 phrases en utilisant chacune un verbe au futur pour dire ce que tu feras pendant les vacances.'],4:['Écris une histoire d’environ 10 lignes qui commence par : « Ce matin-là, la porte du grenier était ouverte… ». Relis ton texte deux fois.','Écris une lettre de 8 à 10 lignes à un personnage de livre pour lui poser des questions sur son aventure.']}});
theme({id:'FR-ORAL',mat:'FR',dom:'Oral et lecture à voix haute',titre:'Lire à voix haute et parler',mission:1,comps:['FR.LECT.FLUENCE','FR.LECT.PONCT','FR.LECT.EXPR','FR.ORAL.STRUCT','FR.ORAL.ECOUTE','FR.ORAL.AUDITOIRE'],
 cours:`<p><b>Bien lire à voix haute</b>, c’est lire assez vite, sans hésiter, en respectant les points (je fais une pause) et les virgules (je fais une petite pause), avec le ton qui va avec l’histoire.</p>
 <p>L’objectif de fin de CE2 : environ <b>90 mots lus en une minute</b>.</p><p><b>Bien parler devant les autres</b> : je regarde mon public, je parle fort et lentement, je raconte dans l’ordre (début, milieu, fin).</p>`,
 missions:{1:['Lis à voix haute une page de ton livre pendant 1 minute. L’adulte compte les mots lus.','Lis une poésie à voix haute en faisant une pause à chaque point.'],2:['Récite une poésie apprise en classe, sans regarder.','Lis un dialogue à voix haute en changeant de voix pour chaque personnage.'],3:['Raconte une histoire que tu as lue, avec un début, un milieu et une fin.','Lis un texte nouveau à voix haute pendant 1 minute : vise 80 mots ou plus.'],4:['Explique pendant 2 minutes comment on fabrique quelque chose (une recette, un bricolage), sans papier.','Lis un texte nouveau à voix haute pendant 1 minute : vise 90 mots, avec le ton.']}});
})();
