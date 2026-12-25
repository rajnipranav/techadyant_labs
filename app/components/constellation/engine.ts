/* eslint-disable */
// @ts-nocheck
/**
 * Signal Constellation engine — canvas port of the approved prototype.
 * Geography comes from the site's own in.svg (see indiaData.ts). Pure decoration:
 * no signal counts or IDs are shown; hovering names the domain only.
 */
import { STATES, OUTLINE } from './indiaData';

export function mountConstellation(bg, ui, opts) {
  const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');bg.appendChild(cv);const ctx=cv.getContext('2d');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOME=opts.lens==='home';
  let raf=0,dead=false,visible=true,t0=performance.now();
  /* ---------- geography (SVG units of in.svg, mainland bbox) ---------- */
  const B={x:100,y:40,w:808,h:885};
  const statePaths=STATES.map(s=>new Path2D(s.d));
  const outPts=OUTLINE.split(/\s+/).map(Number);
  const outPath=new Path2D();outPath.moveTo(outPts[0],outPts[1]);for(let i=2;i<outPts.length;i+=2)outPath.lineTo(outPts[i],outPts[i+1]);outPath.closePath();

  /* ---------- data (placeholder counts; swap for real feed) ---------- */
  const DOM=[
    {key:'defence',  name:'Defence & Tactical Systems',    short:'Defence',       color:'#F27D6B',n:52},
    {key:'minerals', name:'Critical Minerals & Materials', short:'Minerals',      color:'#E8964A',n:30},
    {key:'semis',    name:'Semiconductor Ecosystems',      short:'Semiconductors',color:'#5FE3E8',n:34},
    {key:'ai',       name:'AI & Compute',                  short:'AI & Compute',  color:'#A98BFF',n:28},
    {key:'space',    name:'Space & Launch Systems',        short:'Space',         color:'#7DB8FF',n:16},
    {key:'energy',   name:'Energy & Clean Manufacturing',  short:'Energy',        color:'#8FD694',n:26},
    {key:'corridors',name:'Corridors & Logistics',         short:'Corridors',     color:'#E9D8A6',n:28},
  ];
  /* fixed, neutral cluster "slots": positions never change; the DOMAIN shown by each slot rotates procedurally */
  const SLOT_P=[[345,212],[778,385],[222,525],[432,672],[366,830],[212,345],[492,462]],SLOT_N=[31,31,31,31,30,30,30];
  const DOMAINS=SLOT_P.map((p,i)=>({p,n:SLOT_N[i],dom:i,pdom:i,mix:1,delay:0,nodes:[]}));
  const idx=Object.fromEntries(DOM.map((d,i)=>[d.key,i]));
  const LINKS=[['minerals','semis'],['minerals','energy'],['minerals','defence'],['semis','ai'],['ai','defence'],['space','defence'],['semis','defence'],
    ['corridors','minerals'],['corridors','energy'],['corridors','defence'],['ai','space'],['energy','semis'],['corridors','semis']].map(([a,b])=>[idx[a],idx[b]]);

  /* corridor hubs + routes */
  const HUBS={Delhi:[335,255],Mumbai:[228,630],Chennai:[440,800],Kolkata:[620,480],Bengaluru:[375,760],Hyderabad:[410,625],Guwahati:[755,385],Mundra:[112,535],Ahmedabad:[185,512],Kochi:[310,875],Vizag:[525,640]};
  const ROUTES=[
    [[335,255],[255,360],[185,512],[228,630]],
    [[335,255],[430,320],[520,400],[620,480]],
    [[228,630],[300,700],[375,760],[440,800]],
    [[440,800],[500,700],[525,640],[580,560],[620,480]],
    [[335,255],[390,420],[400,560],[410,625]],
    [[410,625],[440,800]],
    [[620,480],[690,440],[755,385]],
    [[118,520],[185,512]],
    [[375,760],[330,830],[310,875]],
  ];

  function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  const rand=rng(214);
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  DOM.forEach(d=>{d.rgb=hex(d.color);d.count=d.n;d.live=Math.round(d.n*.7);
    const s=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32),[r,gg,b]=d.rgb;
    g.addColorStop(0,`rgba(${r},${gg},${b},1)`);g.addColorStop(.25,`rgba(${r},${gg},${b},.38)`);g.addColorStop(1,`rgba(${r},${gg},${b},0)`);c.fillStyle=g;c.fillRect(0,0,64,64);d.sprite=s;});
  const spriteW=(()=>{const s=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.25,'rgba(233,216,166,.4)');g.addColorStop(1,'rgba(233,216,166,0)');c.fillStyle=g;c.fillRect(0,0,64,64);return s})();

  DOMAINS.forEach((s,i)=>{s.rgb=DOM[i].rgb.slice();s.col=DOM[i].color});
  const nodes=[];let nid=0;
  const EDGES_SAME=DOMAINS.map(()=>[]),EDGES_CROSS=[];let BORDER=[];
  (function build(){
    const P=outPts,np=P.length/2;
    const inPoly=(x,y)=>{let c=false;for(let i=0,j=np-1;i<np;j=i++){const xi=P[2*i],yi=P[2*i+1],xj=P[2*j],yj=P[2*j+1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
    // 1) border nodes: evenly spaced along the real outline
    const cum=[0];for(let i=1;i<=np;i++){const a=i-1,b=i%np;cum.push(cum[i-1]+Math.hypot(P[2*b]-P[2*a],P[2*b+1]-P[2*a+1]))}
    const per=cum[np],NB=46,pts=[];
    for(let k=0;k<NB;k++){const d=per*(k+.5)/NB;let i=1;while(i<=np&&cum[i]<d)i++;const a=i-1,b=i%np,u=(d-cum[a])/((cum[i]-cum[a])||1);pts.push({x:P[2*a]+(P[2*b]-P[2*a])*u,y:P[2*a+1]+(P[2*b+1]-P[2*a+1])*u,edge:true})}
    // 2) interior nodes: best-candidate (blue-noise) sampling => uniform coverage, no big gaps
    const NI=214-NB;let guard=0;
    for(let k=0;k<NI&&guard<20000;k++,guard++){let best=null,bd=-1;
      for(let c=0;c<50;c++){const x=B.x+rand()*B.w,y=B.y+rand()*B.h;if(!inPoly(x,y))continue;let m=1e18;for(const q of pts){const d=(q.x-x)**2+(q.y-y)**2;if(d<m)m=d}if(m>bd){bd=m;best={x,y}}}
      if(best)pts.push(best);else k--}
    // 3) group into 7 balanced-ish regions (k-means seeded from SLOT_P)
    let cen=SLOT_P.map(p=>({x:p[0],y:p[1]})),asg=new Array(pts.length).fill(0);
    for(let it=0;it<25;it++){
      pts.forEach((q,i)=>{let b=0,bd=1e18;cen.forEach((c,k)=>{const d=(c.x-q.x)**2+(c.y-q.y)**2;if(d<bd){bd=d;b=k}});asg[i]=b});
      cen=cen.map((c,k)=>{let sx=0,sy=0,n=0;pts.forEach((q,i)=>{if(asg[i]===k){sx+=q.x;sy+=q.y;n++}});return n?{x:sx/n,y:sy/n}:c})}
    pts.forEach((q,i)=>{const k=asg[i],live=rand()<.7;
      const n={id:++nid,k,sx:q.x,sy:q.y,edge:!!q.edge,ph:rand()*6.28,fx:.5+rand()*.9,fy:.5+rand()*.9,size:(q.edge?1.4:1.6)+rand()*1.7,live,recent:nid%3===0,delay:.15+rand()*1.1,x:0,y:0,vis:0,seen:false,wv:.5,e:1,ox:0,oy:0};
      nodes.push(n);DOMAINS[k].nodes.push(n)});
    DOMAINS.forEach((d,k)=>{const c=cen[k];let r=1;d.nodes.forEach(n=>{r=Math.max(r,Math.hypot(n.sx-c.x,n.sy-c.y))});
      d.nodes.forEach(n=>{n.ox=(n.sx-c.x)/r;n.oy=(n.sy-c.y)/r;n.wv=(n.ox+1)/2});d.c=c;d.n=d.nodes.length;d.count=d.n;d.live=d.nodes.filter(n=>n.live).length});
    BORDER=nodes.filter(n=>n.edge);
    // 4) mesh: each node to its 3 nearest neighbours (long links dropped)
    const nn1=[];nodes.forEach((n,i)=>{let m=1e18;nodes.forEach((o,j)=>{if(j!==i){const d=(o.sx-n.sx)**2+(o.sy-n.sy)**2;if(d<m)m=d}});nn1.push(Math.sqrt(m))});
    const lim=2.3*nn1.reduce((a,b)=>a+b,0)/nn1.length,seen=new Set();
    nodes.forEach((n,i)=>{nodes.map((m,j)=>[j,Math.hypot(m.sx-n.sx,m.sy-n.sy)]).filter(x=>x[0]!==i&&x[1]<lim).sort((a,b)=>a[1]-b[1]).slice(0,3).forEach(([j])=>{
      const key=i<j?i*1000+j:j*1000+i;if(seen.has(key))return;seen.add(key);const m=nodes[j];
      if(m.k===n.k)EDGES_SAME[n.k].push([n,m]);else EDGES_CROSS.push([n,m])})});
  })();
  const totalLive=nodes.filter(n=>n.live).length;
  const threads=[];
  for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){for(let i=0;i<5;i++){threads.push({a,b,na:DOMAINS[a].nodes[Math.floor(rand()*DOMAINS[a].n)],nb:DOMAINS[b].nodes[Math.floor(rand()*DOMAINS[b].n)],bend:(rand()-.5)*.5,off:rand(),sp:.07+rand()*.08})}}
  const relDom=DOM.map((_,k)=>[...new Set(LINKS.filter(l=>l.includes(k)).map(l=>l[0]===k?l[1]:l[0]))]);
  const linkedDom=(a,b)=>LINKS.some(l=>(l[0]===a&&l[1]===b)||(l[0]===b&&l[1]===a));
  const LS={};for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)LS[a*8+b]=linkedDom(a,b)?1:0;

  /* procedural colour rotation helpers */
  const ease=x=>x*x*(3-2*x),cl=x=>x<0?0:x>1?1:x;
  const rgbaS=(s,a)=>`rgba(${s.rgb[0]|0},${s.rgb[1]|0},${s.rgb[2]|0},${a})`;
  function updateColors(dt){
    DOMAINS.forEach(s=>{if(s.mix<1){if(s.delay>0)s.delay-=dt;else s.mix=Math.min(1,s.mix+dt/3.4)}
      const e=ease(s.mix),a=DOM[s.pdom].rgb,b=DOM[s.dom].rgb;s.rgb=[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e];s.col=`rgb(${s.rgb[0]|0},${s.rgb[1]|0},${s.rgb[2]|0})`});
    for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){const k=a*8+b,tg=linkedDom(DOMAINS[a].dom,DOMAINS[b].dom)?1:0;LS[k]+=(tg-LS[k])*.035}
  }
  function shuffleDomains(){
    const cur=DOMAINS.map(s=>s.dom);let next=cur;
    for(let q=0;q<80;q++){next=cur.slice().sort(()=>Math.random()-.5);if(next.every((d,i)=>d!==cur[i]))break;if(q===79)next=cur.map((_,i)=>cur[(i+1)%7])}
    DOMAINS.forEach((s,i)=>{s.pdom=s.dom;s.dom=next[i];s.mix=0;s.delay=Math.random()*2.4;const an=Math.random()*6.283,c=Math.cos(an),sn=Math.sin(an);s.nodes.forEach(n=>{n.wv=(n.ox*c+n.oy*sn+1)/2})});
  }
  function glow(sprA,sprB,e,x,y,r,a){ // blend two domain sprites
    if(e>=1){ctx.globalAlpha=a;ctx.drawImage(sprB,x-r,y-r,r*2,r*2);return}
    ctx.globalAlpha=a*(1-e);ctx.drawImage(sprA,x-r,y-r,r*2,r*2);ctx.globalAlpha=a*e;ctx.drawImage(sprB,x-r,y-r,r*2,r*2)}

  /* ---------- lenses ---------- */
  const LENSES={
    signals:     {label:'Signals',     color:'#5FE3E8',t:{node:1,thread:1,border:.10,corr:0,rep:0,sank:0,atlas:0,label:1},
      title:'Everything is connected.',text:'Hover a cluster to trace its dependencies &mdash; click to filter the signals.',cta:'Explore signals'},
    corridors:   {label:'Corridors',   color:'#E9D8A6',t:{node:.35,thread:.3,border:.12,corr:1,rep:0,sank:0,atlas:0,label:.4},
      title:'Industrial corridors',text:'The freight and manufacturing spines that move goods between India’s hubs.',cta:'Explore corridors'},
    dependencies:{label:'Dependencies',color:'#A98BFF',t:{node:.7,thread:3.6,border:.08,corr:0,rep:0,sank:0,atlas:0,label:1},
      title:'Dependency web',text:'What each sector needs from the others. Hover a cluster to light up its chain.',cta:'Explore dependencies'},
    reports:     {label:'Reports',     color:'#F27D6B',t:{node:.5,thread:.45,border:.10,corr:0,rep:1,sank:0,atlas:0,label:.9},
      title:'Long-form analysis',text:'Each deep-dive report anchors a cluster of signals around it.',cta:'Read the reports'},
    atlas:       {label:'Atlas',       color:'#8FD694',t:{node:.28,thread:.15,border:.65,corr:0,rep:0,sank:0,atlas:1,label:.3},
      title:'State-level geography',text:'The same intelligence, read state by state.',cta:'Open the Atlas'},
    sanket:      {label:'Sanket',      color:'#7DB8FF',t:{node:1,thread:.4,border:.08,corr:0,rep:0,sank:1,atlas:0,label:.7},
      title:'This month’s Sanket',text:'The monthly synthesis. This month’s signals glow brightest.',cta:'Read Sanket'},
  };
  const LORDER=Object.keys(LENSES);
  const LV=Object.assign({},LENSES[HOME?'signals':opts.lens].t);

  /* ---------- state ---------- */
  let lens=HOME?'signals':opts.lens,auto=HOME,lensStart=0,chipHover=false;
  let W=0,H=0,dpr=1,mapR={x:0,y:0,w:0,h:0},sc=1,M=500,baseC=null,borderC=null;
  let hoverK=-1,chipD=-1,activeD=-1,mouse={x:-999,y:-999,in:false},hoverNode=null;
  const f=DOMAINS.map(()=>1);
  const toX=x=>mapR.x+(x-B.x)*sc,toY=y=>mapR.y+(y-B.y)*sc;
  const focusD=()=>activeD>=0?activeD:(chipD>=0?chipD:(hoverK>=0?DOMAINS[hoverK].dom:-1));
  const slotOf=d=>DOMAINS.findIndex(s=>s.dom===d);


  /* ---------- UI (key + lens chips + tooltip) ---------- */
  const tip=document.createElement('div');tip.className='cx-tip';ui.appendChild(tip);
  const krs=[];let keyEl=null;
  if(opts.showKey){
    keyEl=document.createElement('aside');keyEl.className='cx-key';keyEl.setAttribute('aria-label','Signal domains');
    keyEl.innerHTML='<div class="cx-kt">Domains</div><div class="cx-krs"></div><div class="cx-kf">Hover to trace</div>';
    const rows=keyEl.querySelector('.cx-krs');
    DOM.forEach((d,k)=>{const b=document.createElement('button');b.type='button';b.className='cx-kr';b.style.setProperty('--c',d.color);b.innerHTML='<i></i>'+d.short;
      b.onmouseenter=b.onfocus=()=>{chipD=k};b.onmouseleave=b.onblur=()=>{chipD=-1};
      b.onclick=()=>{activeD=activeD===k?-1:k};rows.appendChild(b);krs.push(b)});
    ui.appendChild(keyEl)}
  function syncKey(fk){if(!keyEl)return;krs.forEach((b,k)=>{b.classList.toggle('hot',k===fk);b.classList.toggle('on',k===activeD)});keyEl.classList.toggle('dim',fk>=0)}
  const lchips={};let autoBtn=null;
  function setLens(key){lens=key;for(const k in lchips)lchips[k].classList.toggle('on',k===key);lensStart=(performance.now()-t0)/1000}
  if(HOME){
    const bar=document.createElement('div');bar.className='cx-lens';
    LORDER.forEach(key=>{const L=LENSES[key],b=document.createElement('button');b.type='button';b.className='cx-chip'+(key===lens?' on':'');b.style.setProperty('--c',L.color);b.innerHTML='<i></i>'+L.label;
      b.onmouseenter=()=>{chipHover=true};b.onmouseleave=()=>{chipHover=false};
      b.onclick=()=>{auto=false;autoBtn.classList.remove('on');setLens(key)};bar.appendChild(b);lchips[key]=b});
    autoBtn=document.createElement('button');autoBtn.type='button';autoBtn.className='cx-chip cx-auto on';autoBtn.innerHTML='<i></i>Auto';
    autoBtn.onclick=()=>{auto=!auto;autoBtn.classList.toggle('on',auto);lensStart=(performance.now()-t0)/1000};bar.appendChild(autoBtn);ui.appendChild(bar)}

  /* ---------- pointer (window-level: page text sits above the canvas) ---------- */
  const onMove=e=>{const r=cv.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;
    if(W<820||x<0||y<0||x>r.width||y>r.height){mouse.in=false;mouse.x=mouse.y=-999;return}mouse.x=x;mouse.y=y;mouse.in=true};
  window.addEventListener('pointermove',onMove,{passive:true});

  function layout(){
    const r=bg.getBoundingClientRect();if(r.width<10||r.height<10)return;W=r.width;H=r.height;dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    let bx,by,bw,bh;
    if(W<820){bx=W*.08;by=H*.08;bw=W*.84;bh=H*.84}else{const wide=opts.showKey&&W>=1250;bx=W*.5;by=Math.max(84,H*.06);bw=wide?W*.95-bx-190:W*.45;bh=H-by-Math.max(40,H*.06)}
    const asp=B.w/B.h;let mw,mh;if(bw/bh>asp){mh=bh;mw=bh*asp}else{mw=bw;mh=bw/asp}
    mapR={x:bx+(bw-mw)/2,y:by+(bh-mh)/2,w:mw,h:mh};sc=mw/B.w;M=Math.min(mw,mh);
    DOMAINS.forEach(d=>{d.cx=toX(d.c.x);d.cy=toY(d.c.y);let s=0;d.nodes.forEach(n=>{s+=(toX(n.sx)-d.cx)**2+(toY(n.sy)-d.cy)**2});d.R=Math.sqrt(s/d.nodes.length)*1.3;d.moving=false});
    // offscreen layers
    const mk=()=>{const c=document.createElement('canvas');c.width=W*dpr;c.height=H*dpr;const x=c.getContext('2d');x.setTransform(dpr*sc,0,0,dpr*sc,dpr*(mapR.x-B.x*sc),dpr*(mapR.y-B.y*sc));return [c,x]};
    let c1,x1;[c1,x1]=mk();baseC=c1;
    const g=x1.createLinearGradient(0,B.y,0,B.y+B.h);g.addColorStop(0,'rgba(44,197,192,.075)');g.addColorStop(1,'rgba(44,197,192,.02)');
    x1.fillStyle=g;x1.fill(outPath);
    x1.shadowColor='rgba(230,209,160,.55)';x1.shadowBlur=14*dpr;x1.strokeStyle='rgba(230,209,160,.75)';x1.lineWidth=1.3/sc;x1.lineJoin='round';x1.stroke(outPath);
    let c2,x2;[c2,x2]=mk();borderC=c2;
    x2.fillStyle='rgba(44,197,192,.05)';statePaths.forEach(p=>x2.fill(p));
    x2.strokeStyle='rgba(190,210,230,.9)';x2.lineWidth=.7/sc;x2.lineJoin='round';statePaths.forEach(p=>x2.stroke(p));
  }
  function pickHover(){
    let best=-1,bd=1e9;
    if(mouse.in){for(const n of nodes){if(n.vis<.3)continue;const dd=Math.hypot(mouse.x-n.x,mouse.y-n.y);if(dd<bd){bd=dd;best=n.k}}if(bd>M*.11)best=-1}
    hoverK=mouse.in?best:-1;hoverNode=null;let nd=14;const fd0=focusD(),fk=fd0<0?-1:slotOf(fd0);
    if(mouse.in&&LV.node>.6){for(const n of nodes){if(n.vis<.6)continue;if(fk>=0&&n.k!==fk&&f[n.k]<.5)continue;const d=Math.hypot(n.x-mouse.x,n.y-mouse.y);if(d<nd){nd=d;hoverNode=n}}}
    if(hoverNode){const d=DOM[DOMAINS[hoverNode.k].dom];tip.innerHTML=`<span style="color:${d.color}">${d.name}</span>`;tip.style.left=mouse.x+'px';tip.style.top=mouse.y+'px';tip.style.opacity=1}else tip.style.opacity=0;
  }
  const qpt=(x0,y0,cx,cy,x1,y1,u)=>{const v=1-u;return[v*v*x0+2*v*u*cx+u*u*x1,v*v*y0+2*v*u*cy+u*u*y1]};

  /* precompute route lengths in screen space each layout via function */
  function routeInfo(r){const pts=r.map(([x,y])=>[toX(x),toY(y)]);const seg=[];let L=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);L+=l}return{pts,seg,L}}
  function atRoute(ri,u){let d=u*ri.L;for(let i=0;i<ri.seg.length;i++){if(d<=ri.seg[i]){const t=d/ri.seg[i];return[ri.pts[i][0]+(ri.pts[i+1][0]-ri.pts[i][0])*t,ri.pts[i][1]+(ri.pts[i+1][1]-ri.pts[i][1])*t]}d-=ri.seg[i]}return ri.pts[ri.pts.length-1]}
  /* ---------- loop ---------- */
  let prevFocus=-9,lastNow=performance.now(),nextShuffle=6;
  function frame(now){
    if(!baseC||W<10){raf=requestAnimationFrame(frame);return}
    const ts=(now-t0)/1000,dt=Math.min(.05,Math.max(0,(now-lastNow)/1000));lastNow=now;ctx.clearRect(0,0,W,H);pickHover();
    if(HOME&&auto&&!chipHover&&hoverK<0&&ts-lensStart>5){setLens(LORDER[(LORDER.indexOf(lens)+1)%LORDER.length])}
    const fd=focusD();
    if(fd>=0)DOMAINS.forEach(s=>{if(s.mix<1){s.mix=1;s.delay=0}});
    else if(!reduce&&ts>nextShuffle&&DOMAINS.every(s=>s.mix>=1)){shuffleDomains();nextShuffle=ts+11+Math.random()*7}
    updateColors(dt);
    const fk=fd<0?-1:slotOf(fd),relS=fd<0?[]:DOMAINS.map((_,i)=>i).filter(i=>relDom[fd].includes(DOMAINS[i].dom));
    if(fd!==prevFocus){syncKey(fd);prevFocus=fd}
    DOMAINS.forEach((d,k)=>{const tg=fk<0?1:(k===fk?1.5:(relS.includes(k)?.5:.14));f[k]+=(tg-f[k])*.1});
    const T=LENSES[lens].t;for(const k in LV)LV[k]+=(T[k]-LV[k])*.07;

    // map
    ctx.globalAlpha=1;ctx.drawImage(baseC,0,0,W,H);
    ctx.globalAlpha=LV.border;ctx.drawImage(borderC,0,0,W,H);ctx.globalAlpha=1;

    if(mouse.in){const g=ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,130);g.addColorStop(0,'rgba(44,197,192,.10)');g.addColorStop(1,'rgba(44,197,192,0)');ctx.fillStyle=g;ctx.fillRect(mouse.x-130,mouse.y-130,260,260)}

    // atlas labels
    if(LV.atlas>.02){ctx.textAlign='center';ctx.font=`500 ${W<820?7:9}px 'JetBrains Mono',monospace`;ctx.fillStyle=`rgba(190,210,230,${.7*LV.atlas})`;
      STATES.forEach(s=>{if(!s.n)return;ctx.fillText(s.n.toUpperCase(),toX(s.c[0]),toY(s.c[1]))})}

    // nodes update
    const amp=reduce?0:3.2,cx0=mapR.x+mapR.w/2,cy0=mapR.y+mapR.h/2;
    for(const n of nodes){const d=DOMAINS[n.k],hx=toX(n.sx),hy=toY(n.sy);
      if(!n.seen){if(reduce||ts>=n.delay){n.seen=true;n.x=reduce?hx:cx0;n.y=reduce?hy:cy0}else{n.vis=0;continue}}
      const am=amp*(n.edge?.3:1);
      let tx=hx+Math.sin(ts*n.fx+n.ph)*am,ty=hy+Math.cos(ts*n.fy+n.ph*1.3)*am;
      if(mouse.in){const dx=tx-mouse.x,dy=ty-mouse.y,dist=Math.hypot(dx,dy);if(dist<120&&dist>.1){const p=1-dist/120;tx+=dx/dist*p*p*22;ty+=dy/dist*p*p*22}}
      n.x+=(tx-n.x)*(reduce?1:.07);n.y+=(ty-n.y)*(reduce?1:.07);n.vis=reduce?1:Math.min(1,n.vis+.03);n.e=d.mix>=1?1:ease(cl(d.mix*1.7-n.wv*.7))}

    ctx.globalCompositeOperation='lighter';ctx.lineWidth=1;

    // corridors lens
    if(LV.corr>.02){
      ROUTES.forEach((r,i)=>{const ri=routeInfo(r);
        ctx.strokeStyle=`rgba(233,216,166,${.28*LV.corr})`;ctx.lineWidth=1.2;ctx.beginPath();ri.pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
        if(!reduce){const np=Math.max(3,Math.round(ri.L/70));for(let j=0;j<np;j++){const u=(ts*.09+j/np+i*.13)%1,[px,py]=atRoute(ri,u);ctx.globalAlpha=.9*LV.corr;ctx.drawImage(spriteW,px-8,py-8,16,16)}ctx.globalAlpha=1}});
      ctx.textAlign='center';ctx.font=`500 ${W<820?8:9.5}px 'JetBrains Mono',monospace`;
      for(const nm in HUBS){const x=toX(HUBS[nm][0]),y=toY(HUBS[nm][1]);ctx.globalAlpha=LV.corr;ctx.strokeStyle='rgba(233,216,166,.9)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,4+1.2*Math.sin(ts*2+x),0,6.283);ctx.stroke();
        ctx.fillStyle='rgba(239,230,207,.85)';ctx.fillText(nm.toUpperCase(),x,y-9)}
      ctx.globalAlpha=1}

    // mesh edges (same-domain tinted by its colour, cross-domain faint neutral)
    const mA=Math.min(LV.node*1.4,1);
    for(let k=0;k<DOMAINS.length;k++){ctx.strokeStyle=rgbaS(DOMAINS[k],.14*Math.min(f[k],1.2)*mA);ctx.lineWidth=1;ctx.beginPath();
      for(const [n,m] of EDGES_SAME[k]){if(n.vis<.5||m.vis<.5)continue;ctx.moveTo(n.x,n.y);ctx.lineTo(m.x,m.y)}ctx.stroke()}
    ctx.strokeStyle=`rgba(150,185,215,${(fk<0?.055:.02)*mA})`;ctx.lineWidth=1;ctx.beginPath();
    for(const [n,m] of EDGES_CROSS){if(n.vis<.5||m.vis<.5)continue;ctx.moveTo(n.x,n.y);ctx.lineTo(m.x,m.y)}ctx.stroke();
    // border chain: nodes sit on the real outline and are linked along it
    ctx.strokeStyle=`rgba(233,205,140,${.32*Math.min(LV.node*1.6,1)})`;ctx.lineWidth=1.1;ctx.beginPath();let first=true;
    for(const n of BORDER){if(n.vis<.3)continue;if(first){ctx.moveTo(n.x,n.y);first=false}else ctx.lineTo(n.x,n.y)}ctx.closePath();ctx.stroke();
    if(!reduce&&BORDER.length>3&&BORDER[0].vis>.5){const L=[0],nb=BORDER.length;for(let i=1;i<=nb;i++){const a=BORDER[i-1],b=BORDER[i%nb];L.push(L[i-1]+Math.hypot(b.x-a.x,b.y-a.y))}
      for(let j=0;j<2;j++){const dd=((ts*.03+j*.5)%1)*L[nb];let i=1;while(i<nb&&L[i]<dd)i++;const a=BORDER[i-1],b=BORDER[i%nb],u=(dd-L[i-1])/((L[i]-L[i-1])||1);
        ctx.globalAlpha=.9;ctx.drawImage(spriteW,a.x+(b.x-a.x)*u-9,a.y+(b.y-a.y)*u-9,18,18)}ctx.globalAlpha=1}

    // reports lens: anchors + spokes
    if(LV.rep>.02){DOMAINS.forEach((d,k)=>{const a=LV.rep*Math.min(f[k],1.2);
      ctx.strokeStyle=rgbaS(d,.22*a);ctx.lineWidth=.8;ctx.beginPath();
      d.nodes.slice(0,10).forEach(n=>{if(n.vis<.5)return;ctx.moveTo(d.cx,d.cy);ctx.lineTo(n.x,n.y)});ctx.stroke();
      ctx.save();ctx.translate(d.cx,d.cy);ctx.rotate(ts*.4);ctx.setLineDash([4,5]);ctx.strokeStyle=rgbaS(d,.85*a);ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,0,14,0,6.283);ctx.stroke();ctx.restore();
      glow(DOM[d.pdom].sprite,DOM[d.dom].sprite,ease(d.mix),d.cx,d.cy,26,Math.min(1,a));ctx.fillStyle='#fff';ctx.beginPath();ctx.rect(d.cx-3,d.cy-3,6,6);ctx.fill();ctx.globalAlpha=1})}

    // sanket lens: monthly ring + sweep
    if(LV.sank>.02){const cx=toX(450),cy=toY(480);ctx.lineWidth=1;
      [.30,.44,.58].forEach((r,i)=>{ctx.strokeStyle=`rgba(125,184,255,${(.16-.03*i)*LV.sank})`;ctx.beginPath();ctx.arc(cx,cy,M*r,0,6.283);ctx.stroke()});
      const a0=ts*.5;ctx.strokeStyle=`rgba(125,184,255,${.8*LV.sank})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,M*.44,a0,a0+.9);ctx.stroke();
      ctx.fillStyle=`rgba(125,184,255,${.85*LV.sank})`;ctx.textAlign='center';ctx.font=`500 ${W<820?8:9.5}px 'JetBrains Mono',monospace`;ctx.fillText('THIS MONTH’S ISSUE',cx,cy-M*.58-8)}

    // dependency threads
    for(const th of threads){if(th.na.vis<.8||th.nb.vis<.8)continue;const ls=LS[th.a*8+th.b];if(ls<.02)continue;
      const A=DOMAINS[th.a],Bd=DOMAINS[th.b],hot=fk>=0&&(th.a===fk||th.b===fk);
      const alpha=Math.min(.55,(fk<0?.085:(hot?.42:.018))*LV.thread)*ls;
      const mx=(th.na.x+th.nb.x)/2,my=(th.na.y+th.nb.y)/2,dx=th.nb.x-th.na.x,dy=th.nb.y-th.na.y,cx=mx-dy*th.bend,cy=my+dx*th.bend;
      const g=ctx.createLinearGradient(th.na.x,th.na.y,th.nb.x,th.nb.y);
      g.addColorStop(0,rgbaS(A,alpha));g.addColorStop(1,rgbaS(Bd,alpha));
      ctx.strokeStyle=g;ctx.lineWidth=hot||LV.thread>2?1.1:.8;ctx.beginPath();ctx.moveTo(th.na.x,th.na.y);ctx.quadraticCurveTo(cx,cy,th.nb.x,th.nb.y);ctx.stroke();
      if(!reduce&&(LV.thread>.6)&&ls>.3&&(fk<0||hot)){const reps=LV.thread>2?2:1;for(let j=0;j<reps;j++){const u=(ts*th.sp*(LV.thread>2?1.6:1)+th.off+j*.5)%1,[px,py]=qpt(th.na.x,th.na.y,cx,cy,th.nb.x,th.nb.y,u);glow(DOM[A.pdom].sprite,DOM[A.dom].sprite,ease(A.mix),px,py,9,(hot?.95:Math.min(.6,.45*LV.thread))*ls)}ctx.globalAlpha=1}}

    // nodes
    for(const n of nodes){if(n.vis<=0)continue;const d=DOMAINS[n.k],fa=Math.min(f[n.k],1.5);
      const pulse=n.live&&!reduce?1+.28*Math.sin(ts*2.2+n.ph):1,rec=n.recent?1.35:.25;
      const mul=LV.node*(1-LV.sank+LV.sank*rec),sz=n.size*pulse*(n===hoverNode?1.8:1)*(1+(n.recent?.5:0)*LV.sank);
      const base=(n.live?1:.45)*n.vis*mul;
      const s=sz*5.5;glow(DOM[d.pdom].sprite,DOM[d.dom].sprite,n.e,n.x,n.y,s,Math.min(1,.55*base*fa));
      ctx.globalAlpha=Math.min(1,.95*base*Math.min(fa,1));ctx.fillStyle=n.edge?'#F6E7B4':'#fff';ctx.beginPath();ctx.arc(n.x,n.y,sz*.55,0,6.283);ctx.fill();
      if(n.live&&!reduce&&fa>.6&&mul>.5){const p=(ts*.35+n.ph)%1;ctx.globalAlpha=(1-p)*.35*Math.min(fa,1)*n.vis*Math.min(mul,1);ctx.strokeStyle=d.col;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(n.x,n.y,sz*.6+p*12,0,6.283);ctx.stroke()}}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';

    raf=visible?requestAnimationFrame(frame):0;
  }
  const ro=new ResizeObserver(layout);ro.observe(bg);layout();window.addEventListener('resize',layout);
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(layout);
  const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible&&!raf&&!dead){lastNow=performance.now();raf=requestAnimationFrame(frame)}});io.observe(bg);
  raf=requestAnimationFrame(frame);
  return()=>{dead=true;visible=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();window.removeEventListener('pointermove',onMove);window.removeEventListener('resize',layout);cv.remove();ui.textContent=''};
}
