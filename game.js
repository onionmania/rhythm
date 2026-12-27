{
const $=s=>document.querySelector(s),TAU=Math.PI*2,clamp=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const STAR='<path d="M12 1.6c.5 0 .9.3 1.1.8l2.4 5 5.4.7c1 .1 1.4 1.3.7 2l-4 3.8 1 5.4c.2 1-.8 1.7-1.7 1.3L12 18l-4.9 2.6c-.9.4-1.900-.3-1.700-1.300l1-5.400-4-3.800c-.7-.7-.3-1.900.7-2l5.400-.700 2.400-5c.2-.5.6-.800 1.100-.800z"/>';
const star=o=>`<svg viewBox="0 0 24 24"${o?' class="on"':''}>${STAR}</svg>`;
/* 노래마다 여행지 하나. lv: 노래 자체의 촘촘한 정도(0~2) */
const N=KJ_SONGS.length,parse=s=>{let b=0;return s.split(/\s+/).map(t=>{const [n,d]=t.split('/');const o={n,b,d:+d};b+=+d;return o})};
const S=KJ_SONGS.map((song,i)=>{const p=parse(song.mel),e=p[p.length-1],q=p.filter(n=>n.n!=='R').length/((e.b+e.d)*60/song.bpm);return {i,song,d:KJ_DEST[i],nps:q,lv:q<1.55?0:q<2.25?1:2}});
/* 난이도: 같은 노래도 건반 수, 노트 촘촘함, 내려오는 빠르기, 노트 종류가 달라짐 */
const DIFF={e:{name:'쉬움',lanes:l=>l?3:2,gap:[.92,.56,.5],gk:[1,1,1],travel:2.45,win:.32,holds:false,dbl:[0,0,0]},
 h:{name:'어려움',lanes:l=>4+l,gap:[.4,.3,.24],gk:[1.25,1.1,1],travel:1.6,win:.2,holds:true,dbl:[8,8,4]}};
const SPEEDS=[{name:'느리게',tempo:.82},{name:'보통',tempo:1},{name:'빠르게',tempo:1.14}];
const lanesOf=(i,k)=>DIFF[k||save.diff].lanes(S[i].lv);
const COL=['#2fdcff','#ff4f9a','#ffc62e','#54ea86','#a67bff','#ff8a34'],LC={2:[0,1],3:[0,2,1],4:[0,1,2,3],5:[0,1,2,3,4],6:[0,3,2,5,1,4]};
const KEYS={2:['f','j'],3:['f',' ','j'],4:['d','f','j','k'],5:['d','f',' ','j','k'],6:['s','d','f','j','k','l']};

/* ---------- 저장 (예전 단계 기록은 줄 수에 맞는 난이도로 옮김) ---------- */
const KEY='kungjjak-space-v3',zero=()=>({e:Array(N).fill(0),h:Array(N).fill(0)});let save={best:zero(),score:zero(),speed:1,diff:'e',loc:-1,sel:40,cat:'all',sync:0};
try{const s=JSON.parse(localStorage.getItem(KEY)),o=s?null:JSON.parse(localStorage.getItem('kungjjak-space-v2')),v=s||o?null:JSON.parse(localStorage.getItem('kungjjak-space-v1')),num=(x,m)=>clamp(+x||0,0,m);
 if(s&&s.best){for(const k of ['e','h'])for(let i=0;i<N;i++){save.best[k][i]=num((s.best[k]||[])[i],3);save.score[k][i]=num((s.score&&s.score[k]||[])[i],1e6)}for(const k of ['speed','loc','sel'])if(Number.isInteger(s[k]))save[k]=s[k];if(DIFF[s.diff])save.diff=s.diff;save.sync=clamp(+s.sync||0,-.3,.3);if(typeof s.cat==='string')save.cat=s.cat}
 else if(o&&Array.isArray(o.best)){for(let i=0;i<40;i++)save.best[i<10?'e':'h'][i]=num(o.best[i],3);if(SPEEDS[o.speed])save.speed=o.speed}
 else if(v&&Array.isArray(v.best)){KJ_SONGS.forEach((g,i)=>{if(g.old>=0)save.best[i<10?'e':'h'][i]=num(v.best[g.old],3)});if(SPEEDS[v.speed])save.speed=v.speed}}catch(e){}
if(!SPEEDS[save.speed])save.speed=1;if(!S[save.sel])save.sel=40;if(!S[save.loc])save.loc=-1;
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
let auto=false;

/* ---------- 소리 ---------- */
let ac=null,bus;
function audio(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C();bus=Snd.chain(ac)}if(ac.state!=='running')ac.resume().catch(()=>{});return ac}
const sfx=(i,m,v,d=.6,o=0)=>{if(ac)Snd.note(ac,bus,i,m,ac.currentTime+o,d,v)};
const click=()=>{if(audio())sfx('box',84,.3,.3)},boop=()=>sfx('pizz',45,.4,.3),chime=k=>[72,76,79,84].slice(0,2+k).forEach((m,j)=>sfx('bell',m+k*2,.22,1.2,j*.08));
function whoosh(){if(!ac)return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();const n=ac.createBuffer(1,ac.sampleRate*2.4|0,ac.sampleRate),d=n.getChannelData(0);let y=0;for(let i=0;i<d.length;i++){y+=((Math.random()*2-1)-y)*.4;d[i]=y}s.buffer=n;f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(160,t);f.frequency.exponentialRampToValueAtTime(1500,t+1.3);f.frequency.exponentialRampToValueAtTime(260,t+2.3);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.7);g.gain.exponentialRampToValueAtTime(.0001,t+2.35);s.connect(f);f.connect(g);g.connect(bus);s.start(t)}

/* ---------- 불꽃 그림 ---------- */
{const c=document.createElement('canvas');c.width=130;c.height=300;const x=c.getContext('2d');x.globalCompositeOperation='lighter';const blob=(y,r,k,a)=>{const g=x.createRadialGradient(65,y,0,65,y,r);g.addColorStop(0,`rgba(${k},${a})`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(0,0,130,300)};
 for(let i=0;i<60;i++){const t=i/59,y=20+t*250,w=Math.sin(Math.PI*Math.pow(1-t,.62))*46+6;blob(y,w*1.25,'255,70,30',.055*(1-t*.6));blob(y*.82+4,w*.82,'255,170,50',.07*(1-t*.8));blob(y*.55+8,w*.5,'255,250,220',.10*(1-t))}
 const u=c.toDataURL();document.querySelectorAll('[data-flame]').forEach(i=>i.src=u);window.__flame=u}

/* ---------- 화면 바꾸기 ---------- */
let mode='home',run=null;
function show(id){mode=id;document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));if(id==='pick')drawPick();if(id!=='play'){$('#arr').classList.remove('on')}}

