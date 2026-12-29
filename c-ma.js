/* Contenus de mathématiques : fiches de cours et générateurs (4 niveaux). */
(()=>{
const {R,theme}=CE2;
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const eur=x=>x.toFixed(2).replace('.',',')+' €';
const NOMS=['Léa','Tom','Inès','Noah','Jade','Adam','Lina','Sami','Zoé','Hugo'];

/* ---------- nombres en lettres (0 à 9 999) ---------- */
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'];
const T={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'};
function n2f(n){
  if(n<17)return U[n];
  if(n<20)return 'dix-'+U[n-10];
  if(n<100){const d=Math.floor(n/10),u=n%10;
    if(d===7)return u===1?'soixante et onze':'soixante-'+n2f(10+u);
    if(d===8)return u===0?'quatre-vingts':'quatre-vingt-'+U[u];
    if(d===9)return 'quatre-vingt-'+n2f(10+u);
    if(u===0)return T[d];if(u===1)return T[d]+' et un';return T[d]+'-'+U[u];}
  if(n<1000){const c=Math.floor(n/100),r=n%100;const h=c===1?'cent':U[c]+' cent'+(r===0?'s':'');return r?h+' '+n2f(r):h}
  const m=Math.floor(n/1000),r=n%1000;const k=m===1?'mille':n2f(m)+' mille';return r?k+' '+n2f(r):k;
}
CE2.n2f=n2f;

/* ---------- dessins SVG ---------- */
const S=CE2.svg={};
S.clock=(h,m)=>{const a=(h%12+m/60)*30,b=m*6;let t='';for(let i=0;i<60;i++){const r=i%5?88:82;const x1=100+Math.sin(i*6*Math.PI/180)*r,y1=100-Math.cos(i*6*Math.PI/180)*r,x2=100+Math.sin(i*6*Math.PI/180)*92,y2=100-Math.cos(i*6*Math.PI/180)*92;t+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${i%5?1:3}"/>`}
  for(let i=1;i<=12;i++)t+=`<text x="${100+Math.sin(i*30*Math.PI/180)*68}" y="${100-Math.cos(i*30*Math.PI/180)*68+7}" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">${i}</text>`;
  const hand=(ang,len,w,c)=>`<line x1="100" y1="100" x2="${100+Math.sin(ang*Math.PI/180)*len}" y2="${100-Math.cos(ang*Math.PI/180)*len}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 200 200" width="220" height="220" role="img" aria-label="horloge"><circle cx="100" cy="100" r="95" fill="var(--paper)" stroke="currentColor" stroke-width="4"/>${t}${hand(a,48,8,'var(--ink)')}${hand(b,78,4,'var(--red)')}<circle cx="100" cy="100" r="6" fill="var(--ink)"/></svg>`};
S.bar=(n,k,w=320)=>{const cw=w/n;let r='';for(let i=0;i<n;i++)r+=`<rect x="${i*cw+2}" y="2" width="${cw}" height="56" fill="${i<k?'var(--blue)':'var(--paper)'}" stroke="currentColor" stroke-width="2"/>`;return `<svg viewBox="0 0 ${w+4} 60" width="${w+4}" height="60" role="img" aria-label="bande partagée">${r}</svg>`};
S.pie=(n,k)=>{let r='';for(let i=0;i<n;i++){const a0=i/n*2*Math.PI,a1=(i+1)/n*2*Math.PI;const x0=80+70*Math.sin(a0),y0=80-70*Math.cos(a0),x1=80+70*Math.sin(a1),y1=80-70*Math.cos(a1);r+=`<path d="M80 80 L${x0} ${y0} A70 70 0 ${a1-a0>Math.PI?1:0} 1 ${x1} ${y1} Z" fill="${i<k?'var(--sun)':'var(--paper)'}" stroke="currentColor" stroke-width="2"/>`}return `<svg viewBox="0 0 160 160" width="170" height="170" role="img" aria-label="disque partagé">${r}</svg>`};
S.line=(start,step,k)=>{let r='';for(let i=0;i<=10;i++){const x=20+i*30;r+=`<line x1="${x}" y1="30" x2="${x}" y2="${i%5?42:48}" stroke="currentColor" stroke-width="2"/>`}r+=`<line x1="10" y1="36" x2="330" y2="36" stroke="currentColor" stroke-width="2"/><text x="20" y="68" text-anchor="middle" font-size="13" fill="currentColor">${fmt(start)}</text><text x="170" y="68" text-anchor="middle" font-size="13" fill="currentColor">${fmt(start+5*step)}</text>`;const x=20+k*30;r+=`<path d="M${x} 28 l-7 -14 h14 z" fill="var(--red)"/>`;return `<svg viewBox="0 0 340 75" width="340" height="75" role="img" aria-label="demi-droite graduée">${r}</svg>`};
S.chart=(labels,vals,unit)=>{const mx=Math.max(...vals);const top=Math.ceil(mx/5)*5,pas=top<=10?1:top/5;const W=300,H=160;const bw=W/labels.length;let r='';
  for(let v=0;v<=top;v+=pas){const y=H-v/top*H+10;r+=`<line x1="40" y1="${y}" x2="${40+W}" y2="${y}" stroke="var(--line)"/><text x="34" y="${y+4}" font-size="11" text-anchor="end" fill="currentColor">${v}</text>`}
  labels.forEach((l,i)=>{const h=vals[i]/top*H;r+=`<rect x="${40+i*bw+bw*.2}" y="${H-h+10}" width="${bw*.6}" height="${h}" fill="var(--blue)"/><text x="${40+i*bw+bw/2}" y="${H+28}" font-size="12" text-anchor="middle" fill="currentColor">${l}</text>`});
  return `<svg viewBox="0 -16 350 216" width="350" height="216" role="img" aria-label="diagramme en barres">${r}<text x="4" y="-5" font-size="11" fill="currentColor">${unit}</text></svg>`};
const poly=(pts,extra='')=>`<svg viewBox="0 0 200 160" width="200" height="160" role="img" aria-label="figure"><polygon points="${pts}" fill="var(--soft)" stroke="currentColor" stroke-width="3"/>${extra}</svg>`;
const FIG={carré:poly('50,30 150,30 150,130 50,130'),rectangle:poly('20,45 180,45 180,120 20,120'),losange:poly('100,10 160,80 100,150 40,80'),'triangle rectangle':poly('40,20 40,140 170,140','<rect x="40" y="125" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"/>'),triangle:poly('30,140 110,20 175,140')};
S.angle=(deg)=>{const r=90,x=30+r*Math.cos(deg*Math.PI/180),y=130-r*Math.sin(deg*Math.PI/180);return `<svg viewBox="-66 20 256 122" width="256" height="122" role="img" aria-label="angle"><line x1="30" y1="130" x2="180" y2="130" stroke="currentColor" stroke-width="4"/><line x1="30" y1="130" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="4"/><circle cx="30" cy="130" r="5" fill="var(--red)"/></svg>`};
const SOL={cube:'<svg viewBox="0 0 160 150" width="160" height="150"><path d="M30 55 L90 55 L90 115 L30 115 Z M30 55 L60 30 L120 30 L90 55 M120 30 L120 90 L90 115 L90 55 Z" fill="var(--soft)" stroke="currentColor" stroke-width="3"/></svg>',
 pavé:'<svg viewBox="0 0 200 150" width="200" height="150"><path d="M20 60 L130 60 L130 120 L20 120 Z M20 60 L55 30 L165 30 L130 60 M165 30 L165 90 L130 120 L130 60 Z" fill="var(--soft)" stroke="currentColor" stroke-width="3"/></svg>',
 pyramide:'<svg viewBox="0 0 160 150" width="160" height="150"><path d="M80 15 L25 120 L110 135 Z M80 15 L140 110 L110 135" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M25 120 L60 100 L140 110 M80 15 L60 100" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/></svg>',
 cylindre:'<svg viewBox="0 0 160 160" width="160" height="160"><ellipse cx="80" cy="30" rx="50" ry="15" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><path d="M30 30 L30 130 A50 15 0 0 0 130 130 L130 30" fill="var(--soft)" stroke="currentColor" stroke-width="3"/></svg>',
 cône:'<svg viewBox="0 0 160 160" width="160" height="160"><path d="M80 15 L30 130 A50 15 0 0 0 130 130 Z" fill="var(--soft)" stroke="currentColor" stroke-width="3"/></svg>',
 boule:'<svg viewBox="0 0 160 160" width="160" height="160"><circle cx="80" cy="80" r="60" fill="var(--soft)" stroke="currentColor" stroke-width="3"/><ellipse cx="80" cy="80" rx="60" ry="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/></svg>'};
const net=(cells,label,ox)=>cells.map(([x,y])=>`<rect x="${ox+x*22}" y="${20+y*22}" width="22" height="22" fill="var(--soft)" stroke="currentColor" stroke-width="2"/>`).join('')+`<text x="${ox+30}" y="14" font-size="16" font-weight="700" fill="currentColor">${label}</text>`;
const NETS_OK=[[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],[[0,0],[1,0],[2,0],[1,1],[1,2],[1,3]],[[1,0],[1,1],[0,1],[1,2],[2,2],[1,3]]];
const NETS_KO=[[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[3,0],[4,0],[2,1]],[[0,0],[1,0],[0,1],[1,1],[2,1],[3,1]],[[0,0],[1,0],[2,0],[3,0],[1,1],[2,1]]];

/* ---------- vérification ---------- */
const num=(n,o={})=>Object.assign({t:'in',n,sol:o.sol||fmt(n),num:1},o);

theme({id:'MA-NUM',mat:'MA',dom:'Nombres',titre:'Les nombres jusqu’à 10 000',comps:['MA.NUM.LIRE','MA.NUM.REPRES','MA.NUM.POSITION','MA.NUM.BASE10','MA.NUM.ORDRE','MA.NUM.COMPARER','MA.NUM.DEMI_DROITE','MA.NUM.DENOMBRER'],
 cours:`<p>En CE2, on apprend les nombres jusqu’à <b>10 000</b>. Chaque chiffre a une valeur selon sa <b>place</b> :</p>
 <table class="conj"><tr><td>milliers</td><td>centaines</td><td>dizaines</td><td>unités</td></tr><tr><td><b>4</b></td><td><b>5</b></td><td><b>7</b></td><td><b>3</b></td></tr></table>
 <p>4 573 = <b>4 000 + 500 + 70 + 3</b> = 4 milliers, 5 centaines, 7 dizaines et 3 unités.</p>
 <p class="tip"><b>Attention au piège :</b> le <b>chiffre</b> des centaines de 4 573 est <b>5</b>, mais le <b>nombre</b> de centaines est <b>45</b> (car 4 573 = 45 centaines et 73 unités).</p>
 <p><b>Échanges :</b> 10 unités = 1 dizaine · 10 dizaines = 1 centaine · 10 centaines = 1 millier.</p>
 <p><b>Comparer</b> : le nombre qui a le plus de chiffres est le plus grand. S’ils en ont autant, on compare chiffre par chiffre en partant de la gauche. On écrit <b>&lt;</b> (plus petit que) ou <b>&gt;</b> (plus grand que).</p>
 <p><b>Écrire en lettres</b> : on met un trait d’union entre dizaines et unités (vingt-trois), « cent » et « vingt » prennent un s quand ils sont multipliés et à la fin (deux cents, quatre-vingts), « mille » ne prend jamais de s.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const a=R.int(1,9),b=R.int(0,9),c=R.int(0,9),d=R.int(0,9);const n=a*1000+b*100+c*10+d;
    if(R.chance(.5))return num(n,{q:`Écris le nombre en chiffres :\n${a} 000 + ${b*100} + ${c*10} + ${d}`,h:'Place chaque chiffre dans sa colonne : milliers, centaines, dizaines, unités.',x:`${a} milliers, ${b} centaines, ${c} dizaines, ${d} unités = ${fmt(n)}.`,key:'num-dec'});
    const m=n+R.pick([-1,1])*R.int(1,900);const ok=n<m?'<':'>';return {t:'qcm',q:`Quel signe faut-il mettre ?\n${fmt(n)} … ${fmt(m)}`,ch:['<','>'],ok,keep:1,sol:`${fmt(n)} ${ok} ${fmt(m)}`,h:'Compare d’abord les milliers, puis les centaines…',x:`${fmt(n)} ${ok} ${fmt(m)}`,key:'num-cmp'}}
  if(lvl===2){const n=R.int(1001,9999);
    if(R.chance(.5))return num(n,{q:`Écris en chiffres :\n${n2f(n)}`,h:'Repère « mille », puis « cent », puis le reste.',x:`${n2f(n)} = ${fmt(n)}`,key:'num-let'});
    const pos=R.pick([['unités',0],['dizaines',1],['centaines',2],['milliers',3]]);const d=Math.floor(n/10**pos[1])%10;return num(d,{q:`Dans ${fmt(n)}, quel est le chiffre des ${pos[0]} ?`,h:'De droite à gauche : unités, dizaines, centaines, milliers.',x:`Dans ${fmt(n)}, le chiffre des ${pos[0]} est ${d}.`,key:'num-pos'})}
  if(lvl===3){const n=R.int(1001,9999);const r=R.int(0,2);
    if(r===0){const pos=R.pick([['dizaines',10],['centaines',100]]);const v=Math.floor(n/pos[1]);return num(v,{q:`Combien y a-t-il de ${pos[0]} en tout dans ${fmt(n)} ? (le nombre, pas le chiffre)`,h:`Cache les ${pos[1]===10?'unités':'dizaines et les unités'} : ce qui reste, c’est le nombre de ${pos[0]}.`,x:`${fmt(n)} = ${fmt(v)} ${pos[0]} et ${n%pos[1]} unités.`,key:'num-nb'})}
    if(r===1){const set=R.sample([...Array(40)].map(()=>R.int(1000,9999)),5);const base=set[0];set[1]=base+R.pick([10,100,1]);const ok=[...new Set(set)].sort((a,b)=>a-b);return {t:'ord',q:'Range ces nombres du plus petit au plus grand.',items:ok.map(fmt),sol:ok.map(fmt).join(' < '),h:'Compare chiffre par chiffre en partant de la gauche.',x:ok.map(fmt).join(' < '),key:'num-ord'}}
    const n2=n%100?n:n+R.int(1,99),lo=Math.floor(n2/100)*100;return num(lo+100,{q:`Complète l’encadrement à la centaine :\n${fmt(lo)} < ${fmt(n2)} < …`,h:'Quelle est la centaine juste après ?',x:`${fmt(lo)} < ${fmt(n2)} < ${fmt(lo+100)}`,key:'num-enc'})}
  if(R.chance(.5)){const step=R.pick([100,10,1000]);const start=step===1000?0:R.int(1,8)*(step*10);const k=R.pick([1,2,3,4,6,7,8,9]);const v=start+k*step;
    return num(v,{q:'Quel nombre montre la flèche ?',svg:S.line(start,step,k),h:'Calcule l’écart entre deux graduations : regarde les deux nombres écrits, ils sont séparés de 5 graduations.',x:`Chaque graduation vaut ${fmt(step)}. La flèche est à ${k} graduation${k>1?'s':''} : ${fmt(v)}.`,key:'num-line'})}
  const m=R.int(1,9),c=R.int(0,9),d=R.int(0,9),u=R.int(0,9);const n=m*1000+c*100+d*10+u;
  return num(n,{q:`Devinette : je suis un nombre. J’ai ${m} milliers, ${c*10+d} dizaines et ${u} unités. Qui suis-je ?`,h:`${c*10+d} dizaines, c’est ${(c*10+d)*10} unités.`,x:`${m*1000} + ${(c*10+d)*10} + ${u} = ${fmt(n)}`,key:'num-dev'});
 }});

theme({id:'MA-CALC',mat:'MA',dom:'Calcul mental',titre:'Calcul mental : additions et soustractions',comps:['MA.MENT.TABLE_ADD','MA.MENT.COMP_ADD','MA.MENT.COMP_SOUS','MA.MENT.FAITS','MA.MENT.FLUENCE'],
 cours:`<p>Le calcul mental, c’est calculer <b>dans sa tête</b>, vite et sans poser l’opération.</p>
 <p><b>Les compléments</b> : 7 + <b>3</b> = 10 · 64 + <b>36</b> = 100.</p>
 <p><b>Ajouter 9</b> : j’ajoute 10 puis j’enlève 1. 47 + 9 = 47 + 10 − 1 = <b>56</b>. Ajouter 29 : +30 puis −1.</p>
 <p><b>Enlever 9</b> : j’enlève 10 puis j’ajoute 1. 53 − 9 = 53 − 10 + 1 = <b>44</b>.</p>
 <p><b>Additionner deux nombres</b> : je décompose. 46 + 38 = 46 + 30 + 8 = 76 + 8 = <b>84</b>.</p>
 <p><b>Doubles et moitiés</b> : le double de 35 = 70 · la moitié de 80 = 40 · la moitié de 50 = 25.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const r=R.int(0,2);if(r===0){const a=R.int(2,9),b=R.int(2,9);return num(a+b,{q:`${a} + ${b} = ?`,h:a+b>10?'Passe par 10 : complète jusqu’à 10 puis ajoute le reste.':'Pars du plus grand nombre et avance.',x:`${a} + ${b} = ${a+b}`,key:'add-t'})}
    if(r===1){const a=R.int(11,18),b=R.int(2,9);if(a-b<1)return num(a+b,{q:`${a} + ${b} = ?`,x:`${a+b}`,key:'add-t'});return num(a-b,{q:`${a} − ${b} = ?`,h:'Cherche ce qu’il faut ajouter à '+b+' pour arriver à '+a+'.',x:`${a} − ${b} = ${a-b}`,key:'sub-t'})}
    const a=R.int(1,9)*10+R.int(1,9);return num(100-a,{q:`Combien faut-il ajouter à ${a} pour faire 100 ?`,h:'Complète d’abord jusqu’à la dizaine suivante, puis jusqu’à 100.',x:`${a} + ${100-a} = 100`,key:'cpl100'})}
  if(lvl===2){const a=R.int(21,89);const k=R.pick([9,19,29,39]);if(R.chance(.5))return num(a+k,{q:`Calcule de tête : ${a} + ${k}`,h:`Ajoute ${k+1} puis enlève 1.`,x:`${a} + ${k+1} − 1 = ${a+k}`,key:'add9'});const b=a+k+R.int(0,10);return num(b-k,{q:`Calcule de tête : ${b} − ${k}`,h:`Enlève ${k+1} puis ajoute 1.`,x:`${b} − ${k+1} + 1 = ${b-k}`,key:'sub9'})}
  if(lvl===3){const r=R.int(0,2);if(r===0){const a=R.int(25,79),b=R.int(15,49);return num(a+b,{q:`Calcule de tête : ${a} + ${b}`,h:'Ajoute d’abord les dizaines, puis les unités.',x:`${a} + ${Math.floor(b/10)*10} + ${b%10} = ${a+b}`,key:'add2'})}
    if(r===1){const a=R.int(51,99),b=R.int(12,a-10);return num(a-b,{q:`Calcule de tête : ${a} − ${b}`,h:'Enlève d’abord les dizaines, puis les unités.',x:`${a} − ${Math.floor(b/10)*10} − ${b%10} = ${a-b}`,key:'sub2'})}
    const a=R.int(11,49)*2;return R.chance(.5)?num(a*2,{q:`Quel est le double de ${a} ?`,h:'Double des dizaines + double des unités.',x:`${a} + ${a} = ${a*2}`,key:'dbl'}):num(a/2,{q:`Quelle est la moitié de ${a} ?`,h:'Partage en deux parts égales : pense aux doubles.',x:`${a/2} + ${a/2} = ${a}`,key:'half'})}
  const r=R.int(0,2);if(r===0){const a=R.int(2,9)*100+R.pick([25,50,75]),b=R.int(1,4)*100+R.pick([25,50,75]);return num(a+b,{q:`Calcule de tête : ${a} + ${b}`,h:'Ajoute les centaines, puis 25, 50 ou 75 : 50 + 50 = 100, 75 + 25 = 100.',x:`${a} + ${b} = ${a+b}`,key:'add25'})}
  if(r===1){const a=R.int(1,9)*100+R.int(1,9)*10;return num(1000-a,{q:`Combien faut-il ajouter à ${a} pour faire 1 000 ?`,h:'Complète jusqu’à la centaine suivante, puis jusqu’à 1 000.',x:`${a} + ${1000-a} = 1 000`,key:'cpl1000'})}
  const a=R.int(3,9),b=R.int(12,30),c=R.int(5,15);return num(a+b+c+b,{q:`Calcule de tête : ${b} + ${a} + ${c} + ${b}`,h:'Regroupe les nombres qui vont bien ensemble.',x:`${b} + ${b} = ${2*b}, puis + ${a} + ${c} = ${a+b+c+b}`,key:'add4'});
 }});

theme({id:'MA-TABLES',mat:'MA',dom:'Calcul mental',titre:'Les tables de multiplication et le calcul mental ×',comps:['MA.MENT.TABLE_MUL','MA.MENT.FOIS10_100','MA.MENT.FOIS4_8','MA.MENT.DIZAINES','MA.MENT.DISTRIB','MA.MENT.FAITS'],
 cours:`<p>Les <b>tables de multiplication</b> de 2 à 9 doivent être connues <b>par cœur</b>, dans les deux sens : 7 × 8 = 56, et dans 56, il y a 7 fois 8. Objectif de fin de CE2 : 12 calculs en 1 minute.</p>
 <p><b>Astuces :</b> 3 × 7 = 7 × 3 (on peut retourner). × 2 = le double. × 4 = le double du double. × 8 = le double du double du double. × 5 = la moitié de × 10. × 9 = × 10 moins une fois.</p>
 <p><b>Multiplier par 10</b> : 36 × 10 = 36<b>0</b> (chaque chiffre prend une place de plus). <b>Par 100</b> : 36 × 100 = 3 6<b>00</b>.</p>
 <p><b>Multiplier par des dizaines</b> : 4 × 30 = 4 × 3 dizaines = 12 dizaines = <b>120</b>.</p>
 <p><b>Décomposer</b> : 7 × 14 = 7 × 10 + 7 × 4 = 70 + 28 = <b>98</b>.</p>
 <p><b>À connaître aussi</b> : 25, 50, 75, 100 (les multiples de 25) ; 60 = 2 × 30 = 3 × 20 = 4 × 15 = 5 × 12 = 6 × 10.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const a=R.pick([2,3,4,5,10]),b=R.int(1,10);return num(a*b,{q:`${b} × ${a} = ?`,h:`Récite la table de ${a}.`,x:`${b} × ${a} = ${a*b}`,key:`t${Math.min(a,b)}x${Math.max(a,b)}`})}
  if(lvl===2){const a=R.int(6,9),b=R.int(2,9);return num(a*b,{q:`${a} × ${b} = ?`,h:a===9||b===9?'× 9 = × 10 moins une fois.':'Pars d’un résultat que tu connais, puis ajoute ou enlève.',x:`${a} × ${b} = ${a*b}`,key:`t${Math.min(a,b)}x${Math.max(a,b)}`})}
  if(lvl===3){const r=R.int(0,3);const a=R.int(3,9),b=R.int(3,9);
    if(r===0)return num(b,{q:`Complète : ${a} × ___ = ${a*b}`,h:`Cherche dans la table de ${a}.`,x:`${a} × ${b} = ${a*b}`,key:`f${Math.min(a,b)}x${Math.max(a,b)}`});
    if(r===1){const n=R.int(12,99),m=R.pick([10,100]);return num(n*m,{q:`${n} × ${m} = ?`,h:`Multiplier par ${m}, c’est décaler chaque chiffre ${m===10?'d’une place':'de deux places'}.`,x:`${n} × ${m} = ${fmt(n*m)}`,key:'x10'})}
    if(r===2){const d=R.int(2,9)*10;return num(a*d,{q:`${a} × ${d} = ?`,h:`${a} × ${d/10} dizaines.`,x:`${a} × ${d/10} = ${a*d/10}, donc ${a} × ${d} = ${a*d}`,key:'xdiz'})}
    return num(a,{q:`${a*b} ÷ ${b} = ?`,h:`Combien de fois ${b} dans ${a*b} ? Pense à la table de ${b}.`,x:`${b} × ${a} = ${a*b}, donc ${a*b} ÷ ${b} = ${a}`,key:'div-t'})}
  const r=R.int(0,3);
  if(r===0){const a=R.int(3,9),b=R.int(11,19);return num(a*b,{q:`Calcule de tête : ${a} × ${b}`,h:`Décompose : ${a} × 10 + ${a} × ${b-10}.`,x:`${a} × 10 + ${a} × ${b-10} = ${a*10} + ${a*(b-10)} = ${a*b}`,key:'distrib'})}
  if(r===1){const n=R.int(12,45),k=R.pick([4,8]);return num(n*k,{q:`Calcule de tête : ${n} × ${k}`,h:k===4?'Le double du double.':'Le double du double du double.',x:`${n} × 2 = ${n*2}, × 2 = ${n*4}${k===8?`, × 2 = ${n*8}`:''}`,key:'x48'})}
  if(r===2){const k=R.pick([2,3,4,5,6]);const ans=60/k;return num(ans,{q:`Complète : ${k} × ___ = 60`,h:'Pense aux façons de faire 60 : 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10.',x:`${k} × ${ans} = 60`,key:'x60'})}
  const k=R.int(2,8);return num(25*k,{q:`Combien font ${k} × 25 ?`,h:'4 × 25 = 100. Compte de 25 en 25 : 25, 50, 75, 100…',x:`${k} × 25 = ${25*k}`,key:'x25'});
 }});

const col=(a,op,b)=>{const w=Math.max(String(a).length,String(b).length)+2;return `${String(a).padStart(w)}\n${op}${String(b).padStart(w-1)}\n${'—'.repeat(w)}`};
theme({id:'MA-OPER',mat:'MA',dom:'Opérations',titre:'Additions, soustractions et multiplications posées',comps:['MA.OPER.POSE_ADD','MA.OPER.POSE_SOUS','MA.OPER.POSE_MUL','MA.OPER.LEX_ADD','MA.OPER.LEX_MUL'],
 cours:`<p><b>Poser une opération</b>, c’est aligner les chiffres en colonnes : <b>unités sous unités, dizaines sous dizaines</b>…</p>
 <p><b>Addition</b> : on commence par les unités. Si on dépasse 9, on écrit les unités et on met la <b>retenue</b> en haut de la colonne suivante.</p>
 <p><b>Soustraction</b> : on commence par les unités. Si le chiffre du haut est plus petit, on ajoute 10 en haut et 1 en bas dans la colonne suivante (la retenue).</p>
 <p><b>Multiplication</b> par un nombre à un chiffre : on multiplie chaque chiffre en commençant par les unités, avec les retenues. Par un nombre à deux chiffres (×23) : on fait × 3, puis × 20 (on écrit un 0 et on multiplie par 2), puis on additionne.</p>
 <p><b>Le vocabulaire</b> : dans 12 + 5 = 17, 12 et 5 sont les <b>termes</b>, 17 est la <b>somme</b>. 17 − 5 = 12 : 12 est la <b>différence</b>. Dans 4 × 6 = 24, 4 et 6 sont les <b>facteurs</b>, 24 est le <b>produit</b> ; 24 est un <b>multiple</b> de 4 et de 6.</p>
 <p class="tip"><b>Vérifie</b> avec un ordre de grandeur : 398 + 205, c’est environ 400 + 200 = 600.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const a=R.int(1,4)*100+R.int(0,4)*10+R.int(0,4),b=R.int(1,4)*100+R.int(0,5)*10+R.int(0,5);return num(a+b,{q:'Pose et calcule :',pre:col(a,'+',b),h:'Commence par les unités.',x:`${a} + ${b} = ${a+b}`,key:'pose-add1'})}
  if(lvl===2){if(R.chance(.5)){const a=R.int(1000,5999),b=R.int(1000,3999);return num(a+b,{q:'Pose et calcule (attention aux retenues) :',pre:col(a,'+',b),h:'Si une colonne dépasse 9, écris les unités et retiens la dizaine.',x:`${fmt(a)} + ${fmt(b)} = ${fmt(a+b)}`,key:'pose-add2'})}
    const a=R.int(300,999),b=R.int(100,a-50);return num(a-b,{q:'Pose et calcule :',pre:col(a,'−',b),h:'Si le chiffre du haut est trop petit, utilise une retenue.',x:`${a} − ${b} = ${a-b}`,key:'pose-sub'})}
  if(lvl===3){if(R.chance(.6)){const a=R.int(2000,9999),b=R.int(1000,a-200);return num(a-b,{q:'Pose et calcule :',pre:col(a,'−',b),h:'Vérifie avec une addition : résultat + '+b+' doit donner '+a+'.',x:`${fmt(a)} − ${fmt(b)} = ${fmt(a-b)}`,key:'pose-sub3'})}
    const a=R.int(12,99),b=R.int(3,9);return num(a*b,{q:'Pose et calcule :',pre:col(a,'×',b),h:'Multiplie d’abord les unités, puis les dizaines, avec les retenues.',x:`${a} × ${b} = ${a*b}`,key:'pose-mul1'})}
  if(R.chance(.5)){const a=R.int(102,499),b=R.int(3,9);return num(a*b,{q:'Pose et calcule :',pre:col(a,'×',b),h:'Unités, puis dizaines, puis centaines. N’oublie pas les retenues.',x:`${a} × ${b} = ${fmt(a*b)}`,key:'pose-mul2'})}
  const a=R.int(12,99),b=R.int(1,3)*10+R.int(2,9);return num(a*b,{q:'Pose et calcule :',pre:col(a,'×',b),h:`Calcule ${a} × ${b%10}, puis ${a} × ${Math.floor(b/10)*10}, puis additionne.`,x:`${a} × ${b%10} = ${a*(b%10)} ; ${a} × ${Math.floor(b/10)*10} = ${a*Math.floor(b/10)*10} ; total ${fmt(a*b)}`,key:'pose-mul3'});
 }});

