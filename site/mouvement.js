/* Mouvement : stade permanent, ballon physique, transitions, but, packs, confettis.
   app.js appelle MO.avant() juste avant de réécrire l’écran et MO.apres() juste après. */
CE2.MO=(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)');const calme=()=>rm.matches;
const SORT='cubic-bezier(.16,1,.3,1)';
const img=src=>{const i=new Image();i.src=src;return i};

/* ---------- transitions entre écrans ---------- */
/* data-fl="clé" : le même objet d’un écran à l’autre se déplace au lieu de disparaître */
function avant(){const m={};if(!calme())for(const e of $$('[data-fl]')){const r=e.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight)m[e.dataset.fl]={r,n:+e.dataset.n||0}}return m}
function apres(m,neuf){
  if(calme())return;
  for(const e of $$('[data-fl]')){const o=m[e.dataset.fl];if(!o)continue;const r=e.getBoundingClientRect();if(!r.width)continue;
    const dx=o.r.left+o.r.width/2-r.left-r.width/2,dy=o.r.top+o.r.height/2-r.top-r.height/2,s=o.r.width/r.width;
    if(e.classList.contains('porteur')){if(Math.abs(dx)>1)rouler(e,dx);continue}
    if(Math.abs(dx)<2&&Math.abs(dy)<2&&Math.abs(s-1)<.02)continue;
    e.animate([{transform:`translate(${dx}px,${dy}px) scale(${s})`},{transform:'none'}],{duration:720,easing:SORT})}
  if(!neuf)return;
  $$('[data-in]').slice(0,14).forEach((e,i)=>{const k=e.dataset.in;
    const de=k==='g'?'translateX(-46px)':k==='carte'?'translateY(70px) rotate(1.2deg)':k==='obj'?'translateY(60px) scale(.7) rotate(-10deg)':'translateY(30px)';
    e.animate([{transform:de,opacity:0},{transform:'none',opacity:1}],{duration:k==='carte'?560:620,delay:Math.min(i*45,320),easing:SORT,fill:'backwards'})});
  $$('[data-w]').forEach(e=>e.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:1100,delay:350,easing:SORT,fill:'backwards'}));
  $$('[data-compte]').forEach(compter);
}
function compter(e){const m=e.textContent.match(/^(\D*)(\d+)([\s\S]*)$/);if(!m||+m[2]<2)return;const t0=performance.now(),D=900,fin=e.textContent;
  const f=t=>{const u=Math.min(1,(t-t0)/D);if(!e.isConnected)return;e.textContent=u<1?m[1]+Math.round(+m[2]*(1-Math.pow(1-u,4)))+m[3]:fin;if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function rouler(e,dx){const b=e.querySelector('.bl');b.classList.add('roule');b.classList.toggle('rev',dx>0);
  e.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:Math.min(1100,520+Math.abs(dx)*1.2),easing:'cubic-bezier(.3,.7,.2,1)'}).onfinish=()=>b.classList.remove('roule')}