/* ---------- 노래 고르기 ---------- */
const CATS=[['x','캐럴'],['k','동요'],['c','클래식'],['f','민요'],['n','새 노래']];if(save.cat!=='all'&&!CATS.some(c=>c[0]===save.cat))save.cat='all';
const byLv=(a,b)=>S[a].lv-S[b].lv||(b>39)-(a>39)||a-b,inCat=c=>S.filter(s=>s.song.cat.includes(c)).map(s=>s.i).sort(byLv),mainCat=c=>S.filter(s=>s.song.cat.split('').sort((a,b)=>'xkcfn'.indexOf(a)-'xkcfn'.indexOf(b))[0]===c).map(s=>s.i).sort(byLv);
const groups=()=>save.cat==='all'?CATS.map(([c,n])=>[n,mainCat(c)]):[['',inCat(save.cat)]],order=()=>groups().flatMap(g=>g[1]);
const bars=n=>`<span class="ln">${LC[n].map(k=>`<u style="color:${COL[k]}"></u>`).join('')}</span>`,stars=b=>`<span class="st">${[0,1,2].map(k=>star(k<b)).join('')}</span>`;
function drawPick(keep){
 const df=save.diff,L=$('#list');$('#tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===df));
 $('#starCnt').innerHTML=`<span class="st">${star(1)}</span>${save.best[df].reduce((a,b)=>a+b,0)}`;
 $('#chips').innerHTML=[['all','전체'],...CATS].map(([c,n])=>`<button data-k="${c}" aria-pressed="${c===save.cat}">${n}</button>`).join('');
 $('#seg').innerHTML=SPEEDS.map((s,i)=>`<button data-s="${i}" aria-pressed="${i===save.speed}">${s.name}</button>`).join('');
 const o=order();if(!o.includes(save.sel))save.sel=o[0];const old=L.scrollTop;
 L.innerHTML=groups().map(([n,a])=>(n?`<h3>${n} <small>${a.length}곡</small></h3>`:'')+a.map(i=>{const s=S[i];return `<button class="sg" data-c="${i}" aria-pressed="${i===save.sel}" aria-label="${s.song.name}, ${s.d.n}, 건반 ${lanesOf(i)}개"><img src="img/t${i+1}.webp" loading="lazy" alt=""><span class="tx"><b>${s.song.name}</b><i>${s.d.n}</i></span><span class="rt">${stars(save.best[df][i])}${bars(lanesOf(i))}</span></button>`}).join('')).join('');
 if(keep)L.scrollTop=old;else{const b=L.querySelector('[aria-pressed=true]');if(b)L.scrollTop=b.offsetTop-L.offsetTop-L.clientHeight*.3}drawHero()}
function drawHero(){const s=S[save.sel],k=save.diff,sc=save.score[k][s.i];$('#hN').textContent=s.song.name;$('#hD').textContent=s.d.n;$('#hB').innerHTML=`${bars(lanesOf(s.i))}<span>건반 ${lanesOf(s.i)}개</span>`;$('#hS').innerHTML=stars(save.best[k][s.i])+(sc?`<span>${sc}점</span>`:'');Sky.need(s.d);Sky.load(`bg/bg${KJ_CH[s.d.ch].bg}.jpg`)}
/* 고른 노래 앞부분 들려주기 */
let pv=null;function hush(){if(!pv)return;const g=pv;pv=null;try{g.gain.cancelScheduledValues(ac.currentTime);g.gain.setTargetAtTime(0,ac.currentTime,.05)}catch(e){}setTimeout(()=>{try{g.disconnect()}catch(e){}},350)}
function listen(i){hush();if(!audio())return;const s=S[i].song,spb=60/(s.bpm*SPEEDS[save.speed].tempo),n=parse(s.mel),e=n[n.length-1],first=n.find(x=>x.n!=='R').b,off=first*spb,g=ac.createGain(),t0=ac.currentTime+.12-off,T=11;g.gain.setValueAtTime(1.25,ac.currentTime);g.gain.setValueAtTime(1.25,ac.currentTime+T-2);g.gain.linearRampToValueAtTime(0,ac.currentTime+T);g.connect(bus);pv=g;
 for(const v of Snd.plan(s,spb,n,e.b+e.d)){if(v[0]<off-.01)continue;if(v[0]>off+T)break;if(v[2])Snd.note(ac,g,v[1],v[2],t0+v[0],v[3],v[4]);else Snd.drum(ac,g,v[1],t0+v[0],v[4])}
 setTimeout(()=>{if(pv===g)hush()},T*1000+200)}
function choose(i){save.sel=i;store();$('#list').querySelectorAll('.sg').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===i));drawHero();listen(i)}

/* ---------- 게임판 그림 (한 번 그려 두고 계속 씀) ---------- */
const cv=$('#cv'),ctx=cv.getContext('2d');let W=0,H=0,dpr=1,G=null,ART={};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgba=(h,a)=>`rgba(${typeof h==='string'?rgb(h):h},${a})`,lite2=h=>rgb(h).map(v=>Math.round(mix(v,255,.65))),lite=(h,k)=>`rgb(${rgb(h).map(v=>Math.round(mix(v,255,k)))})`,dark=(h,k)=>`rgb(${rgb(h).map((v,i)=>Math.round(mix(v,[8,8,40][i],k)))})`;
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const pill=(x,X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r==null?h/2:r)};
function mkNote(col,w,h){const P=h*.9,c=cnv(w+P*2,h+P*2),x=c.getContext('2d');x.translate(P,P);
 x.shadowColor=col;x.shadowBlur=P*.72;x.fillStyle=col;pill(x,2,2,w-4,h-4);x.fill();x.shadowBlur=P*.3;x.fill();x.shadowBlur=0;
 let g=x.createLinearGradient(0,0,0,h);[[0,'#ffffff'],[.16,'#dfe8ff'],[.44,'#8d9bc8'],[.5,'#5d6a99'],[.56,'#c9d5f5'],[.84,'#f4f7ff'],[1,'#7f8cb8']].forEach(s=>g.addColorStop(...s));x.fillStyle=g;pill(x,0,0,w,h);x.fill();
 const b=h*.13;x.fillStyle='#0a0b24';pill(x,b,b,w-b*2,h-b*2);x.fill();const e=b+h*.045,W2=w-e*2,H2=h-e*2;
 g=x.createLinearGradient(0,e,0,e+H2);g.addColorStop(0,lite(col,.35));g.addColorStop(.42,col);g.addColorStop(.72,dark(col,.42));g.addColorStop(1,dark(col,.18));x.fillStyle=g;pill(x,e,e,W2,H2);x.fill();
 x.save();pill(x,e,e,W2,H2);x.clip();g=x.createRadialGradient(w/2,h*.98,0,w/2,h*.98,w*.42);g.addColorStop(0,lite(col,.75));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(0,0,w,h);
 g=x.createLinearGradient(0,e,0,e+H2*.5);g.addColorStop(0,'rgba(255,255,255,.92)');g.addColorStop(1,'rgba(255,255,255,.12)');x.fillStyle=g;pill(x,e+H2*.18,e+H2*.05,W2-H2*.36,H2*.42);x.fill();
 for(const s of [0,1]){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(s?w-e-H2*.32:e+H2*.32,h*.62,H2*.07,H2*.2,0,0,TAU);x.fill()}x.restore();
 x.lineCap='round';x.lineJoin='round';for(const [o,a] of [[-.10,1],[.12,.65]]){const m=h*(.5+o),q=h*.17;x.strokeStyle='rgba(10,12,50,.5)';x.lineWidth=h*.115;x.beginPath();x.moveTo(w/2-q,m-q*.42);x.lineTo(w/2,m+q*.42);x.lineTo(w/2+q,m-q*.42);x.stroke();x.strokeStyle=`rgba(255,255,255,${a})`;x.lineWidth=h*.07;x.stroke()}
 return {c,P,w,h}}