theme({id:'MA-DIV',mat:'MA',dom:'Opérations',titre:'Partager et grouper : la division',comps:['MA.OPER.DIVISION'],
 cours:`<p>Il y a deux façons de diviser :</p><p><b>Partager</b> : 24 bonbons pour 4 enfants. Chacun en a <b>24 ÷ 4 = 6</b>.</p><p><b>Grouper</b> : 24 œufs dans des boîtes de 6. On remplit <b>24 ÷ 6 = 4</b> boîtes.</p>
 <p>Pour calculer, on cherche dans les tables : 24 ÷ 4 = ? → « 4 fois combien font 24 ? » → <b>6</b>, car 4 × 6 = 24.</p>
 <p><b>Le reste</b> : 26 billes, 4 par sac. 4 × 6 = 24, donc <b>6 sacs pleins</b> et il reste <b>2 billes</b> (26 = 4 × 6 + 2). Le reste est toujours plus petit que le diviseur.</p>`,
 gen:(lvl)=>{const nm=R.pick(NOMS);
  if(lvl===1){const k=R.int(2,5),e=R.int(2,6);return num(e,{q:`${nm} partage ${k*e} images entre ${k} amis. Chacun en reçoit autant. Combien d’images pour chacun ?`,h:`${k} fois combien font ${k*e} ?`,x:`${k*e} ÷ ${k} = ${e}`,key:'div1'})}
  if(lvl===2){const g=R.int(3,9),n=R.int(3,9);return num(n,{q:`On range ${g*n} œufs dans des boîtes de ${g}. Combien de boîtes remplit-on ?`,h:`Combien de fois ${g} dans ${g*n} ?`,x:`${g} × ${n} = ${g*n}, donc ${n} boîtes.`,key:'div2'})}
  if(lvl===3){const g=R.int(3,8),n=R.int(3,9),r=R.int(1,g-1);const tot=g*n+r;return R.chance(.5)?num(n,{q:`${tot} billes, ${g} par sac. Combien de sacs pleins ?`,h:`Cherche le plus grand résultat de la table de ${g} qui ne dépasse pas ${tot}.`,x:`${g} × ${n} = ${g*n} et il reste ${r}. Donc ${n} sacs pleins.`,key:'div3'}):num(r,{q:`${tot} billes, ${g} par sac. Combien de billes reste-t-il quand les sacs sont pleins ?`,h:`D’abord trouve combien de sacs pleins.`,x:`${tot} = ${g} × ${n} + ${r}. Il reste ${r} bille${r>1?'s':''}.`,key:'div3r'})}
  const p=R.int(3,6),t=R.int(4,9);const tot=p*t;const cars=Math.ceil((tot)/R.pick([8,10]));const c=R.pick([8,10]);const need=Math.ceil(tot/c);
  return num(need,{q:`${tot} élèves partent en sortie. Un minibus peut emmener ${c} élèves. Combien faut-il de minibus au minimum pour emmener tout le monde ?`,h:'Attention : s’il reste des élèves, il faut un minibus de plus !',x:`${tot} = ${c} × ${Math.floor(tot/c)} + ${tot%c}. ${tot%c?'Il reste des élèves, donc un minibus de plus : ':''}${need} minibus.`,key:'div4'});
 }});