/* réponse juste : la bonne étiquette et le ballon réagissent ; réponse fausse : léger refus */
function juste(){if(calme())return;const e=$('.choice.good,.word.good,.fb.ok');e?.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:420,easing:SORT});
  $('.porteur')?.animate([{transform:'none',easing:'cubic-bezier(.2,.8,.4,1)'},{transform:'translateY(-30px)',easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'none',easing:'cubic-bezier(.2,.8,.4,1)'},{transform:'translateY(-9px)',easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'none'}],{duration:760});
  $('.fb.ok')?.animate([{transform:'translateY(22px)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:SORT})}
function faux(){if(calme())return;$('.question')?.animate([0,-7,6,-4,2,0].map(x=>({transform:`translateX(${x}px)`})),{duration:340,easing:'ease-out'})}

/* ---------- ballon de l’accueil ---------- */
const B={x:0,y:0,vy:0,a:0,x0:0,t0:0,cible:0,sol:0,d:0,jongles:0,vif:false,venu:false};
let scene='';
function mesure(){const w=innerWidth,h=innerHeight;B.d=Math.round(Math.max(118,Math.min(w*.17,h*.27,250)));const s=$('#stage');s.style.setProperty('--d',B.d+'px');B.cible=w*(w<641?.70:.735)-B.d/2;B.sol=h*(w<641?.93:.925)-B.d}
function pose(){const e=$('#balle'),o=$('#ombre'),p=-Math.min(scrollY,innerHeight)*.55;const h=Math.max(0,B.sol-B.y);
  e.style.transform=`translate3d(${B.x}px,${B.y+p}px,0)`;const f=((Math.floor(B.a/6)%12)+12)%12;e.firstElementChild.style.backgroundPosition=f/11*100+'% 0';
  const k=Math.max(.35,1-h/(innerHeight*.9));o.style.transform=`translate3d(${B.x-B.d*.13+h*.12}px,${B.sol+B.d*.86+p}px,0) scale(${.55+.45*k})`;o.style.opacity=k*k}
function pas(t){
  if(!B.vif)return;const dt=Math.min(.033,(t-B.t0)/1000||.016);B.t0=t;
  const ax=B.x;B.x+=(B.cible-B.x)*(1-Math.exp(-dt*2.3));B.vy+=2700*dt;B.y+=B.vy*dt;
  if(B.y>=B.sol){B.y=B.sol;if(B.vy>170){B.vy*=-.56}else B.vy=0;if(B.jongles&&B.vy<0){finJongles()}}
  B.a-=(B.x-ax)/(B.d/2)*57.3;if(B.y<B.sol)B.a+=B.spin*dt;pose();
  if(Math.abs(B.cible-B.x)<.4&&B.vy===0&&B.y===B.sol){B.vif=false;return}
  requestAnimationFrame(pas)}
const lance=()=>{if(!B.vif){B.vif=true;B.t0=performance.now();requestAnimationFrame(pas)}};
B.spin=0;
function entree(){mesure();if(calme()||B.venu){B.x=B.cible;B.y=B.sol;pose();return}B.venu=true;B.x=-B.d*1.4;B.y=B.sol-innerHeight*.42;B.vy=-250;B.spin=0;lance()}
function finJongles(){const n=B.jongles;B.jongles=0;const e=$('#jongle');if(n>1)e.textContent=n+' jongles !';e.animate([{opacity:1},{opacity:1,offset:.6},{opacity:0}],{duration:1500})}
function tape(ev){
  if(scene!=='home'||ev.target.closest('button,a,input,dialog,#fx'))return;const p=-Math.min(scrollY,innerHeight)*.55;
  const cx=B.x+B.d/2,cy=B.y+p+B.d/2;if(Math.hypot(ev.clientX-cx,ev.clientY-cy)>B.d*.66)return;if(calme())return;
  B.jongles=B.y<B.sol-4||!B.jongles?B.jongles+1:1;B.vy=-Math.min(1250,innerHeight*1.45);B.x+=(cx-ev.clientX)*.5;B.spin=(cx-ev.clientX)*9;
  const e=$('#jongle');e.textContent=B.jongles;e.style.transform=`translate(${B.x+B.d*1.02}px,${Math.max(80,B.sol-B.d*.3)+p}px)`;e.animate([{opacity:1},{opacity:1}],{duration:900});lance()}
function decor(s){
  const st=$('#stage');if(s===scene)return;scene=s;st.dataset.s=s;if(s==='home')entree();else B.vif=false}
addEventListener('pointerdown',tape);
addEventListener('resize',()=>{if(scene==='home'){mesure();B.x=B.cible;B.y=B.sol;pose()}});
addEventListener('scroll',()=>{if(scene!=='home')return;const v=$('#stage .v-home img');v.style.transform=`translate3d(0,${-Math.min(scrollY,innerHeight)*.55}px,0)`;if(!B.vif)pose()},{passive:true});
/* les cartes et sachets s’inclinent sous le doigt */
addEventListener('pointermove',e=>{if(calme())return;const c=e.target.closest?.('.fcard:not(.sm),.sachet');if(!c)return;const r=c.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',u*26+'deg');c.style.setProperty('--rx',-v*18+'deg');c.style.setProperty('--lx',u*120+'%');c.onpointerleave=()=>{for(const k of['--rx','--ry','--lx'])c.style.removeProperty(k)}},{passive:true});

/* ---------- le but : photo du stade, filet simulé, ballon ---------- */
/* repères relevés dans la scène 3D (image de 1600 × 900) */
const G={btl:[.2841,.4237],btr:[.7159,.4237],bbl:[.3004,.6655],bbr:[.6996,.6655],tl:[.2649,.4064],tr:[.7351,.4064],bl:[.2628,.6865],br:[.7372,.6865]};
let fond=null,frappe=null,fermer=null;
function charge(){if(!fond){fond=img('img/but.webp');frappe=img('img/frappe.webp')}}
function but(o){
  charge();if(calme()||!fond.complete||!fond.naturalWidth||!frappe.complete)return;fermer?.();
  const fx=$('#fx');fx.innerHTML=`<canvas></canvas><div class="mot">BUT !</div>${o.score}`;fx.classList.add('on');
  const c=fx.firstChild,g=c.getContext('2d'),W=innerWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1);c.width=W*D;c.height=H*D;
  const s=Math.max(W/1600,H/900)*(W<700?.78+.22*W/700:1),kk=Math.max(s,H/900,W/1600);const iw=1600*kk,ih=900*kk,ox=(W-iw)/2,oy=(H-ih)*.55;
  const P=([x,y])=>[ox+x*iw,oy+y*ih];const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  /* filet : champ d’onde sur une grille */
  const NX=46,NY=18,h=new Float32Array((NX+1)*(NY+1)),v=new Float32Array(h.length),id=(i,j)=>j*(NX+1)+i;
  const base=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++)base.push(P(mix(mix(G.btl,G.btr,i/NX),mix(G.bbl,G.bbr,i/NX),j/NY)));
  const hi=Math.round(NX*(Math.random()<.5?.2+Math.random()*.1:.7+Math.random()*.1)),hj=Math.round(NY*(.22+Math.random()*.22));const cib=base[id(hi,hj)];
  const vp=P([.5,.5]),dep=[W*(.3+Math.random()*.4),H*1.12];
  const flashs=Array.from({length:26},()=>({x:Math.random()*W,y:oy+ih*(.24+Math.random()*.26),t:.35+Math.random()*1.5,r:3+Math.random()*6}));
  const TV=.46,FIN=2.25;let t0=0,imp=false,b={x:0,y:0,vx:0,vy:0,r:0,a:0},fini=false,prev=0;
  const R1=kk*31,R0=Math.min(W,H)*.3,solb=P([.5,.664])[1]-R1*.86;
  const clore=()=>{if(fini)return;fini=true;fermer=null;fx.animate([{opacity:1},{opacity:0}],{duration:260}).onfinish=()=>{if(!fermer){fx.classList.remove('on');fx.innerHTML=''}};o.fin?.()};fermer=clore;fx.onclick=clore;
  /* ouverture en cercle depuis le ballon de la piste */
  const q=$('.porteur')?.getBoundingClientRect();const qx=q?q.left+q.width/2:W/2,qy=q?q.top+q.height/2:H/2;
  fx.animate([{clipPath:`circle(0px at ${qx}px ${qy}px)`},{clipPath:`circle(${Math.hypot(W,H)}px at ${qx}px ${qy}px)`}],{duration:420,easing:'cubic-bezier(.5,0,.2,1)'});
  fx.querySelector('.mot').animate([{transform:'translateY(40%) scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:460,delay:TV*1000+190,easing:SORT,fill:'backwards'});
  fx.querySelector('.tableau').animate([{transform:'translateY(120px)',opacity:0},{transform:'none',opacity:1}],{duration:520,delay:TV*1000+420,easing:SORT,fill:'backwards'});
  const dess=ts=>{
    if(fini&&!fx.classList.contains('on'))return;if(!t0){t0=ts;prev=ts}const t=(ts-t0)/1000-.18,dt=Math.min(.03,(ts-prev)/1000);prev=ts;
    /* onde du filet */
    const n=3;for(let k=0;k<n;k++){for(let j=1;j<NY;j++)for(let i=1;i<NX;i++){const a=id(i,j);const L=h[a-1]+h[a+1]+h[a-NX-1]+h[a+NX+1]-4*h[a];v[a]+=(L*900-h[a]*26-v[a]*3.4)*dt/n}
      for(let a=0;a<h.length;a++)h[a]+=v[a]*dt/n}
    if(imp&&t<TV+.2)for(let j=1;j<NY;j++)for(let i=1;i<NX;i++){const d2=((i-hi)/3.4)**2+((j-hj)/2.6)**2;const p=Math.exp(-d2)*Math.sin(Math.min(1,(t-TV)/.12)*Math.PI/2);h[id(i,j)]=Math.max(h[id(i,j)],p)}
    const sec=imp?Math.exp(-(t-TV)*9)*7*Math.sin(t*70):0;
    g.setTransform(D,0,0,D,0,sec*D);g.clearRect(0,-20,W,H+40);const z=1+Math.max(0,Math.min(1,t/FIN))*.05;g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);
    g.drawImage(fond,ox,oy-10,iw,ih+20);
    for(const f of flashs){const k=t-f.t;if(imp&&k>0&&k<.12){g.globalAlpha=1-k/.12;const q=g.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r*4);q.addColorStop(0,'#fff');q.addColorStop(.25,'rgba(235,244,255,.8)');q.addColorStop(1,'rgba(235,244,255,0)');g.fillStyle=q;g.fillRect(f.x-f.r*4,f.y-f.r*4,f.r*8,f.r*8);g.globalAlpha=1}}
    const N=(i,j)=>{const a=id(i,j),q=base[a],d=h[a];const gx=(h[a+(i<NX?1:0)]-h[a-(i>0?1:0)]),gy=(h[a+(j<NY?NX+1:0)]-h[a-(j>0?NX+1:0)]);return [q[0]+gx*kk*26+(vp[0]-q[0])*d*.05,q[1]+gy*kk*22+d*kk*7+Math.sin(i*.5+j*.3)*kk*.5]};
    const co=(A,B2,n,C,E,m)=>{for(let i=0;i<=n;i++){const p=P(mix(A,B2,i/n)),r=P(mix(C,E,i/n));g.moveTo(...p);g.lineTo(...r)}for(let j=1;j<m;j++){g.moveTo(...P(mix(A,C,j/m)));g.lineTo(...P(mix(B2,E,j/m)))}};
    g.strokeStyle='rgba(255,255,255,.62)';g.lineWidth=Math.max(.7,kk*1.05);g.beginPath();
    for(let j=0;j<=NY;j++){g.moveTo(...N(0,j));for(let i=1;i<=NX;i++)g.lineTo(...N(i,j))}
    for(let i=0;i<=NX;i++){g.moveTo(...N(i,0));for(let j=1;j<=NY;j++)g.lineTo(...N(i,j))}g.stroke();
    g.strokeStyle='rgba(255,255,255,.4)';g.beginPath();co(G.tl,G.tr,46,G.btl,G.btr,3);co(G.tl,G.btl,3,G.bl,G.bbl,16);co(G.tr,G.btr,3,G.br,G.bbr,16);g.stroke();
    /* ballon */
    if(t<TV){const u=Math.max(0,t/TV),zz=1/(1+u*(R0/R1-1)),w=(1-zz)/(1-R1/R0);b.x=dep[0]+(cib[0]-dep[0])*w+Math.sin(u*Math.PI)*(hi<NX/2?1:-1)*W*.05;b.y=dep[1]+(cib[1]-dep[1])*w-Math.sin(u*Math.PI)*H*.10;b.r=R0*zz;b.a+=dt*1100}
    else{if(!imp){imp=true;b.r=R1;b.vx=(hi<NX/2?1:-1)*kk*36;b.vy=kk*20}const k=t-TV;if(k>.16){b.vy+=kk*1500*dt;b.y+=b.vy*dt;b.x+=b.vx*dt;if(b.y>solb){b.y=solb;b.vy=b.vy>kk*60?-b.vy*.42:0;b.vx*=.8}b.a-=b.vx*dt*2}
      const e=Math.min(1,Math.max(0,(b.y-cib[1])/(solb-cib[1])));g.fillStyle=`rgba(0,20,0,${.4*e})`;g.beginPath();g.ellipse(b.x,solb+R1*.88,R1*.95,R1*.2,0,0,7);g.fill()}
    const f=((Math.floor(b.a/6)%12)+12)%12,fw=frappe.naturalWidth/12;g.drawImage(frappe,f*fw,0,fw,fw,b.x-b.r,b.y-b.r,b.r*2,b.r*2);
    if(t>FIN&&!fini)clore();if(fx.classList.contains('on'))requestAnimationFrame(dess)};
  requestAnimationFrame(dess)}

/* ---------- confettis de papier ---------- */
function confettis(cols){
  if(calme())return;const c=$('#conf'),g=c.getContext('2d'),W=innerWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1);c.width=W*D;c.height=H*D;c.style.display='block';
  const n=Math.min(170,W/5);const L=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:-Math.random()*H*.9-20,w:6+Math.random()*8,h:9+Math.random()*10,vy:150+Math.random()*190,p:Math.random()*7,q:3+Math.random()*5,r:Math.random()*7,c:cols[i%cols.length]}));let t0=0,pr=0;
  const f=t=>{if(!t0){t0=t;pr=t}const s=(t-t0)/1000,dt=Math.min(.04,(t-pr)/1000);pr=t;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);let v=0;
    for(const e of L){e.y+=e.vy*dt;e.x+=Math.sin(s*1.7+e.p)*42*dt;if(e.y<H+20)v++;const k=Math.cos(s*e.q+e.p);g.save();g.translate(e.x,e.y);g.rotate(e.r+s*1.1);g.scale(1,k);g.fillStyle=e.c;g.fillRect(-e.w/2,-e.h/2,e.w,e.h);if(k<0){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(-e.w/2,-e.h/2,e.w,e.h)}g.restore()}
    if(v&&s<7)requestAnimationFrame(f);else c.style.display='none'};requestAnimationFrame(f)}