function glow(col,n=128,k=1){const c=cnv(n,n),x=c.getContext('2d'),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.14*k,lite(col,.65));g.addColorStop(.42*k,rgba(col,.38));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(0,0,n,n);return c}
function spark(col){const n=96,c=cnv(n,n),x=c.getContext('2d');x.globalCompositeOperation='lighter';x.drawImage(glow(col,n,.6),0,0);x.fillStyle='#fff';x.beginPath();for(let i=0;i<8;i++){const r=i%2?n*.055:n*.46,a=i*Math.PI/4;x.lineTo(n/2+Math.cos(a)*r,n/2+Math.sin(a)*r)}x.closePath();x.shadowColor=col;x.shadowBlur=12;x.fill();return c}
function mkDeck(L){ // 금속 조종판
 const c=cnv(W*dpr,(H-G.deck)*dpr),x=c.getContext('2d');x.scale(dpr,dpr);const h=H-G.deck,lw=G.bw/L,x0=G.cx-G.bw/2;
 let g=x.createLinearGradient(0,0,0,h);[[0,'#8d9bd0'],[.018,'#4a5790'],[.05,'#2c3668'],[.30,'#1b2250'],[.62,'#121739'],[1,'#080a20']].forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fillRect(0,0,W,h);
 for(let i=0;i<260;i++){x.fillStyle=`rgba(${Math.random()<.5?'200,215,255':'0,0,20'},${Math.random()*.035})`;x.fillRect(Math.random()*W-60,Math.random()*h,60+Math.random()*200,1)}
 x.fillStyle='rgba(235,243,255,.85)';x.fillRect(0,0,W,1.4);
 LC[L].forEach((k,l)=>{const col=COL[k],X=x0+lw*l,sw=lw*.86,sh=G.nh*1.22,sx=X+(lw-sw)/2,sy=G.hitY-G.deck-sh/2;
  // 노트가 들어가는 홈
  g=x.createLinearGradient(0,sy-3,0,sy+sh+3);g.addColorStop(0,'#5f6da6');g.addColorStop(.5,'#c9d6ff');g.addColorStop(1,'#eaf0ff');x.fillStyle=g;pill(x,sx-2.5,sy-2.5,sw+5,sh+5);x.fill();x.fillStyle='#05061a';pill(x,sx,sy,sw,sh);x.fill();x.save();pill(x,sx,sy,sw,sh);x.clip();g=x.createLinearGradient(0,sy,0,sy+sh);g.addColorStop(0,'rgba(0,0,10,.9)');g.addColorStop(1,rgba(col,.55));x.fillStyle=g;x.fillRect(sx,sy,sw,sh);x.restore();x.strokeStyle=col;x.lineWidth=2;x.shadowColor=col;x.shadowBlur=9;pill(x,sx+3,sy+3,sw-6,sh-6);x.stroke();x.stroke();x.shadowBlur=0;
  drawKey(x,X+4,G.key-G.deck,lw-8,G.keyH,col,0)});
 return c}
function drawKey(x,X,Y,w,h,col,on){const r=Math.min(20,w*.26);if(on){x.shadowColor=col;x.shadowBlur=24}
 let g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,'#dfe7ff');g.addColorStop(.5,'#6b78ab');g.addColorStop(1,'#2a3364');x.fillStyle=g;pill(x,X,Y,w,h,r);x.fill();x.shadowBlur=0;x.fillStyle='#070920';pill(x,X+2,Y+2,w-4,h-4,r-2);x.fill();
 const y=Y+3+(on?2:0),hh=h-7;g=x.createLinearGradient(0,y,0,y+hh);if(on){g.addColorStop(0,lite(col,.7));g.addColorStop(.5,col);g.addColorStop(1,lite(col,.25))}else{g.addColorStop(0,dark(col,.48));g.addColorStop(.5,dark(col,.74));g.addColorStop(1,dark(col,.40))}x.fillStyle=g;pill(x,X+4,y,w-8,hh,r-3);x.fill();
 x.save();pill(x,X+4,y,w-8,hh,r-3);x.clip();g=x.createRadialGradient(X+w/2,y+hh,0,X+w/2,y+hh,w*.75);g.addColorStop(0,rgba(col,on?.9:.62));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(X,y,w,hh);g=x.createLinearGradient(0,y,0,y+hh*.46);g.addColorStop(0,`rgba(255,255,255,${on?.75:.40})`);g.addColorStop(1,'rgba(255,255,255,.03)');x.fillStyle=g;pill(x,X+8,y+3,w-16,hh*.42,r-7>0?r-7:3);x.fill();x.restore();
 x.strokeStyle=on?'#fff':lite(col,.35);x.lineWidth=1.4;pill(x,X+4,y,w-8,hh,r-3);x.stroke()}
function build(L){dpr=Math.min(2.5,window.devicePixelRatio||1);const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr|0;cv.height=H*dpr|0;
 const bw=Math.min(W*.97,600),lw=bw/L,nh=clamp(lw*.36,22,42),sb=parseFloat(getComputedStyle($('#home')).paddingBottom)-16||0,hitY=H-Math.max(118,Math.min(H*.185,176))-sb;
 G={topY:H*.315,hitY,bw,tw:bw*.13,cx:W/2,nh,deck:hitY-nh*.62-9,key:hitY+nh*.62+13};G.keyH=H-sb-G.key-12;
 ART={n:LC[L].map(k=>mkNote(COL[k],lw*.86*dpr,nh*dpr)),gl:LC[L].map(k=>glow(COL[k])),sp:LC[L].map(k=>spark(COL[k])),w:glow('#cfe4ff'),fl:glow('#ff8a3a'),deck:null};ART.deck=mkDeck(L);
 ART.key=LC[L].map(k=>{const c=cnv((lw+40)*dpr,(G.keyH+40)*dpr),x=c.getContext('2d');x.scale(dpr,dpr);drawKey(x,24,20,lw-8,G.keyH,COL[k],1);return c})}
const rkB=new Image();rkB.src='img/rk_back.webp';