theme({id:'MA-PROB',mat:'MA',dom:'Problèmes',titre:'Résoudre des problèmes',comps:['MA.PROB.METHODE','MA.PROB.ADD1','MA.PROB.ADD2','MA.PROB.MUL1','MA.PROB.MIXTE','MA.PROB.COMPARAISON','MA.PROB.COUPLES'],
 cours:`<p><b>Méthode en 5 étapes :</b></p><ol><li><b>Je lis</b> le problème deux fois.</li><li><b>Je cherche la question</b> : qu’est-ce qu’on me demande ?</li><li><b>Je représente</b> : un schéma, un dessin, une barre.</li><li><b>Je choisis le calcul</b> et je calcule.</li><li><b>Je vérifie</b> que ma réponse a du sens, et j’écris une phrase réponse.</li></ol>
 <p><b>Les pièges :</b> « 3 <b>de plus</b> » → on ajoute 3. « 3 <b>fois plus</b> » → on multiplie par 3.</p>
 <p>Un problème peut avoir <b>plusieurs étapes</b> : on calcule d’abord un résultat intermédiaire, puis on s’en sert.</p>
 <p><b>Les associations</b> : 3 pantalons et 4 tee-shirts → 3 × 4 = <b>12</b> tenues différentes (on peut faire un tableau).</p>`,
 gen:(lvl)=>{const a=R.pick(NOMS),b=R.pick(NOMS.filter(x=>x!==a));
  if(lvl===1){const r=R.int(0,2);if(r===0){const x=R.int(12,48),y=R.int(5,35);return num(x+y,{q:`${a} a ${x} billes et en gagne ${y}. Combien de billes a ${a} maintenant ?`,h:'On en gagne : on en a plus qu’avant.',x:`${x} + ${y} = ${x+y} billes.`,key:'p-add'})}
    if(r===1){const x=R.int(30,90),y=R.int(5,x-5);return num(x-y,{q:`Dans un bus, il y a ${x} passagers. ${y} descendent. Combien en reste-t-il ?`,h:'Ils descendent : il en reste moins.',x:`${x} − ${y} = ${x-y} passagers.`,key:'p-sub'})}
    const x=R.int(20,60),y=R.int(5,30);return num(y,{q:`${a} a ${x} cartes. ${b} en a ${x+y}. Combien ${b} a-t-il de cartes de plus que ${a} ?`,h:'Cherche l’écart entre les deux nombres.',x:`${x+y} − ${x} = ${y} cartes de plus.`,key:'p-cmp'})}
  if(lvl===2){const r=R.int(0,2);if(r===0){const p=R.int(3,9),n=R.int(4,9),g=R.int(2,p*n-5);return num(p*n-g,{q:`${a} a ${p} paquets de ${n} billes et en donne ${g} à ${b}. Combien en reste-t-il à ${a} ?`,h:'Deux étapes : d’abord combien de billes en tout, puis ce qui est donné.',x:`${p} × ${n} = ${p*n}, puis ${p*n} − ${g} = ${p*n-g}.`,key:'p-mix1'})}
    if(r===1){const x=R.int(15,40),y=R.int(10,30),z=R.int(5,20);return num(x+y-z,{q:`Le matin, ${a} cueille ${x} fraises, l’après-midi ${y}. ${a} en mange ${z}. Combien en reste-t-il ?`,h:'Ajoute d’abord ce qui est cueilli, puis enlève ce qui est mangé.',x:`${x} + ${y} = ${x+y}, puis ${x+y} − ${z} = ${x+y-z}.`,key:'p-add2'})}
    const n=R.int(3,9),t=R.int(4,9);return num(n*t,{q:`Une boîte contient ${t} gâteaux. Combien de gâteaux dans ${n} boîtes ?`,h:`${n} fois ${t}.`,x:`${n} × ${t} = ${n*t} gâteaux.`,key:'p-mul'})}
  if(lvl===3){const r=R.int(0,2);if(r===0){const x=R.int(4,12),k=R.int(2,5);const plus=R.chance(.5);return num(plus?x+k:x*k,{q:`${a} a ${x} ans. ${plus?`${b} a ${k} ans de plus que ${a}`:`L’âge de ${b}, c’est ${k} fois l’âge de ${a}`}. Quel âge a ${b} ?`,h:'Attention : « de plus » → on ajoute ; « fois » → on multiplie.',x:plus?`${x} + ${k} = ${x+k} ans.`:`${x} × ${k} = ${x*k} ans.`,key:'p-fois'})}
    if(r===1){const x=R.int(6,15),k=R.int(2,4);return num(x+x*k,{q:`${a} a ${x} billes. ${b} en a ${k} fois plus. Combien de billes cela fait-il en tout ?`,h:`D’abord les billes de ${b}, puis le total.`,x:`${b} : ${x} × ${k} = ${x*k}. Ensemble : ${x} + ${x*k} = ${x+x*k}.`,key:'p-fois2'})}
    const p=R.int(2,5),t=R.int(2,5);return num(p*t,{q:`${a} a ${p} pantalons et ${t} tee-shirts. Combien de tenues différentes peut-on faire (un pantalon + un tee-shirt) ?`,h:'Fais un tableau : chaque pantalon va avec chaque tee-shirt.',x:`${p} × ${t} = ${p*t} tenues.`,key:'p-couples'})}
  const r=R.int(0,2);if(r===0){const nb=R.int(2,4),pl=R.int(8,15),st=R.int(2,6);const tot=nb*pl+st+R.int(1,15);return num(tot-nb*pl-st,{q:`Avec ${tot} €, ${a} achète ${nb} livres à ${pl} € et un stylo à ${st} €. Combien d’argent lui reste-t-il ?`,h:'Trois étapes : le prix des livres, le total des achats, puis ce qui reste.',x:`${nb} × ${pl} = ${nb*pl} ; ${nb*pl} + ${st} = ${nb*pl+st} ; ${tot} − ${nb*pl+st} = ${tot-nb*pl-st} €.`,key:'p-3e'})}
  if(r===1){const nb=R.int(2,4),pl=R.int(8,15),st=R.int(2,9),reste=R.int(1,9);const tot=nb*pl+st+reste;return num(st,{q:`${a} avait ${tot} € et achète ${nb} livres à ${pl} € et un stylo. À la fin, il reste ${reste} €. Combien coûte le stylo ?`,h:'Calcule ce qui a été dépensé en tout, puis enlève le prix des livres.',x:`Dépensé : ${tot} − ${reste} = ${tot-reste} €. Livres : ${nb*pl} €. Stylo : ${tot-reste} − ${nb*pl} = ${st} €.`,key:'p-inv'})}
  const rows=R.int(3,6),per=R.int(4,8),abs=R.int(2,6);const tot=rows*per-abs;return num(tot,{q:`Dans une salle, il y a ${rows} rangées de ${per} chaises. ${abs} chaises sont cassées et on les enlève. Combien de personnes peuvent s’asseoir ?`,h:'Combien de chaises au départ ? Ensuite enlève les chaises cassées.',x:`${rows} × ${per} = ${rows*per} ; ${rows*per} − ${abs} = ${tot}.`,key:'p-chaises'});
 }});