/* ---------- ouverture d’un sachet, retournement d’une carte ---------- */
async function dechirer(fin){
  const s=$('.sachet');if(!s||calme()){fin();return}if(s.dataset.go)return;s.dataset.go=1;
  const o=s.querySelector('.o3'),h=s.querySelector('.haut'),b=s.querySelector('.corpsp'),l=s.querySelector('.lum');
  await o.animate([0,-2.5,3,-3.5,4,-3,2,0].map((r,i)=>({transform:`rotate(${r}deg) scale(${1+i*.007})`})),{duration:430}).finished;
  h.animate([{transform:'none'},{transform:'translate(46%,-46%) rotate(38deg)',opacity:1,offset:.6},{transform:'translate(86%,-20%) rotate(78deg)',opacity:0}],{duration:760,easing:'cubic-bezier(.3,.6,.5,1)',fill:'forwards'});
  l.animate([{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1)',offset:.45},{opacity:.9,transform:'scale(1.9)'}],{duration:760,easing:SORT,fill:'forwards'});
  await b.animate([{transform:'none'},{transform:'translateY(4%) scale(1.03)',offset:.35},{transform:'translateY(70%) scale(.86)',opacity:0}],{duration:760,easing:'cubic-bezier(.6,0,.7,1)',fill:'forwards'}).finished;
  fin();
  $$('.rv').forEach((e,i)=>e.animate([{transform:`translate(${(1-i)*70}%,34%) scale(.35) rotate(${(i-1)*-18}deg)`,opacity:0},{transform:'none',opacity:1}],{duration:760,delay:i*110,easing:SORT,fill:'backwards'}))}
function retourne(i,rar){if(calme())return;const e=$$('.rv')[i];if(!e)return;const fort=rar==='legende'||rar==='or';
  e.animate([{transform:'perspective(1000px) rotateY(-180deg) scale(.96)'},{transform:`perspective(1000px) rotateY(-70deg) scale(${fort?1.16:1.05})`,offset:.45},{transform:'perspective(1000px) rotateY(0) scale(1)'}],{duration:fort?980:640,easing:SORT});
  const c=e.querySelector('.corps');c?.animate([{filter:'brightness(3)'},{filter:'none'}],{duration:fort?1200:600,easing:'ease-out'});
  if(rar==='legende')confettis(['#ffe68c','#ffffff','#8b5cf6','#17b3b0'])}
return {avant,apres,decor,juste,faux,but,charge,confettis,dechirer,retourne,calme};
})();