/* ---------- 노래 시작 ---------- */
/* 지금 귀에 들리는 노래 시각. 오디오 시계는 뚝뚝 끊겨 움직이고 지연 값도 흔들려서, 매끄러운 화면 시계에 천천히 맞춰 씀 */
const lat=()=>Math.min(.4,(ac.outputLatency||0)+(ac.baseLatency||0)),CK={o:0,l:0,n:0};
function follow(){if(!ac)return;if(ac.state!=='running'){CK.n=0;return}const d=ac.currentTime-performance.now()/1000,l=lat();if(!CK.n||Math.abs(d-CK.o)>.09){CK.o=d;CK.n=1;CK.l=CK.l||l}else{CK.n++;const k=Math.max(.012,1/CK.n);CK.o+=(d-CK.o)*k}CK.l+=(l-CK.l)*(CK.n<30?.2:.02)}
const rawClock=ts=>{if(!CK.n||ac.state!=='running')return ac.currentTime-(CK.l||lat());const p=performance.now(),q=ts>0&&p-ts>=0&&p-ts<250?ts:p;return q/1000+CK.o-CK.l},clock=ts=>rawClock(ts)-save.sync;
async function start(ci,quick,demo){
 if(!audio())return;follow();hush();auto=!!demo;const D=DIFF[save.diff],lv=S[ci].lv,vs=save.speed,tempo=SPEEDS[vs].tempo,st={...S[ci],lanes:D.lanes(lv),holds:D.holds,dbl:D.dbl[lv]},song=st.song,sp={travel:D.travel/Math.sqrt(tempo),win:D.win},spb=60/(song.bpm*tempo),L=st.lanes,from=save.loc===ci?-1:save.loc,prev=from<0?KJ_EARTH:S[from].d;
 save.sel=ci;const my=start.id=(start.id||0)+1;run=null;show('play');$('#play').classList.remove('fin');$('#combo').innerHTML='';$('#arr').classList.remove('on');$('#cd').innerHTML='';build(L);scene={st,prev,t:0,r:0,wait:1};
 $('#sname').textContent=song.name;$('#score').textContent='0';$('#gst').innerHTML=star()+star()+star();$('#jA').src=`img/t${from+1}.webp`;$('#jB').src=`img/t${ci+1}.webp`;$('#pbadge').classList.toggle('on',auto);setBar(0);
 await Promise.race([Promise.all([Sky.need(st.d),Sky.need(prev),Sky.load(`bg/bg${KJ_CH[st.d.ch].bg}.jpg`)]),new Promise(r=>setTimeout(r,4000))]);if(my!==start.id||mode!=='play')return;
 const notes=parse(song.mel),beats=Math.round((notes[notes.length-1].b+notes[notes.length-1].d)*1e3)/1e3;
 // 박자에 맞는 자리부터 골라서 누를 노트를 정함
 const need=D.gap[vs]*D.gk[lv],tri=song.cu===3,g=(tri?[.5,1,1.5,3,6]:[.25,.5,1,2,4]).find(x=>x*spb>=need*.97)||4,ong=b=>Math.abs(b/g-Math.round(b/g))<.02;
 const pl=notes.filter(n=>n.n!=='R'),tg=[];let last=-99;pl.forEach((n,k)=>{if(n.b-last<g-.02)return;if(!ong(n.b)){const nx=pl.slice(k+1).find(m=>ong(m.b));if(nx&&nx.b-n.b<g-.02)return}n.tg=1;tg.push(n);last=n.b});
 const t0=ac.currentTime+.25+Math.max(3*spb,sp.travel)+(quick?.3:1.7);
 const out=ac.createGain();out.connect(bus);const plan=Snd.plan(song,spb,notes,beats);for(let i=3;i>=1;i--)Snd.note(ac,out,'box',i===1?91:86,t0-i*spb,.3,.34);
 const ms=tg.map(n=>Snd.midi(n.n)),ps=[...new Set(ms)].sort((a,b)=>a-b),lane=lanesFor(ms,ps,L),busy=Array(L).fill(-9),T=[];
 tg.forEach((n,k)=>{const t=t0+n.b*spb,m=Snd.midi(n.n),nb=k+1<tg.length?tg[k+1].b:beats,hold=st.holds&&n.d*spb>=.8&&(nb-n.b)*spb>=.95;
  let l=lane.get(m);if(lane.alt&&lane.alt.has(m)){const a=lane.alt.get(m);if(a.k++&1)l=a.to}if(busy[l]>t)for(let d=1;d<L;d++){if(l-d>=0&&busy[l-d]<=t){l-=d;break}if(l+d<L&&busy[l+d]<=t){l+=d;break}}
  const end=hold?t+Math.min(n.d*spb-.28,(nb-n.b)*spb-.4):t;busy[l]=end+.08;T.push({t,end,hold,l,m,st:0,dur:n.d*spb});
  if(st.dbl&&!hold&&n.b%(tri?st.dbl*.75:st.dbl)<.01&&(nb-n.b)>=g-.01){const l2=(l+(L>>1))%L;if(busy[l2]<=t){busy[l2]=t+.08;T.push({t,end:t,l:l2,m:m-12,st:0,dur:n.d*spb,two:1})}}});
 run={ci,df:save.diff,auto,st,song,sp,spb,t0,out,plan,pi:0,mi:0,T,L,score:0,max:T.reduce((a,n)=>a+100+(n.hold?50:0),0),combo:0,maxc:0,cnt:[0,0,0,0],over:t0+beats*spb,lit:0,cd:'',down:Array(L).fill(0),flash:Array(L).fill(-9),fx:[],ptrs:new Map(),tv:0,boost:0,sway:0,t00:clock(),done:0};
 scene.wait=0;if(!quick)whoosh();
}
/* 음 높이 순서는 지키면서 줄마다 고르게 나눔 */
function lanesFor(ms,ps,L){const cnt=ps.map(p=>ms.filter(m=>m===p).length),K=ps.length;if(K<=L){const o=new Map(ps.map((p,i)=>[p,K>1?Math.round(i/(K-1)*(L-1)):0])),used=new Set(o.values());o.alt=new Map();for(let l=0;l<L;l++)if(!used.has(l)){const c=ps.map((p,i)=>[p,cnt[i]]).filter(([p])=>Math.abs(o.get(p)-l)===1&&!o.alt.has(p)).sort((a,b)=>b[1]-a[1])[0];if(c)o.alt.set(c[0],{to:l,k:0})}return o}const tot=ms.length,ideal=tot/L,D=Array.from({length:L+1},()=>Array(K+1).fill(1e18)),B=D.map(r=>r.slice());D[0][0]=0;for(let l=1;l<=L;l++)for(let k=l;k<=K;k++){let s=0;for(let j=k;j>=l;j--){s+=cnt[j-1];const c=D[l-1][j-1]+(s-ideal)**2;if(c<D[l][k]){D[l][k]=c;B[l][k]=j-1}}}const o=new Map();for(let l=L,k=K;l>0;l--){for(let j=B[l][k];j<k;j++)o.set(ps[j],l-1);k=B[l][k]}return o}
let scene=null;const setBar=p=>{$('#jI').style.width=p*100+'%';$('#jR').style.left=p*100+'%'};
/* 앞으로 0.4초 안에 울릴 소리만 예약 */
function feed(R){const lim=ac.currentTime+.42-R.t0;while(R.pi<R.plan.length&&R.plan[R.pi][0]<lim){const e=R.plan[R.pi++],t=R.t0+e[0];if(t<ac.currentTime-.12)continue;if(e[2])Snd.note(ac,R.out,e[1],e[2],t,e[3],e[4]);else Snd.drum(ac,R.out,e[1],t,e[4])}
 // 멜로디도 제 박자에 미리 예약. 누르면 그대로 울리고, 놓치면 작아짐
 while(R.mi<R.T.length&&R.T[R.mi].t-R.t0<lim){const n=R.T[R.mi++];if(n.t<ac.currentTime-.12)continue;n.g=ac.createGain();n.g.connect(R.out);Snd.hit(ac,n.g,R.song.st,n.m,n.t,n.hold?n.end-n.t+.25:Math.min(n.dur,1.2),n.two?.55:1)}}
const vol=(n,v,s)=>{if(n.g)n.g.gain.setTargetAtTime(v,ac.currentTime,s)};