const frac=(n,d,o)=>Object.assign({t:'in',frac:[n,d],sol:`${n}/${d}`},o);
theme({id:'MA-FRA',mat:'MA',dom:'Fractions',titre:'Les fractions',comps:['MA.FRA.REPRES','MA.FRA.EQUIV','MA.FRA.MESURE','MA.FRA.COMPARER','MA.FRA.MEME_DEN','MA.FRA.DEN_MULTIPLE','MA.PROB.FRACTIONS'],
 cours:`<p>Une <b>fraction</b> représente une partie d’un tout partagé en <b>parts égales</b>.</p>
 <p><b>3/8</b> se lit « trois huitièmes » : le tout est partagé en <b>8</b> parts égales (le <b>dénominateur</b>, en bas) et on en prend <b>3</b> (le <b>numérateur</b>, en haut).</p>${S.bar(8,3,240)}
 <p>Noms des parts : 1/2 un demi · 1/3 un tiers · 1/4 un quart · 1/5 un cinquième · 1/8 un huitième · 1/10 un dixième.</p>
 <p><b>Fractions égales</b> : 1/2 = 2/4 = 4/8 (c’est la même quantité, partagée plus finement).</p>
 <p><b>Comparer</b> : avec le même dénominateur, la plus grande est celle qui a le plus grand numérateur (3/8 &gt; 2/8). 1/2 = 4/8, donc 5/8 &gt; 1/2.</p>
 <p><b>Additionner</b> avec le même dénominateur : on additionne les numérateurs. 2/8 + 3/8 = <b>5/8</b>. Si un dénominateur est multiple de l’autre, on transforme d’abord : 1/2 + 1/4 = 2/4 + 1/4 = <b>3/4</b>.</p>
 <p class="tip">Une fraction comme 8/8 est égale à 1 : on a pris toutes les parts.</p>`,
 gen:(lvl)=>{
  if(lvl<=2){const d=lvl===1?R.pick([2,3,4]):R.int(5,12);const n=R.int(1,d-1);const pie=R.chance(.4);return frac(n,d,{q:'Quelle fraction de la figure est coloriée ?',svg:pie?S.pie(d,n):S.bar(d,n),h:'Compte toutes les parts (en bas de la fraction), puis les parts coloriées (en haut).',x:`${d} parts égales, ${n} coloriée${n>1?'s':''} : ${n}/${d}.`,key:'fr-rep'+lvl})}
  if(lvl===3){const r=R.int(0,2);if(r===0){const d=R.pick([2,4]),k=R.pick([2,4].filter(x=>d*x<=12));const n=1;return num(n*k,{q:`Complète : ${n}/${d} = ___/${d*k}`,svg:S.bar(d,n,240)+'<br>'+S.bar(d*k,n*k,240),h:'Regarde les deux bandes : combien de petites parts pour une grande ?',x:`${n}/${d} = ${n*k}/${d*k}`,key:'fr-eq'})}
    if(r===1){const d=R.int(4,10),a=R.int(1,d-1);let b=R.int(1,d-1);if(b===a)b=a===1?2:a-1;const ok=a>b?'>':'<';return {t:'qcm',q:`Quel signe faut-il mettre ?\n${a}/${d} … ${b}/${d}`,ch:['<','>'],ok,keep:1,sol:`${a}/${d} ${ok} ${b}/${d}`,h:'Même nombre de parts : compare le nombre de parts prises.',x:`${a}/${d} ${ok} ${b}/${d}`,key:'fr-cmp'}}
    const d=R.pick([4,6,8,10]),n=R.int(1,d-1);const ok=n*2>d?'>':n*2<d?'<':'=';return {t:'qcm',q:`Compare avec un demi :\n${n}/${d} … 1/2`,ch:['<','=','>'],ok,keep:1,sol:`${n}/${d} ${ok} 1/2`,h:`1/2 = ${d/2}/${d}.`,x:`1/2 = ${d/2}/${d}, donc ${n}/${d} ${ok} 1/2.`,key:'fr-demi'}}
  const r=R.int(0,2);
  if(r===0){const d=R.int(5,12),a=R.int(1,d-2),b=R.int(1,d-1-a);return frac(a+b,d,{q:`Calcule : ${a}/${d} + ${b}/${d}`,h:'Même dénominateur : on additionne seulement les numérateurs.',x:`${a}/${d} + ${b}/${d} = ${a+b}/${d}`,key:'fr-add'})}
  if(r===1){const [d1,d2]=R.pick([[2,4],[2,8],[4,8],[3,6],[2,6],[5,10]]);const k=d2/d1;const a=1,b=R.int(1,d2-k-1);return frac(a*k+b,d2,{q:`Calcule : ${a}/${d1} + ${b}/${d2}`,h:`Écris d’abord ${a}/${d1} avec ${d2} en bas : ${a}/${d1} = ?/${d2}.`,x:`${a}/${d1} = ${a*k}/${d2}, donc ${a*k}/${d2} + ${b}/${d2} = ${a*k+b}/${d2}`,key:'fr-add2'})}
  const d=R.pick([8,10,12]),a=R.int(1,3),b=R.int(1,3);const nm=R.pick(NOMS),nm2=R.pick(NOMS.filter(x=>x!==nm));return frac(d-a-b,d,{q:`Une pizza est coupée en ${d} parts égales. ${nm} mange ${a}/${d} de la pizza et ${nm2} ${b}/${d}. Quelle fraction de la pizza reste-t-il ?`,h:`La pizza entière, c’est ${d}/${d}.`,x:`${d}/${d} − ${a}/${d} − ${b}/${d} = ${d-a-b}/${d}`,key:'fr-prob'});
 }});