/* ---------- 게임판 그리기 ---------- */
const K=2,S0=1/(1+K),persp=p=>(1/(1+K*(1-p))-S0)/(1-S0),pAt=(R,t,now)=>1-(t-now)/R.sp.travel;
const bx=s=>G.tw+(G.bw-G.tw)*s,yAt=s=>G.topY+(G.hitY-G.topY)*s,lx=(s,l,L)=>G.cx-bx(s)/2+bx(s)*l/L;
function draw(R,now,al){
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);const L=R.L,C=LC[L].map(k=>COL[k]),lw=G.bw/L;
 if(R.st.song.cat.includes('x'))snow(now,R);
 drawRocket(R,now);
 if(al<=0)return;ctx.globalAlpha=al;
 const low=G.deck+4,sl=(low-G.topY)/(G.hitY-G.topY);
 // 유리 길
 let g=ctx.createLinearGradient(0,G.topY,0,low);g.addColorStop(0,'rgba(8,10,34,0)');g.addColorStop(.10,'rgba(8,10,34,.50)');g.addColorStop(.5,'rgba(8,10,36,.80)');g.addColorStop(1,'rgba(9,11,40,.92)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(lx(0,0,L),G.topY);ctx.lineTo(lx(0,L,L),G.topY);ctx.lineTo(lx(sl,L,L),low);ctx.lineTo(lx(sl,0,L),low);ctx.fill();
 for(let l=0;l<L;l++){const a=now-R.flash[l],on=R.down[l]>0,k=on?1:a<.28?1-a/.28:0;ctx.fillStyle=(g=ctx.createLinearGradient(0,G.topY,0,low),g.addColorStop(0,rgba(C[l],0)),g.addColorStop(.55,rgba(C[l],.05+.16*k)),g.addColorStop(1,rgba(C[l],.15+.5*k)),g);ctx.beginPath();ctx.moveTo(lx(0,l,L),G.topY);ctx.lineTo(lx(0,l+1,L),G.topY);ctx.lineTo(lx(sl,l+1,L),low);ctx.lineTo(lx(sl,l,L),low);ctx.fill()}
 // 박자마다 흐르는 빛 띠
 const b0=Math.ceil((now-R.t0)/R.spb-.5);for(let b=b0;b<b0+9;b++){const p=pAt(R,R.t0+b*R.spb,now);if(p<.02||p>1)continue;const s=persp(p),y=yAt(s),str=b%(R.song.cu===3?3:4)===0;ctx.strokeStyle=`rgba(185,212,255,${(str?.36:.12)*Math.min(1,s*3)})`;ctx.lineWidth=(str?2:1)*(.4+s);ctx.beginPath();ctx.moveTo(lx(s,0,L),y);ctx.lineTo(lx(s,L,L),y);ctx.stroke()}
 for(let k=1;k<L;k++){g=ctx.createLinearGradient(0,G.topY,0,low);g.addColorStop(0,'rgba(170,195,255,0)');g.addColorStop(1,'rgba(185,205,255,.42)');ctx.strokeStyle=g;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(lx(0,k,L),G.topY);ctx.lineTo(lx(sl,k,L),low);ctx.stroke()}
 // 양옆 네온 난간과 달리는 불빛
 ctx.globalCompositeOperation='lighter';for(const e of [0,1]){const c=e?C[L-1]:C[0],d=e?1:-1,X0=lx(0,e*L,L),X1=lx(sl,e*L,L);for(const [w,a] of [[13,.10],[6,.28],[2.2,.95]]){g=ctx.createLinearGradient(0,G.topY,0,low);g.addColorStop(0,rgba(c,0));g.addColorStop(.25,rgba(c,a*.6));g.addColorStop(1,a>.9?lite(c,.55):rgba(c,a));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X0,G.topY);ctx.lineTo(X1-w/2,low);ctx.lineTo(X1+w/2,low);ctx.fill()}
  for(let i=0;i<7;i++){const p=((now*.62+i/7)%1),s=persp(p);if(s>sl)continue;const z=5+22*s;ctx.globalAlpha=al*Math.min(1,s*4)*.9;ctx.drawImage(ART.w,lx(s,e*L,L)-z/2,yAt(s)-z/2,z,z)}ctx.globalAlpha=al}
 ctx.globalCompositeOperation='source-over';
 // 조종판
 ctx.drawImage(ART.deck,0,G.deck,W,H-G.deck);
 for(let l=0;l<L;l++)if(R.down[l]>0)ctx.drawImage(ART.key[l],G.cx-G.bw/2+lw*l-20,G.key-20,lw+40,G.keyH+40);
 // 노트
 for(let i=R.T.length-1;i>=0;i--){const n=R.T[i];if(n.st>=2)continue;const p=n.st===1?1:pAt(R,n.t,now);if(p<0)continue;
  if(n.hold){const pe=clamp(pAt(R,n.end,now),0,1),pa=Math.min(1,p);if(pa>pe){const sa=persp(pa),sb=persp(pe),ya=yAt(sa),yb=yAt(sb),f=(s,q)=>lx(s,n.l+.5,L)+bx(s)/L*q,on=n.st===1;
    const q=(w,fill)=>{ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(f(sa,-w),ya);ctx.lineTo(f(sa,w),ya);ctx.lineTo(f(sb,w),yb);ctx.lineTo(f(sb,-w),yb);ctx.fill()};const c=C[n.l];ctx.globalCompositeOperation='lighter';for(const w of [.43,.37,.31,.25,.19])q(w,rgba(c,on?.15:.085));q(.055,rgba(lite2(c),on?.95:.7));
    for(let k=0;k<4;k++){const u=((now*1.3+k/4)%1),s=persp(mix(pe,pa,u)),z=bx(s)/L*.9;ctx.globalAlpha=al*.55;ctx.drawImage(ART.gl[n.l],f(s,0)-z/2,yAt(s)-z/2,z,z)}ctx.globalAlpha=al;ctx.globalCompositeOperation='source-over';spr(n.l,sb,L,.72,al)}
   if(n.st===1){const z=lw*1.25*(1+.08*Math.sin(now*30));ctx.globalCompositeOperation='lighter';ctx.drawImage(ART.gl[n.l],G.cx-G.bw/2+lw*(n.l+.5)-z/2,G.hitY-z/2,z,z);ctx.globalCompositeOperation='source-over'}}
  if(n.st===1)continue;const over=p>1?clamp(1-(p-1)/(R.sp.win/R.sp.travel),0,1):1;const s=persp(Math.min(1.08,p));if(n.two)link(R,n,s,L);spr(n.l,s,L,1,al*over*Math.min(1,p*9))}
 // 맞혔을 때 빛
 ctx.globalCompositeOperation='lighter';R.fx=R.fx.filter(f=>now-f.t<f.life);
 for(const f of R.fx){const a=(now-f.t)/f.life;if(a<0)continue;const X=G.cx-G.bw/2+lw*(f.l+.5);
  if(f.k==='beam'){g=ctx.createLinearGradient(0,G.hitY,0,G.hitY-H*.34);g.addColorStop(0,rgba(C[f.l],.75*(1-a)));g.addColorStop(1,rgba(C[f.l],0));ctx.fillStyle=g;const w=lw*.42*(1-a*.5);ctx.beginPath();ctx.moveTo(X-w,G.hitY);ctx.lineTo(X+w,G.hitY);const xt=mix(X,G.cx,.42);ctx.lineTo(xt+w*.6,G.hitY-H*.34);ctx.lineTo(xt-w*.6,G.hitY-H*.34);ctx.fill()}
  else if(f.k==='flare'){const z=lw*(1.3+a*1.5)*f.s;ctx.globalAlpha=1-a;ctx.drawImage(ART.gl[f.l],X-z/2,G.hitY-z/2,z,z);const q=lw*2.2*f.s*(1-a*.3);ctx.drawImage(ART.w,X-q/2,G.hitY-q*.07,q,q*.14)}
  else if(f.k==='ring'){ctx.globalAlpha=1;ctx.strokeStyle=rgba(f.w?'#ffffff':C[f.l],(1-a)*.9);ctx.lineWidth=5*(1-a)+.8;ctx.beginPath();ctx.ellipse(X,G.hitY,lw*(.42+a*.75)*f.s,G.nh*(.5+a*1.3)*f.s,0,0,TAU);ctx.stroke()}
  else{const z=f.r*(1-a*.65);ctx.globalAlpha=(1-a)*(1-a*.2);const px=X+f.vx*a,py=G.hitY+f.vy*a+230*a*a;ctx.save();ctx.translate(px,py);ctx.rotate(f.ro*a);ctx.drawImage(ART.sp[f.l],-z/2,-z/2,z,z);ctx.restore()}ctx.globalAlpha=1}
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
function spr(l,s,L,k,a,dy=0){const A=ART.n[l],w=bx(s)/L*.86*k,q=w/A.w,h=A.h*q*mix(1.25,1,s);ctx.globalAlpha=a;ctx.drawImage(A.c,lx(s,l+.5,L)-w/2-A.P*q,yAt(s)-h/2-A.P*q*(h/(A.h*q))+dy,A.c.width*q,A.c.height*q*(h/(A.h*q)));ctx.globalAlpha=a>0?Math.max(a,.001):1}
function link(R,n,s,L){const o=R.T.find(m=>m!==n&&m.t===n.t&&m.st===0);if(!o)return;ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.5+3*s;ctx.beginPath();ctx.moveTo(lx(s,o.l+.5,L),yAt(s));ctx.lineTo(lx(s,n.l+.5,L),yAt(s));ctx.stroke()}
/* 캐럴에는 눈이 내림 */
const FL=Array.from({length:46},(_,i)=>({x:Math.random(),y:Math.random(),z:.35+Math.random()*.65,p:Math.random()*TAU}));
function snow(now,R){const a=sst(0,1,(now-R.t00)/1.5)*(1-(R.arr||0)*.5);for(const f of FL){const y=((f.y+now*(.035+.055*f.z))%1.06-.03)*H,x=((f.x+.022*Math.sin(now*.7+f.p)+now*.006*f.z)%1)*W,z=(5+11*f.z)*(1+.12*Math.sin(now*2+f.p));ctx.globalAlpha=a*(.35+.55*f.z);ctx.drawImage(ART.w,x-z/2,y-z/2,z,z)}ctx.globalAlpha=1}
function drawRocket(R,now){if(!rkB.width)return;const q=R.arr||0,u=clamp((now-R.t0+2.5)/2.7,0,1),in0=sst(0,.7,u),base=Math.min(W*.235,120),D=scene;
 /* 아래에서 크게 솟아오른 뒤 목적지 쪽으로 멀어져 아주 작아짐 */
 const far=sst(.12,1,u),fz=base*.20,fy=Math.min(G.topY-fz*.9,D.py+D.r+fz*1.1),fx=mix(G.cx,D.px,.5)+R.sway*9+Math.sin(now*1.1)*2;
 let z=base*2.1*Math.pow(fz/(base*2.1),far)*(1-q*.8),y=mix(H*1.12,fy,1-Math.pow(1-u,2.2)),x=mix(G.cx,fx,far);
 if(q>0){const e=q*q;y=mix(y,D.py,e);x=mix(x,D.px,e)}y+=Math.sin(now*1.9)*mix(3,1.5,far);if(q>=1)return;ctx.save();ctx.translate(x,y);ctx.rotate(R.sway*.20);const h=z*471/432;ctx.globalAlpha=q>.8?(1-q)*5:1;ctx.drawImage(rkB,-z/2,-h/2,z,h);
 ctx.globalCompositeOperation='lighter';const pw=1+R.boost*.9+(1-far)*.8+q*1.5,f=z*(.62+.10*Math.sin(now*47)+.06*Math.sin(now*83))*pw;ctx.drawImage(ART.fl,-f/2,h*.10-f/2,f,f);const f2=f*.42;ctx.drawImage(ART.w,-f2/2,h*.10-f2/2,f2,f2);ctx.globalAlpha*=.5;ctx.drawImage(ART.fl,-f*.22,h*.10,f*.44,f*1.5);ctx.restore()}