const tm=(h,m,o)=>Object.assign({t:'in',time:[h,m],sol:`${h} h ${String(m).padStart(2,'0')}`},o);
theme({id:'MA-HEURE',mat:'MA',dom:'Mesures',titre:'Lire l’heure et calculer des durées',comps:['MA.HEURE.LIRE','MA.HEURE.PLACER','MA.HEURE.DUREE','MA.HEURE.PROB'],
 cours:`<p>Sur une horloge, la <b>petite aiguille</b> indique les <b>heures</b>, la <b>grande aiguille</b> indique les <b>minutes</b>.</p>${S.clock(3,15)}
 <p>Quand la grande aiguille est sur le 12 : heure pile. Sur le 3 : <b>et quart</b> (15 min). Sur le 6 : <b>et demie</b> (30 min). Sur le 9 : <b>moins le quart</b> (45 min). Chaque chiffre = <b>5 minutes</b>.</p>
 <p>1 heure = <b>60 minutes</b>. Une journée = 24 heures : 15 h, c’est 3 h de l’après-midi.</p>
 <p><b>Calculer une durée</b> : de 9 h 45 à 10 h 10, je passe par l’heure pile : 9 h 45 → 10 h = 15 min, puis 10 h → 10 h 10 = 10 min. Total : <b>25 min</b>.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const h=R.int(1,12),m=R.pick([0,30]);return tm(h,m,{q:'Quelle heure est-il ? (écris par exemple 3 h 30)',svg:S.clock(h,m),mod12:1,h:'La petite aiguille donne l’heure, la grande les minutes : sur le 6, c’est 30 minutes.',x:`Il est ${h} h ${m?'30':'00'}.`,key:'h-lire1'})}
  if(lvl===2){const h=R.int(1,12),m=R.int(0,11)*5;return tm(h,m,{q:'Quelle heure est-il ?',svg:S.clock(h,m),mod12:1,h:'Compte de 5 en 5 avec la grande aiguille. Attention : la petite aiguille avance aussi un peu.',x:`Il est ${h} h ${String(m).padStart(2,'0')}.`,key:'h-lire2'})}
  if(lvl===3){const h=R.int(7,17),m1=R.int(6,11)*5,d=R.int((60-m1)/5+1,9)*5;const tot=m1+d;const h2=h+Math.floor(tot/60),m2=tot%60;return num(d,{q:`Combien de minutes s’écoulent entre ${h} h ${m1} et ${h2} h ${String(m2).padStart(2,'0')} ?`,h:'Passe par l’heure pile.',x:`De ${h} h ${m1} à ${h+1} h : ${60-m1} min ; puis ${m2} min. Total : ${d} min.`,key:'h-duree'})}
  const h=R.int(8,15),m=R.int(0,11)*5,d=R.int(25,95);const t=h*60+m+d;const nm=R.pick(NOMS);
  return tm(Math.floor(t/60),t%60,{q:`${nm} commence un film à ${h} h ${String(m).padStart(2,'0')}. Le film dure ${Math.floor(d/60)?`${Math.floor(d/60)} h ${d%60} min`:`${d} min`}. À quelle heure finit-il ?`,h:'Ajoute d’abord les heures, puis les minutes. 60 minutes = 1 heure.',x:`${h} h ${String(m).padStart(2,'0')} + ${d} min = ${Math.floor(t/60)} h ${String(t%60).padStart(2,'0')}.`,key:'h-prob'});
 }});

theme({id:'MA-LONG',mat:'MA',dom:'Mesures',titre:'Les longueurs et le périmètre',comps:['MA.LONG.UNITES','MA.LONG.MESURE','MA.LONG.ESTIM','MA.LONG.PERIM'],
 cours:`<p>Les unités de longueur : <b>km</b> (kilomètre), <b>m</b> (mètre), <b>dm</b> (décimètre), <b>cm</b> (centimètre), <b>mm</b> (millimètre).</p>
 <p>1 m = 10 dm = <b>100 cm</b> = 1 000 mm · 1 cm = <b>10 mm</b> · 1 km = <b>1 000 m</b></p>
 <p><b>Repères</b> : un ongle ≈ 1 cm ; une porte ≈ 2 m ; 1 km ≈ 15 minutes à pied.</p>
 <p><b>Convertir</b> : 3 m = 300 cm · 2 m 35 cm = 200 cm + 35 cm = <b>235 cm</b> · 4 km = 4 000 m.</p>
 <p>Le <b>périmètre</b> est la longueur du <b>tour</b> d’une figure. On additionne la longueur de tous les côtés.<br>Rectangle de 7 cm sur 4 cm : 7 + 4 + 7 + 4 = <b>22 cm</b>. Carré de côté 5 cm : 4 × 5 = <b>20 cm</b>.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const it=R.pick([['la longueur d’un crayon','15','cm',['cm','m','km']],['la hauteur d’une porte','2','m',['m','cm','km']],['la distance entre deux villes','40','km',['km','m','cm']],['l’épaisseur d’une pièce de monnaie','2','mm',['mm','m','km']],['la longueur de la cour','30','m',['m','mm','km']]]);return {t:'qcm',q:`Choisis la bonne unité : ${it[0]} mesure environ ${it[1]} …`,ch:it[3],sol:it[2],h:'Pense aux repères : un ongle = 1 cm, une porte = 2 m.',x:`${it[0]} : environ ${it[1]} ${it[2]}.`,key:'l-unit'}}
  if(lvl===2){const r=R.int(0,2);const k=R.int(2,9);if(r===0)return num(k*100,{q:`${k} m = ___ cm`,h:'1 m = 100 cm.',x:`${k} × 100 = ${k*100} cm`,key:'l-m-cm'});if(r===1)return num(k*1000,{q:`${k} km = ___ m`,h:'1 km = 1 000 m.',x:`${k} km = ${fmt(k*1000)} m`,key:'l-km'});return num(k*10,{q:`${k} cm = ___ mm`,h:'1 cm = 10 mm.',x:`${k} cm = ${k*10} mm`,key:'l-cm-mm'})}
  if(lvl===3){if(R.chance(.5)){const m=R.int(1,5),c=R.int(5,95);return num(m*100+c,{q:`${m} m ${c} cm = ___ cm`,h:`${m} m = ${m*100} cm, puis ajoute ${c} cm.`,x:`${m*100} + ${c} = ${m*100+c} cm`,key:'l-mix'})}
    const L=R.int(5,15),l=R.int(2,L-1);return num(2*(L+l),{q:`Un rectangle mesure ${L} cm de long et ${l} cm de large. Quel est son périmètre (en cm) ?`,h:'Le tour : longueur + largeur + longueur + largeur.',x:`${L} + ${l} + ${L} + ${l} = ${2*(L+l)} cm`,key:'l-perim'})}
  if(R.chance(.5)){const c=R.int(3,15);return num(c,{q:`Un carré a un périmètre de ${4*c} cm. Combien mesure un côté ?`,h:'Un carré a 4 côtés égaux.',x:`${4*c} ÷ 4 = ${c} cm`,key:'l-carre'})}
  const a=R.int(3,9),b=R.int(3,9),c=R.int(3,9);const u=a+b,v=c*10;const cm=u+v+R.int(Math.abs(u-v)+1,u+v-1);return num(cm-(a+b+c),{q:`Un triangle a un périmètre de ${cm} mm. Deux côtés mesurent ${a+b} mm et ${c*10} mm. Combien mesure le troisième côté (en mm) ?`.replace(`${c*10} mm. Combien`,`${c*10} mm. Combien`),n:cm-(a+b)-c*10,sol:String(cm-(a+b)-c*10),h:'Enlève au périmètre les deux côtés connus.',x:`${cm} − ${a+b} − ${c*10} = ${cm-(a+b)-c*10} mm`,key:'l-tri'});
 }});

theme({id:'MA-MASSE',mat:'MA',dom:'Mesures',titre:'Les masses et les contenances',comps:['MA.MASSE.UNITES','MA.MASSE.COMPARER','MA.CONT.UNITES','MA.CONT.COMPARER'],
 cours:`<p>La <b>masse</b> dit si un objet est lourd ou léger. Unités : <b>g</b> (gramme), <b>kg</b> (kilogramme), <b>t</b> (tonne).<br>1 kg = <b>1 000 g</b> · 1 t = <b>1 000 kg</b>.</p>
 <p>Repères : une feuille ≈ 5 g ; une plaquette de beurre ≈ 250 g ; un paquet de sucre = 1 kg ; une voiture ≈ 1 t.</p>
 <p>La <b>contenance</b> dit combien de liquide un récipient peut contenir. Unités : <b>L</b> (litre), <b>dL</b> (décilitre), <b>cL</b> (centilitre).<br>1 L = <b>10 dL</b> = <b>100 cL</b>.</p>
 <p>Repères : une cuillère ≈ 1 cL ; un verre ≈ 20 cL ; une bouteille d’eau = 1 L ou 1,5 L ; un seau ≈ 10 L.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const it=R.pick([['Un paquet de sucre pèse','1','kg',['kg','g','t']],['Une pomme pèse environ','150','g',['g','kg','t']],['Un éléphant pèse environ','5','t',['t','kg','g']],['Un verre contient environ','20','cL',['cL','L','dL']],['Un seau contient environ','10','L',['L','cL','kg']]]);return {t:'qcm',q:`Choisis la bonne unité : ${it[0]} ${it[1]} …`,ch:it[3],sol:it[2],h:'Pense aux repères du cours.',x:`${it[0]} ${it[1]} ${it[2]}.`,key:'m-unit'}}
  if(lvl===2){const k=R.int(2,9);const r=R.int(0,2);if(r===0)return num(k*1000,{q:`${k} kg = ___ g`,h:'1 kg = 1 000 g.',x:`${k} kg = ${fmt(k*1000)} g`,key:'m-kg'});if(r===1)return num(k*100,{q:`${k} L = ___ cL`,h:'1 L = 100 cL.',x:`${k} L = ${k*100} cL`,key:'m-l'});return num(k*10,{q:`${k} L = ___ dL`,h:'1 L = 10 dL.',x:`${k} L = ${k*10} dL`,key:'m-dl'})}
  if(lvl===3){const g=R.int(5,15)*100;const ok=g>1000?'>':g<1000?'<':'=';if(R.chance(.5))return {t:'qcm',q:`Compare : 1 kg … ${g} g`,ch:['<','=','>'],ok:ok==='>'?'<':ok==='<'?'>':'=',keep:1,sol:`1 kg ${ok==='>'?'<':ok==='<'?'>':'='} ${g} g`,h:'Convertis d’abord 1 kg en grammes.',x:`1 kg = 1 000 g`,key:'m-cmp'};
    const k=R.int(1,4),g2=R.int(1,9)*100;return num(k*1000+g2,{q:`${k} kg ${g2} g = ___ g`,h:`${k} kg = ${k*1000} g.`,x:`${k*1000} + ${g2} = ${fmt(k*1000+g2)} g`,key:'m-mix'})}
  if(R.chance(.5)){const v=R.pick([20,25,50]);const n=100/v;return num(n,{q:`Combien de verres de ${v} cL peut-on remplir avec une bouteille de 1 L ?`,h:'1 L = 100 cL.',x:`100 ÷ ${v} = ${n} verres`,key:'m-verres'})}
  const p=R.int(2,5)*100,n=R.int(3,6);return num(p*n,{q:`Un sac de pommes pèse ${p} g. Quelle est la masse de ${n} sacs, en grammes ?`,n:p*n,h:`${n} fois ${p} g.`,x:`${n} × ${p} = ${fmt(p*n)} g${p*n>=1000?(p*n%1000?' (soit plus de ':' (soit ')+Math.floor(p*n/1000)+' kg)':''}`,key:'m-prob'});
 }});

const money=(v,o)=>Object.assign({t:'in',n:Math.round(v*100)/100,money:1,sol:eur(v)},o);
theme({id:'MA-EURO',mat:'MA',dom:'Mesures',titre:'La monnaie',comps:['MA.EURO.ACHAT','MA.EURO.CALCUL','MA.PROB.MONNAIE'],
 cours:`<p>1 euro (€) = <b>100 centimes</b> (c).</p><p>Pièces : 1 c, 2 c, 5 c, 10 c, 20 c, 50 c, 1 €, 2 €. Billets : 5 €, 10 €, 20 €, 50 €, 100 €…</p>
 <p><b>Écrire un prix</b> : 3 € 50 c s’écrit aussi <b>3,50 €</b> (la virgule sépare les euros des centimes).</p>
 <p><b>Rendre la monnaie</b> : je paie 5 € pour un livre à 3,40 €. Je complète : 3,40 € → 3,50 € (+10 c) → 4 € (+50 c) → 5 € (+1 €). On me rend <b>1,60 €</b>.</p>
 <p><b>Additionner des prix</b> : j’ajoute les euros ensemble, les centimes ensemble. 100 c = 1 €.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const b=R.int(1,3),p2=R.int(1,4),p1=R.int(1,3);return money(b*10+p2*2+p1,{q:`Combien d’argent ? ${b} billet${b>1?'s':''} de 10 €, ${p2} pièce${p2>1?'s':''} de 2 € et ${p1} pièce${p1>1?'s':''} de 1 €.`,h:'Calcule chaque type de billet ou de pièce, puis additionne.',x:`${b*10} + ${p2*2} + ${p1} = ${b*10+p2*2+p1} €`,key:'e-comp'})}
  if(lvl===2){const prix=R.int(3,18),paye=prix<10?10:20;return money(paye-prix,{q:`Je paie avec un billet de ${paye} € un jouet à ${prix} €. Combien me rend-on ?`,h:'Complète depuis le prix jusqu’à la somme payée.',x:`${paye} − ${prix} = ${paye-prix} €`,key:'e-rendre'})}
  if(lvl===3){const a=R.int(1,9)+R.int(1,9)*10/100,b=R.int(1,5)+R.int(1,9)*10/100;return money(a+b,{q:`Calcule : ${eur(a)} + ${eur(b)}`,h:'Ajoute les euros, puis les centimes. 100 centimes = 1 euro.',x:`${eur(a)} + ${eur(b)} = ${eur(a+b)}`,key:'e-add'})}
  const p=R.int(1,4)+R.pick([.2,.5,.8,.4]),n=R.int(2,4),c=R.int(1,3)+R.pick([.1,.3,.6]);const tot=Math.round((p*n+c)*100)/100;const paye=tot<10?10:tot<20?20:50;return money(paye-tot,{q:`J’achète ${n} cahiers à ${eur(p)} et une gomme à ${eur(c)}. Je paie avec un billet de ${paye} €. Combien me rend-on ?`,h:'Calcule d’abord le prix total, puis la monnaie.',x:`${n} × ${eur(p)} = ${eur(p*n)} ; + ${eur(c)} = ${eur(tot)} ; ${paye} € − ${eur(tot)} = ${eur(paye-tot)}`,key:'e-prob'});
 }});