/* ---------- 누르기 ---------- */
function judge(t,c){const j=$('#jd');j.textContent=t;j.style.color=lite(c,.55);j.style.textShadow=`0 0 20px ${c},0 0 6px ${c},0 3px 0 rgba(10,12,50,.85)`;j.classList.remove('go');void j.offsetWidth;j.classList.add('go')}
function burst(R,l,big){const t=clock();R.fx.push({k:'beam',l,t,life:.3},{k:'flare',l,t,life:.32,s:big?1.25:1},{k:'ring',l,t,life:.38,s:1});if(big)R.fx.push({k:'ring',l,t:t+.05,life:.42,s:1.15,w:1});for(let i=0;i<(big?12:7);i++){const a=-Math.PI*(.12+.76*Math.random()),v=90+Math.random()*190;R.fx.push({k:'p',l,t,life:.45+Math.random()*.35,vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.25,r:12+Math.random()*22,ro:Math.random()*5-2.5})}}
function addScore(R,v){R.score+=v;$('#score').textContent=R.score;const q=R.score/R.max,lit=[.4,.75,.9].filter(x=>q>=x-1e-9).length;if(lit>R.lit){R.lit=lit;chime(lit-1);$('#gst').querySelectorAll('svg').forEach((s,k)=>s.classList.toggle('on',k<lit))}}
function setCombo(R){const c=$('#combo');if(R.combo>=5){c.innerHTML=`<b>${R.combo}</b><span>콤보</span>`;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}else c.innerHTML=''}
function press(l,ts){const R=run;if(!R||R.done||ac.state!=='running')return;const now=clock(ts);R.down[l]++;R.flash[l]=now;let best=null,bd=9;for(const n of R.T){if(n.l!==l||n.st!==0)continue;const dt=now-n.t;if(dt<-R.sp.win)break;if(Math.abs(dt)<=R.sp.win&&Math.abs(dt)<Math.abs(bd)){best=n;bd=dt}}
 if(!best)return;const a=Math.abs(bd),g=a<=.085?0:a<=.16?1:2;
 if(best.dk)vol(best,1,.012);
 R.cnt[g]++;R.combo++;R.maxc=Math.max(R.maxc,R.combo);R.boost=Math.min(1.6,R.boost+.55);R.lk=l;addScore(R,[100,75,50][g]);setCombo(R);judge(['최고!','좋아!','괜찮아!'][g],g===0?'#ffc62e':g===1?COL[LC[R.L][l]]:'#8fa4ff');burst(R,l,g===0);best.st=best.hold?1:2}
function release(l,ts){const R=run;if(!R)return;R.down[l]=Math.max(0,R.down[l]-1);if(R.down[l])return;const now=clock(ts);for(const n of R.T)if(n.l===l&&n.st===1){n.st=2;if(now>=n.end-.16)hold(R,n);else vol(n,.2,.04)}}
function hold(R,n){addScore(R,50);burst(R,n.l,1);judge('쭈욱~ 최고!','#54ea86')}
const laneOf=x=>clamp(Math.floor((x-(G.cx-G.bw/2))/(G.bw/run.L)),0,run.L-1);
cv.addEventListener('pointerdown',e=>{if(!run)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const l=laneOf(e.clientX-cv.getBoundingClientRect().left);run.ptrs.set(e.pointerId,l);press(l,e.timeStamp)});
const upE=e=>{if(!run)return;const l=run.ptrs.get(e.pointerId);if(l===undefined)return;run.ptrs.delete(e.pointerId);release(l,e.timeStamp)};cv.addEventListener('pointerup',upE);cv.addEventListener('pointercancel',upE);
const held=new Set();document.addEventListener('keydown',e=>{if(!run||e.repeat||$('#pau').classList.contains('on'))return;if(e.key==='Escape')return pause();const k=e.key.toLowerCase(),l=KEYS[run.L].indexOf(k);if(l<0)return;e.preventDefault();held.add(k);press(l,e.timeStamp)});
document.addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(!run||!held.delete(k))return;release(KEYS[run.L].indexOf(k))});

/* ---------- 매 순간 ---------- */
let pt=performance.now(),TT=0,pickBg=[8,8,1],spot={i:-1,k:0},fr=0,home={r:0};
function tick(ts){requestAnimationFrame(tick);follow();if(sy)syncFrame();const dt=Math.min(.1,(ts-pt)/1000);if(mode!=='play'&&(++fr&1)&&dt<.02)return;pt=ts;const g=ts/1000,w=Sky.W,h=Sky.H;Sky.perf(dt);
 if(mode==='home'){TT+=dt*.012;const r=Math.min(w*.98,h*.62);Sky.frame({bg:[0,0,0],zoom:1.06+.03*Math.sin(g*.08),dim:.95,van:[w/2,h*.4],T:TT,len:.003,star:.9,bodies:[{d:S[0].d,x:w*.84,y:h*.335,r:Math.min(w*.075,44),sp:.3},{d:KJ_EARTH,x:w/2,y:h*.66+r*.98,r,sp:.45,L:[-.35,.86,.36]}]},g);return}
 if(mode==='pick'){const s=S[save.sel],b=KJ_CH[s.d.ch].bg;TT+=dt*.012;if(b!==pickBg[1])pickBg=[pickBg[2]>.5?pickBg[1]:pickBg[0],b,0];pickBg[2]=Math.min(1,pickBg[2]+dt*1.8);if(pickBg[2]>=1)pickBg[0]=pickBg[1];if(s.i!==spot.i)spot={i:s.i,k:0};spot.k=Math.min(1,spot.k+dt*2.6);
  const q=$('#spot').getBoundingClientRect(),d=s.d,m=({sun:.6,neb:1.1,gal:1.1,pulsar:.8,hole:.8,comet:.34})[d.kind]||(d.ring===2?.36:d.ring===1?.5:d.ring?.56:.86),e=1-Math.pow(1-spot.k,3);
  Sky.frame({bg:pickBg,zoom:1.12,dim:.8,van:[w/2,h*.3],T:TT,len:.003,star:.9,bodies:q.width?[{d,x:q.left+q.width/2,y:q.top+q.height/2,r:Math.min(q.width,q.height)*.5*m*mix(.35,1,e),a:e}]:[]},g);return}
 if(!scene)return;playFrame(dt,g,w,h)}
function playFrame(dt,g,w,h){
 const D=scene,R=run,d=D.st.d,bgi=KJ_CH[d.ch].bg,pbg=D.prev.ch==null?0:KJ_CH[D.prev.ch].bg;let e=0,lead=0,warp=.05,al=0,arr=0;
 if(R){const now=clock();feed(R);
  const c=(R.t0-now)/R.spb,lab=c>3?'':c>2?'3':c>1?'2':c>0?'1':c>-1?'출발!':'';if(lab!==R.cd){R.cd=lab;$('#cd').innerHTML=lab?`<span${lab==='출발!'?' class="t"':''}>${lab}</span>`:''}
  let past=0,got=0;for(const n of R.T){if(R.auto){if(n.st===0&&now>=n.t-.004){press(n.l);const L=n.l;if(n.st!==1)setTimeout(()=>release(L),70);else n.au=1}else if(n.au&&n.st===1&&now>=n.end-.02){release(n.l)}}
   if(n.st===0&&!n.dk&&now>n.t+.13){n.dk=1;vol(n,.12,.02)}
   if(n.st===0&&now>n.t+R.sp.win){n.st=3;R.cnt[3]++;R.combo=0;$('#combo').innerHTML=''}else if(n.st===1&&now>=n.end){n.st=2;hold(R,n)}if(n.t<now){past++;if(n.st===1||n.st===2)got++}}
  e=clamp((now-R.t0)/(R.over-R.t0),0,1);const acc=past?got/past:1;R.tv+=(e*(.70+.30*acc)-R.tv)*Math.min(1,dt*2.2);R.boost*=Math.exp(-dt*2.6);const tl=R.lk==null?0:(R.lk-(R.L-1)/2)/(R.L/2);R.sway+=(tl-R.sway)*Math.min(1,dt*6);
  lead=clamp((now-R.t00)/Math.max(.4,R.t0-R.t00-.3),0,1);arr=clamp((now-R.over-.5)/2.6,0,1);R.arr=arr;setBar(Math.max(R.tv,arr>0?mix(R.tv,1,sst(0,.6,arr)):0));
  warp=.10+.20*sst(.1,.9,lead)*(1-sst(.9,1,lead)*.5)+R.boost*.10+arr*(1-arr)*1.6;al=sst(.45,.95,lead)*(1-sst(0,.22,arr));
  // 목적지 크기와 자리
  const B=Math.min(w,h*.60),rm=d.max*B,r0=.030*B,tv=Math.pow(R.tv,.82);let r=r0*Math.pow(rm/r0,tv);const y0=h*.245;let py=mix(y0-h*.03,y0,tv),px=w*(.5+.10*Math.sin(D.st.i*2.1)*(1-tv));if(arr>0){const k=sst(0,1,arr);r=mix(r,rm*(d.ring||d.kind==='comet'?1.25:1.42),k);py=mix(py,h*.30,k);px=mix(px,w/2,k)}
  D.r=r;D.px=px;D.py=py;D.tl=now-R.over;D.now=now;
  if(arr>.38)$('#arr').classList.add('on'),$('#arr').textContent=`${d.n} 도착!`;
  if(arr>0&&!R.wh){R.wh=1;whoosh();$('#combo').innerHTML=''}
  if(!R.done)draw(R,now+.016,al);if(arr>=1&&!R.done){R.done=1;ctx.clearRect(0,0,cv.width,cv.height);finish(R)}
 }else ctx.clearRect(0,0,cv.width,cv.height);
 TT+=dt*warp;if(D.fin){D.py+=(h*.235-D.py)*Math.min(1,dt*2.4);D.r+=(d.max*Math.min(w,h*.6)*.98-D.r)*Math.min(1,dt*2.4)}
 const bodies=[];if(R||D.fin){bodies.push({d,x:D.px,y:D.py,r:D.r,a:R?sst(.15,.7,lead):1});if(d.suns){const a=R?lead:1;bodies.unshift({d:KJ_DEST[3],x:w*.10,y:h*.165,r:Math.min(w*.052,30),a},{d:KJ_DEST[3],x:w*.19,y:h*.132,r:Math.min(w*.027,16),a,sp:2})}}
 if(lead<1&&!D.fin){const k=lead*lead,pr=Math.min(w*.95,h*.6)*mix(1,1.25,k);bodies.push({d:D.prev,x:w/2,y:h*.70+pr*.72+k*h*1.25,r:pr*(D.prev.ring||D.prev.kind==='comet'||D.prev.kind==='sun'?.62:1),L:[-.4,.82,.4],near:0,a:1-sst(.75,1,lead)})}
 const tt=R||D.fin?(D.tl||0):0;D.idle=(D.idle||0)+dt;
 Sky.frame({bg:[pbg,bgi,R||D.fin?sst(0,.8,lead||(D.fin?1:0)):0],zoom:1.02+.22*(R?R.tv:.98)+arr*.10,dim:mix(.95,.62,al),van:[w/2,G?G.topY:h*.3],T:TT,len:.002+warp*.09,star:1,bodies,glow:{x:D.px||0,y:D.py||0,r:Math.max(40,D.r*2.4||40),c:d.air,k:R||D.fin?.10:0}},D.fin?D.idle:tt)}