theme({id:'MA-GEO',mat:'MA',dom:'Géométrie',titre:'Les figures planes, les angles et la symétrie',comps:['MA.GEO.LEX','MA.GEO.FIGURES','MA.GEO.PROP','MA.GEO.CERCLE','MA.GEO.CODES','MA.GEO.SYM_AXE','MA.GEO.TRACES'],
 cours:`<p><b>Les figures</b> :</p><table class="conj"><tr><td><b>Carré</b></td><td>4 côtés égaux, 4 angles droits</td></tr><tr><td><b>Rectangle</b></td><td>côtés opposés égaux deux à deux, 4 angles droits</td></tr><tr><td><b>Losange</b></td><td>4 côtés égaux (pas forcément d’angle droit)</td></tr><tr><td><b>Triangle rectangle</b></td><td>3 côtés, dont un angle droit</td></tr></table>
 <p><b>Les angles</b> : un angle <b>droit</b> comme le coin d’une feuille (on le vérifie avec l’équerre) ; un angle <b>aigu</b> est plus petit ; un angle <b>obtus</b> est plus grand.</p>
 <p><b>Le cercle</b> : tous ses points sont à la même distance du <b>centre</b>. Le <b>rayon</b> va du centre au cercle. Le <b>diamètre</b> traverse le cercle en passant par le centre : diamètre = 2 × rayon. On le trace au <b>compas</b>.</p>
 <p><b>Les codages</b> : un petit carré dans un coin = angle droit ; des petits traits identiques = côtés de même longueur.</p>
 <p><b>Axe de symétrie</b> : si on plie la figure le long de cette ligne, les deux moitiés se superposent exactement. Un carré a 4 axes, un rectangle 2, un losange 2.</p>`,
 gen:(lvl)=>{
  if(lvl===1){const k=R.pick(Object.keys(FIG));return {t:'qcm',q:'Quel est le nom le plus précis de cette figure ?',svg:FIG[k],ch:[k,...R.shuf(Object.keys(FIG).filter(x=>x!==k)).slice(0,3)],sol:k,h:'Compte les côtés, regarde s’ils sont égaux et s’il y a des angles droits.',x:`C’est un ${k}.`,key:'g-fig'}}
  if(lvl===2){const t=R.pick([['droit',90],['aigu',R.int(25,65)],['obtus',R.int(115,160)]]);return {t:'qcm',q:'Cet angle est-il droit, aigu ou obtus ?',svg:S.angle(t[1]),ch:['aigu','droit','obtus'],ok:t[0],keep:1,sol:t[0],h:'Compare avec le coin d’une feuille : plus petit = aigu, pareil = droit, plus grand = obtus.',x:`C’est un angle ${t[0]}.`,key:'g-ang'}}
  if(lvl===3){const r=R.int(0,2);if(r===0){const ra=R.int(2,9);return R.chance(.5)?num(ra*2,{q:`Le rayon d’un cercle mesure ${ra} cm. Combien mesure son diamètre (en cm) ?`,h:'Diamètre = 2 × rayon.',x:`${ra} × 2 = ${ra*2} cm`,key:'g-diam'}):num(ra,{q:`Le diamètre d’un cercle mesure ${ra*2} cm. Combien mesure son rayon (en cm) ?`,h:'Rayon = la moitié du diamètre.',x:`${ra*2} ÷ 2 = ${ra} cm`,key:'g-rayon'})}
    const it=R.pick([['Combien d’angles droits a un rectangle ?','4',['4','2','0']],['Combien de côtés égaux a un losange ?','4',['4','2','3']],['Combien d’angles droits a un triangle rectangle ?','1',['1','2','3']],['Un petit carré dessiné dans le coin d’une figure signifie :','un angle droit',['un angle droit','un côté plus long','le centre']],['Des petits traits identiques sur deux côtés signifient :','les côtés ont la même longueur',['les côtés ont la même longueur','les côtés sont parallèles','il faut les effacer']]]);return {t:'qcm',q:it[0],ch:it[2],ok:it[1],sol:it[1],h:'Relis le tableau des figures dans le cours.',x:`Réponse : ${it[1]}.`,key:'g-prop'}}
  const it=R.pick([['Quelle figure a 4 côtés égaux et 4 angles droits ?','carré',['carré','losange','rectangle']],['Quelle figure a 4 angles droits et des côtés opposés égaux deux à deux, mais pas tous égaux ?','rectangle',['rectangle','carré','losange']],['Quelle figure a 4 côtés égaux mais pas d’angle droit ?','losange',['losange','carré','rectangle']],['Combien d’axes de symétrie a un carré ?','4',['4','2','1']],['Combien d’axes de symétrie a un rectangle (pas carré) ?','2',['2','4','1']],['Un carré est-il aussi un rectangle ?','oui, car il a 4 angles droits',['oui, car il a 4 angles droits','non, jamais','seulement s’il est grand']],['Un carré est-il aussi un losange ?','oui, car il a 4 côtés égaux',['oui, car il a 4 côtés égaux','non, jamais','seulement s’il est penché']]]);
  return {t:'qcm',q:it[0],ch:it[2],ok:it[1],sol:it[1],h:'Pense aux propriétés : côtés égaux ? angles droits ? Plie la figure dans ta tête pour les axes.',x:`Réponse : ${it[1]}.`,key:'g-prop4'};
 }});