/* ---------- 도착 ---------- */
function finish(R){const q=R.score/R.max,st=q>=.9?3:q>=.7?2:1,ci=R.ci,k=R.df,A=R.auto;let rec=false;if(!A){rec=R.score>save.score[k][ci];if(st>save.best[k][ci])save.best[k][ci]=st;if(rec)save.score[k][ci]=R.score;save.loc=ci;store()}
 try{R.out.disconnect()}catch(e){}scene.fin=1;$('#play').classList.add('fin');scene.idle=scene.tl;run=null;held.clear();$('#jd').classList.remove('go');
 $('#rMsg').textContent=A?'이제 직접 해 볼까요?':['잘했어요!','정말 멋져요!','최고의 우주비행사!'][st-1];$('#rFact').textContent=R.st.d.fact;$('#rStars').innerHTML=A?'':[0,1,2].map(()=>star()).join('');
 $('#rStat').innerHTML=A?'':`<div>점수<b>${R.score}</b>${rec?'<span class="nw">새 기록!</span>':''}</div><div>최고 콤보<b>${R.maxc}</b></div><div>최고!<b>${R.cnt[0]}</b></div>`;
 const o=order(),nx=o[(o.indexOf(ci)+1)%o.length];$('#rNext').innerHTML=A?'직접 해 보기':`다음 노래<small>${S[nx].song.name}</small>`;$('#rNext').dataset.c=A?ci:nx;$('#rAgain').textContent=A?'다시 보기':'한 번 더';$('#rAgain').dataset.c=ci;$('#rAgain').dataset.a=A?1:'';$('#res').classList.add('on');
 if(!A){const ss=$('#rStars').querySelectorAll('svg');for(let k=0;k<st;k++)setTimeout(()=>{ss[k].classList.add('on');chime(k)},350+k*420)}}
function stop(){start.id=(start.id||0)+1;if(run){try{run.out.disconnect()}catch(e){}run=null}scene=null;held.clear();$('#cd').innerHTML='';$('#combo').innerHTML='';$('#jd').classList.remove('go')}
function pause(){if(!run||run.done||!ac)return;ac.suspend().catch(()=>{});$('#pau').classList.add('on')}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{click();save.diff=b.dataset.go;store();show('pick')});
$('#pickBack').onclick=()=>{hush();click();show('home')};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;click();save.diff=b.dataset.d;store();drawPick(1)};
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;click();save.cat=b.dataset.k;store();const x=$('#chips').scrollLeft;drawPick();$('#list').scrollTop=0;$('#chips').scrollLeft=x};
$('#seg').onclick=e=>{const b=e.target.closest('button');if(!b)return;click();save.speed=+b.dataset.s;store();drawPick(1)};
$('#list').onclick=e=>{const b=e.target.closest('.sg');if(b)choose(+b.dataset.c)};
$('#go').onclick=()=>{click();start(save.sel)};$('#goAuto').onclick=()=>{click();start(save.sel,0,1)};
$('#pauseB').onclick=pause;$('#pGo').onclick=()=>{$('#pau').classList.remove('on');audio()};
$('#pRe').onclick=()=>{const c=run?run.ci:save.sel,a=run&&run.auto;$('#pau').classList.remove('on');stop();audio();start(c,1,a)};
$('#pQuit').onclick=()=>{$('#pau').classList.remove('on');stop();audio();show('pick')};
$('#rNext').onclick=e=>{$('#res').classList.remove('on');start(+e.currentTarget.dataset.c)};$('#rAgain').onclick=e=>{$('#res').classList.remove('on');start(+e.currentTarget.dataset.c,1,e.currentTarget.dataset.a)};
$('#rMap').onclick=()=>{$('#res').classList.remove('on');click();stop();show('pick')};
/* ---------- 싱크 맞추기: 기기와 이어폰마다 다른 소리 지연을 재서 저장 ---------- */
let sy=null;const PER=.6;
function syncOpen(){if(!audio())return;hush();follow();$('#sync').classList.add('on');syncTap()}
function syncTap(){sy={t0:ac.currentTime+.7,k:0,d:[],see:0};$('#sync').classList.remove('see');$('#syT').textContent='화면은 보지 말고, 똑 똑 소리에 맞춰 아래 버튼을 눌러 주세요.';$('#syP').textContent='톡!'}
function syncSee(msg){sy.see=1;$('#sync').classList.add('see');$('#syT').textContent=msg+' 막대가 선에 닿을 때 똑 소리가 나면 딱 맞은 거예요.';syncVal()}
const syncVal=()=>{const v=Math.round(save.sync*1000);$('#syV').textContent=(v>0?'+':'')+v};
function syncHit(ts){if(!sy||sy.see)return;const t=rawClock(ts)-sy.t0;if(t<-.3)return;sy.d.push(t-Math.round(t/PER)*PER);const b=$('#syP');b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');const left=12-sy.d.length;b.textContent=left>0?left:'';
 if(left<=0){const a=sy.d.slice(3).sort((x,y)=>x-y),m=a[4],sp=a[7]-a[1];if(sp>.12){sy.d=[];b.textContent='톡!';$('#syT').textContent='박자가 조금 들쭉날쭉했어요. 소리를 잘 듣고 다시 눌러 볼까요?';return}save.sync=clamp(Math.round(m*100)/100,-.3,.3);store();syncSee('맞췄어요!')}}
function syncFrame(){while(sy.t0+sy.k*PER<ac.currentTime+.35){const t=sy.t0+sy.k*PER;if(t>ac.currentTime-.05){Snd.drum(ac,bus,'wood',t,.9);Snd.note(ac,bus,'box',sy.k%4?84:91,t,.15,.3)}sy.k++}
 if(sy.see){const u=(clock()+.016-sy.t0)/PER,f=u-Math.floor(u);$('#syA').style.transform=`translateX(${-(1-f)*150}px)`;$('#syB').style.transform=`translateX(${-(2-f)*150}px)`;$('#syL').style.opacity=f<.18?1:.45}}
$('#syB0').onclick=syncOpen;$('#syP').addEventListener('pointerdown',e=>{e.preventDefault();syncHit(e.timeStamp)});document.addEventListener('keydown',e=>{if(sy&&!sy.see&&!e.repeat&&e.key===' '){e.preventDefault();syncHit(e.timeStamp)}});
document.querySelectorAll('[data-sy]').forEach(b=>b.onclick=()=>{save.sync=clamp(Math.round((save.sync+ +b.dataset.sy)*100)/100,-.3,.3);store();syncVal()});
$('#syR').onclick=syncTap;$('#syX').onclick=()=>{sy=null;$('#sync').classList.remove('on')};$('#sySkip').onclick=()=>syncSee('손으로 맞출 수도 있어요.');
$('#cr').onclick=()=>$('#info').classList.add('on');$('#iX').onclick=()=>$('#info').classList.remove('on');
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();if(sy)$('#syX').click();pause()}});
addEventListener('resize',()=>{Sky.resize();if(mode==='play'&&scene)build(scene.st.lanes);if(mode==='pick')drawPick(1)});
Sky.resize();if(Sky.ok){Sky.need(KJ_EARTH);Sky.load('tex/moon.jpg');Sky.load('bg/bg0.jpg')}requestAnimationFrame(tick);
window.__K={get run(){return run},press,release,clock:()=>clock(),rawClock,syncOpen,syncHit,get sy(){return sy},get ac(){return ac},start,S,get scene(){return scene},save,DIFF,lanesOf,order,choose,show};
}