theme({id:'MA-SOL',mat:'MA',dom:'Géométrie',titre:'Les solides',comps:['MA.SOL.NOMS','MA.SOL.DESCRIPTION','MA.SOL.FACES','MA.SOL.PATRON','MA.SOL.CONSTRUIRE'],
 cours:`<p>Un <b>solide</b> est un objet en 3 dimensions. À connaître : <b>cube, pavé, pyramide, cylindre, cône, boule</b>.</p>
 <p>Le vocabulaire : une <b>face</b> (une surface plate), une <b>arête</b> (un bord, là où deux faces se touchent), un <b>sommet</b> (un coin, là où les arêtes se rejoignent).</p>
 <table class="conj"><tr><td></td><td>faces</td><td>arêtes</td><td>sommets</td></tr><tr><td><b>Cube</b> (6 carrés)</td><td>6</td><td>12</td><td>8</td></tr><tr><td><b>Pavé</b> (6 rectangles)</td><td>6</td><td>12</td><td>8</td></tr><tr><td><b>Pyramide</b> à base carrée</td><td>5</td><td>8</td><td>5</td></tr></table>
 <p>Les faces d’une pyramide autour de la base sont des <b>triangles</b>.</p>
 <p>Un <b>patron</b> est la forme à plat qu’on plie pour fabriquer le solide. Le patron d’un cube a 6 carrés. Attention, tous les assemblages de 6 carrés ne marchent pas !</p>`,
 gen:(lvl)=>{
  if(lvl===1){const k=R.pick(Object.keys(SOL));return {t:'qcm',q:'Comment s’appelle ce solide ?',svg:SOL[k],ch:[k,...R.shuf(Object.keys(SOL).filter(x=>x!==k)).slice(0,3)],sol:k,h:'Regarde ses faces : plates ou arrondies ? carrées, rectangulaires ou triangulaires ?',x:`C’est un${['boule','pyramide'].includes(k)?'e':''} ${k}.`,key:'s-nom'}}
  if(lvl===2){const it=R.pick([['Combien de faces a un cube ?',6],['Combien de faces a un pavé ?',6],['Quelle est la forme des faces d’un cube ?','des carrés',['des carrés','des triangles','des cercles']],['Quelle est la forme des faces d’un pavé ?','des rectangles',['des rectangles','des cercles','des triangles']],['Quelle est la forme des faces autour de la base d’une pyramide ?','des triangles',['des triangles','des carrés','des cercles']]]);
    return it[2]?{t:'qcm',q:it[0],ch:it[2],ok:it[1],sol:it[1],h:'Imagine que tu touches chaque face.',x:`Réponse : ${it[1]}.`,key:'s-face'}:num(it[1],{q:it[0],svg:SOL[it[0].includes('cube')?'cube':'pavé'],h:'Compte devant, derrière, dessus, dessous, à gauche, à droite.',x:`${it[1]} faces.`,key:'s-face'})}
  if(lvl===3){const it=R.pick([['Combien d’arêtes a un cube ?',12,'cube'],['Combien de sommets a un cube ?',8,'cube'],['Combien de sommets a une pyramide à base carrée ?',5,'pyramide'],['Combien de faces a une pyramide à base carrée ?',5,'pyramide'],['Combien d’arêtes a une pyramide à base carrée ?',8,'pyramide']]);return num(it[1],{q:it[0],svg:SOL[it[2]],h:'Arête = un bord ; sommet = un coin. Compte en haut, puis en bas, puis sur les côtés.',x:`Réponse : ${it[1]}.`,key:'s-ar'})}
  const ok=R.pick(NETS_OK),kos=R.sample(NETS_KO,3);const L=['A','B','C','D'];const pos=R.int(0,3);const all=[...kos];all.splice(pos,0,ok);
  const svg=`<svg viewBox="0 0 520 130" width="520" height="130" role="img" aria-label="quatre patrons">${all.map((c,i)=>net(c,L[i],10+i*130)).join('')}</svg>`;
  return {t:'qcm',q:'Lequel de ces dessins est un patron de cube ?',svg,ch:L,ok:L[pos],keep:1,sol:L[pos],h:'Imagine que tu plies : deux carrés ne doivent jamais se retrouver l’un sur l’autre. Un bloc de 2 × 2 carrés ne marche jamais.',x:`Le patron ${L[pos]} se plie en cube.`,key:'s-patron'};
 }});

const CATS=[['Fruits préférés',['pomme','banane','fraise','kiwi','poire']],['Animaux préférés',['chat','chien','lapin','poisson','oiseau']],['Sports pratiqués',['foot','danse','judo','natation','vélo']]];
theme({id:'MA-DATA',mat:'MA',dom:'Données',titre:'Lire des tableaux et des diagrammes',comps:['MA.DATA.LIRE','MA.DATA.PRODUIRE','MA.DATA.PROB'],
 cours:`<p>Un <b>diagramme en barres</b> montre des quantités : plus la barre est haute, plus il y en a. Pour lire une valeur, je suis le haut de la barre jusqu’à l’axe des nombres.</p>
 <p>Un <b>tableau à double entrée</b> : on lit une case en croisant une <b>ligne</b> et une <b>colonne</b>.</p>
 <table class="conj"><tr><td></td><td>Filles</td><td>Garçons</td></tr><tr><td>Cantine</td><td>12</td><td>10</td></tr><tr><td>Maison</td><td>3</td><td>5</td></tr></table>
 <p>Ici, 10 garçons mangent à la cantine. En tout, 12 + 10 + 3 + 5 = <b>30</b> élèves.</p>`,
 gen:(lvl)=>{
  const [titre,labs]=R.pick(CATS);const n=lvl===1?4:5;const L=labs.slice(0,n);const st=lvl===1?1:R.pick([1,2]);const V=L.map(()=>lvl===3?R.int(1,10):R.int(1,8)*st);
  const svg=S.chart(L,V,'élèves');
  if(lvl===1){const i=R.int(0,n-1);return num(V[i],{q:`${titre} : combien d’élèves ont choisi « ${L[i]} » ?`,svg,h:'Suis le haut de la barre jusqu’aux nombres à gauche.',x:`La barre « ${L[i]} » monte jusqu’à ${V[i]}.`,key:'d-lire'})}
  if(lvl===2){const mx=Math.max(...V);const ties=V.filter(v=>v===mx).length;if(ties>1)V[V.indexOf(mx)]++;const m2=Math.max(...V);const i=V.indexOf(m2);return {t:'qcm',q:`${titre} : quel choix a été le plus choisi ?`,svg:S.chart(L,V,'élèves'),ch:[L[i],...L.filter((x,j)=>j!==i).slice(0,3)],sol:L[i],h:'Cherche la barre la plus haute.',x:`« ${L[i]} » a la barre la plus haute (${m2}).`,key:'d-max'}}
  if(lvl===3){const i=R.int(0,n-1);let j=R.int(0,n-1);if(j===i)j=(i+1)%n;if(V[i]!==V[j]&&R.chance(.5)){const a=Math.max(V[i],V[j]),b=Math.min(V[i],V[j]);const big=V[i]>=V[j]?L[i]:L[j],sm=V[i]>=V[j]?L[j]:L[i];return num(a-b,{q:`${titre} : combien d’élèves de plus ont choisi « ${big} » que « ${sm} » ?`,svg,h:'Lis les deux valeurs, puis fais la différence.',x:`${a} − ${b} = ${a-b}`,key:'d-diff'})}
    const tot=V.reduce((a,b)=>a+b,0);return num(tot,{q:`${titre} : combien d’élèves ont répondu en tout ?`,svg,h:'Additionne toutes les barres.',x:`${V.join(' + ')} = ${tot}`,key:'d-tot'})}
  const f1=R.int(9,15),g1=R.int(9,15),f2=R.int(1,8),g2=R.int(1,8);const tb=`<table class="conj"><tr><td></td><td>Filles</td><td>Garçons</td></tr><tr><td>Cantine</td><td>${f1}</td><td>${g1}</td></tr><tr><td>Maison</td><td>${f2}</td><td>${g2}</td></tr></table>`;
  const r=R.int(0,2);if(r===0)return num(f1+g1+f2+g2,{q:'Combien d’élèves y a-t-il dans la classe ?',html:tb,h:'Additionne toutes les cases.',x:`${f1} + ${g1} + ${f2} + ${g2} = ${f1+g1+f2+g2}`,key:'d-tab-tot'});
  if(r===1)return num(f1+f2,{q:'Combien y a-t-il de filles dans la classe ?',html:tb,h:'Additionne la colonne « Filles ».',x:`${f1} + ${f2} = ${f1+f2}`,key:'d-tab-col'});
  return num(Math.abs((f1+g1)-(f2+g2)),{q:'Combien d’élèves de plus mangent à la cantine qu’à la maison ?',html:tb,h:'Calcule le total de chaque ligne, puis la différence.',x:`Cantine : ${f1+g1}. Maison : ${f2+g2}. Différence : ${Math.abs((f1+g1)-(f2+g2))}.`,key:'d-tab-diff'});
 }});
})();
