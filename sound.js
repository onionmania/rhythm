/* 소리: 악기를 직접 합성해서 만들고, 곡 스타일마다 다른 반주를 연주 */
window.Snd=(()=>{
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=n=>12*(+n.slice(-1)+1)+SEMI[n[0]]+(n[1]==='#'?1:0);
const SR=24000,B60=261.63,cache={};
/* ---- 악기 파형 (가온다 기준으로 한 번 만들고 높낮이만 바꿔 씀) ---- */
const add=(len,parts,env)=>{const N=len*SR|0,d=new Float32Array(N);for(const [r,a,dec,ph] of parts){const w=2*Math.PI*B60*r/SR,k=2*Math.cos(w);let y1=Math.sin((ph||0)-w),y2=Math.sin((ph||0)-2*w),g=a,q=Math.exp(-1/(SR*dec));for(let i=0;i<N;i++){const y=k*y1-y2;y2=y1;y1=y;d[i]+=y*g;g*=q}}if(env)for(let i=0;i<N;i++)d[i]*=env(i/SR,len);return d};
const ks=(len,br,dec)=>{const N=len*SR|0,d=new Float32Array(N),P=Math.round(SR/B60),b=new Float32Array(P);let s=7;for(let i=0;i<P;i++){s=(s*16807)%2147483647;b[i]=s/1073741823.5-1}for(let k=0;k<br;k++)for(let i=0;i<P;i++)b[i]=(b[i]+b[(i+1)%P])/2;let mx=0;for(let i=0;i<P;i++)mx=Math.max(mx,Math.abs(b[i]));for(let i=0;i<N;i++){const j=i%P;d[i]=b[j]/mx;b[j]=(b[j]*.5+b[(j+1)%P]*.5)*dec}return d};
const saw=(n,det)=>{const a=[];for(const [x,g] of det)for(let k=1;k<=n;k++)a.push([k*x,g/k,9,k*x*3]);return a};
const at=a=>t=>Math.min(1,t/a);
const fade=(a,r)=>(t,L)=>Math.min(1,t/a)*Math.min(1,(L-t)/r);
const INS={
 pluck:()=>ks(1.6,3,.996),guitar:()=>ks(2,5,.998),harpsi:()=>{const a=ks(1.6,1,.9975),b=add(1.6,[[2,.25,.4],[4,.1,.2]]);for(let i=0;i<a.length;i++)a[i]=(a[i]*.7+b[i])*1.7*Math.min(1,i/40);return a},
 piano:()=>add(2.2,[[1,.6,.9],[2.002,.3,.6],[3.006,.16,.42],[4.013,.1,.3],[5.022,.06,.22],[6.035,.04,.16],[8.07,.02,.1],[1.003,.25,1.1]],at(.003)),
 box:()=>add(1.8,[[1,.6,.7],[3.98,.16,.22],[6.3,.08,.09],[2,.08,.4]],at(.002)),bell:()=>add(2.2,[[1,.5,1.1],[2.76,.22,.5],[5.4,.1,.25],[2,.12,.8],[8.9,.04,.1]],at(.002)),
 flute:()=>add(3,[[1,.7,9],[2,.16,9],[3,.05,9]],fade(.05,.2)),
 string:()=>add(3.6,saw(9,[[.9965,.2],[1,.22],[1.0042,.2]]),fade(.09,.4)),
 organ:()=>add(3,[[.5,.28,9],[1,.5,9],[2,.30,9],[3,.13,9],[4,.12,9],[6,.04,9],[8,.03,9]],fade(.035,.15)),
 brass:()=>{const d=add(3,saw(11,[[1,.3],[1.002,.16]]),fade(.03,.2));let y=0;for(let i=0;i<d.length;i++){const c=.12+.5*Math.min(1,i/SR/.07)*(.55+.45*Math.exp(-i/SR*2.4));y+=(d[i]-y)*c;d[i]=y*1.3}return d},
 square:()=>add(2.4,[1,3,5,7,9,11,13].map(k=>[k,.5/k,9]),fade(.004,.1)),lead:()=>add(3,saw(12,[[.997,.18],[1.003,.18],[.5,.1]]),fade(.008,.15)),
 dist:()=>{const d=add(1.6,saw(6,[[.5,.5],[.7492,.4],[1,.3]]),at(.004));let y=0;for(let i=0;i<d.length;i++){y+=(Math.tanh(d[i]*5)-y)*.42;d[i]=y*.6*Math.exp(-i/SR*1.4)}return d},
 bass:()=>add(1.6,[[.25,.75,.8],[.5,.5,.6],[.75,.22,.4],[1,.14,.25],[1.5,.06,.12]],at(.005)),sbass:()=>add(1.2,saw(7,[[.25,.6]]).map(p=>[p[0],p[1],.35,p[3]]),at(.004)),
 pizz:()=>add(.7,[[1,.7,.16],[2,.3,.1],[3,.14,.06]],at(.003))};
const DR={
 kick:()=>dr(.3,(t)=>Math.sin(2*Math.PI*(48*t+ 9.5*(1-Math.exp(-t*32))))*Math.exp(-t*11)*1.05+nz()*Math.exp(-t*220)*.3),
 snare:()=>dr(.26,t=>Math.sin(2*Math.PI*190*t)*Math.exp(-t*26)*.4+hp()*Math.exp(-t*17)*.75),clap:()=>dr(.28,t=>hp()*(Math.exp(-((t%.011)*170))*(t<.033?1:0)*.8+(t>.03?Math.exp(-(t-.03)*17):0)*.7)),
 hat:()=>dr(.07,t=>hp()*Math.exp(-t*75)*.6),ohat:()=>dr(.26,t=>hp()*Math.exp(-t*13)*.45),brush:()=>dr(.2,t=>hp()*Math.min(1,t*40)*Math.exp(-t*16)*.42),
 shake:()=>dr(.11,t=>hp()*Math.min(1,t*50)*Math.exp(-t*38)*.45),jing:()=>dr(.34,t=>(hp()*.35+(Math.sin(t*2*Math.PI*6100)+Math.sin(t*2*Math.PI*7350)+Math.sin(t*2*Math.PI*8890))*.12)*Math.exp(-t*13)),
 wood:()=>dr(.1,t=>(Math.sin(2*Math.PI*880*t)+.5*Math.sin(2*Math.PI*1400*t))*Math.exp(-t*55)*.55),timp:()=>dr(.9,t=>(Math.sin(2*Math.PI*(98*t+1.1*(1-Math.exp(-t*30))))+.4*Math.sin(2*Math.PI*147*t))*Math.exp(-t*4.6)*.8),
 tom:()=>dr(.35,t=>Math.sin(2*Math.PI*(120*t+4*(1-Math.exp(-t*20))))*Math.exp(-t*10)*.8),duk:()=>dr(.22,t=>(Math.sin(2*Math.PI*420*t)*.6+hp()*.25)*Math.exp(-t*32)),kung:()=>dr(.5,t=>Math.sin(2*Math.PI*(82*t+2*(1-Math.exp(-t*26))))*Math.exp(-t*7)*.9)};
let sd=11,pv=0;const nz=()=>{sd=(sd*16807)%2147483647;return sd/1073741823.5-1},hp=()=>{const x=nz(),y=x-pv;pv=x;return y*.7};
const dr=(L,f)=>{const N=L*SR|0,d=new Float32Array(N);for(let i=0;i<N;i++)d[i]=f(i/SR)*Math.min(1,(N-i)/200);return d};
const buf=(ac,n)=>{let d=cache[n];if(!d)d=cache[n]=(INS[n]||DR[n])();const k=ac.__b||(ac.__b={});if(k[n])return k[n];const b=ac.createBuffer(1,d.length,SR);b.getChannelData(0).set(d);return k[n]=b};
function note(ac,dst,ins,m,t,dur,v){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf(ac,ins);s.playbackRate.value=2**((m-60)/12);const L=s.buffer.duration/s.playbackRate.value,e=Math.min(dur,L);t=Math.max(t,ac.currentTime);g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+Math.max(0,e-.02));g.gain.setTargetAtTime(0,t+Math.max(.01,e-.02),.045);s.connect(g);g.connect(dst);s.start(t);s.stop(t+e+.28)}
function drum(ac,dst,n,t,v){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf(ac,n);g.gain.value=v;s.connect(g);g.connect(dst);s.start(Math.max(t,ac.currentTime))}
/* ---- 화음 ---- */
const chord=c=>{const min=c.endsWith('m'),r=SEMI[c[0]]+(c[1]==='#'?1:0),R=r+(r<4?48:36);return {R,F:R+7,t:[0,min?3:4,7].map(i=>{let x=r+i+48;while(x<55)x+=12;while(x>66)x-=12;return x}).sort((a,b)=>a-b)}};
const LEAD={choir:['organ','bell'],sleigh:['bell','brass'],snow:['box','flute'],harpsi4:['harpsi'],box:['box','bell'],pluck:['pluck','flute'],country:['pluck','string'],dixie:['brass'],rock:['lead','guitar'],march:['brass','flute'],dream:['flute','box'],waltz:['string','flute'],bossa:['flute','pluck'],bells:['bell','box'],orch:['string','flute'],disco:['lead','bell'],harpsi:['harpsi'],gayo:['flute','pluck'],pop:['piano','string'],piano:['piano'],chip:['square'],rag:['piano'],spooky:['pizz','square'],gallop:['brass','flute']};
/* 박 하나(b)에 들어가는 반주. e(악기,음,박위치,길이,세기) d(북,박위치,세기) */
function arrange(st,b,c,cu,first,e,d){const p4=b%4,p3=b%3,tri=cu===3,p=tri?p3:p4,T=c.t;const ch=(i,o,l,v)=>T.forEach(x=>e(i,x,o,l,v));const pad=v=>{if(first)ch('string',0,cu,v)};
 switch(st){
 case 'choir':if(first){ch('organ',0,cu,.04);e('bass',c.R,0,cu*.95,.2);ch('string',0,cu,.02)}if(p%2===0)e('bell',T[p%3]+12,0,1.4,.045);e('bell',T[(p+1)%3]+12,.5,1,.022);if(b%(tri?6:8)===0)d('timp',0,.17);break;
 case 'sleigh':d('jing',0,.24);d('jing',.5,.15);if(tri){if(p3===0)e('bass',c.R,0,.9,.3),d('kick',0,.26);else ch('pluck',0,.5,.075),d('brush',0,.14)}else{e('bass',p4%2?c.F:c.R,0,.8,.28);d(p4%2?'clap':'kick',0,p4%2?.15:.36);if(p4%2)ch('brass',0,.3,.035);ch('pluck',.5,.35,.055)}e('box',T[(b*2+1)%3]+12,.5,.6,.05);break;
 case 'snow':pad(.042);e('box',T[tri?p3:[0,2,1,2][p4]]+12,0,1.3,.07);e('box',T[(p+1)%3]+24,.5,1,.032);d('jing',0,.07);if(p===0)e('bass',c.R,0,cu,.2),d('timp',0,.08);break;
 case 'harpsi4':if(first)e('string',c.R,0,cu,.10),e('bass',c.R,0,1.4,.17);e('harpsi',T[[0,2,1,2][p4]],0,.9,.065);e('harpsi',T[1],.5,.5,.045);d(p4%2?'duk':'kung',0,p4%2?.10:.18);break;
 case 'box':pad(.035);e('box',T[[0,2,1,2][p4]]+12,0,1,.09);e('box',T[1]+12,.5,.5,.06);if(first)e('bass',c.R,0,1.8,.16);break;
 case 'pluck':if(tri){if(p3===0)e('bass',c.R,0,1.4,.28),d('kick',0,.22);else ch('pluck',0,.6,.075),d('shake',0,.16)}else{e(p4%2?'pluck':'bass',p4%2?T[0]:p4?c.F:c.R,0,1,p4%2?.05:.28);if(p4%2)ch('pluck',0,.6,.085);d(p4%2?'clap':'kick',0,p4%2?.12:.3);d('shake',.5,.14)}break;
 case 'country':e('bass',p4%2?0:p4?c.F:c.R,0,p4%2?0:.9,p4%2?0:.32);if(p4%2){ch('pluck',0,.4,.1);d('brush',0,.4)}else d('kick',0,.28);e('pluck',T[(b*2+1)%3]+12,.5,.4,.07);d('hat',.5,.14);if(p4===3)d('wood',.5,.12);break;
 case 'dixie':e('brass',(p4%2?c.F:c.R)-0,0,.6,.10);e('bass',p4%2?c.F:c.R,0,.7,.26);ch('pluck',.66,.3,.075);if(p4%2)ch('pluck',0,.4,.09);d(p4%2?'snare':'kick',0,p4%2?.2:.34);d('hat',.66,.2);d('hat',0,.16);break;
 case 'rock':e('dist',c.R+12,0,.45,.09);e('dist',c.R+12,.5,.4,.07);e('bass',c.R,0,.5,.28);e('bass',c.R,.5,.45,.22);d(p4%2?'snare':'kick',0,p4%2?.42:.5);if(p4===2)d('kick',.5,.36);d('hat',0,.2);d('hat',.5,.16);if(p4===3&&b%16===15){d('tom',.5,.4);d('tom',.75,.4)}break;
 case 'march':e('brass',p4%2?0:p4?c.F:c.R,0,p4%2?0:.6,p4%2?0:.13);if(p4%2)ch('brass',0,.35,.045);else e('bass',p4?c.F:c.R,0,.7,.24);d(p4%2?'snare':'kick',0,p4%2?.26:.42);if(p4===3){d('snare',.5,.14);d('snare',.75,.16)}else d('snare',.5,.07);if(p4===0)d('timp',0,.2);break;
 case 'dream':pad(.05);e('box',T[p3]+12,0,1.4,.055);e('box',T[(p3+1)%3]+12,.5,1.2,.04);if(first)e('bass',c.R,0,2.6,.18);break;
 case 'waltz':pad(.045);if(p3===0){e('bass',c.R,0,.9,.3);d('timp',0,.12)}else{ch('pizz',0,.4,.1);d('jing',0,.05)}break;
 case 'bossa':{const s=b%8;if([0,3,6].includes(s))e('bass',s===3?c.F:c.R,0,1.2,.28);if(s===3)d('wood',.5,.16);if([0,4,7].includes(s))d('wood',0,.16);d('kick',0,p4%2?.12:.24);d('shake',0,.13);d('shake',.5,.17);if([1,4].includes(s))ch('guitar',0,.6,.08);if([2,6].includes(s))ch('guitar',.5,.6,.08);break}
 case 'bells':d('jing',0,.2);d('jing',.5,.13);e('bass',p4%2?c.F:c.R,0,.8,.26);if(p4%2)ch('bell',0,.5,.045);d(p4%2?'brush':'kick',0,.24);if(first&&b%4===0)ch('string',0,4,.03);break;
 case 'orch':pad(.062);if(b%2===0)e('string',c.R,0,2,.12);if(p4===0)d('timp',0,.24);e('pizz',T[p4%3],.5,.5,.08);if(p4%2)e('pizz',T[2]+12,0,.5,.05);break;
 case 'disco':d('kick',0,.5);if(p4%2)d('clap',0,.26);d('ohat',.5,.17);d('hat',.25,.08);d('hat',.75,.08);e('sbass',c.R,0,.35,.26);e('sbass',c.R+12,.5,.3,.2);if(p4===1||p4===3)ch('lead',.5,.25,.032);pad(.03);break;
 case 'harpsi':if(tri){if(p3===0)e('string',c.R,0,2.6,.10),e('bass',c.R,0,1.2,.16);e('harpsi',T[[0,2,1][p3]],0,1,.07);e('harpsi',T[1],.5,.5,.045)}break;
 case 'gayo':pad(.035);if(p3===0){d('kung',0,.42);e('pluck',c.R+12,0,1.6,.14)}if(p3===1){d('duk',0,.12);d('duk',.5,.2)}if(p3===2){d('kung',0,.18);d('duk',.5,.16)}e('pluck',T[(b+1)%3]+(b%2?12:0),.5,.9,.075);break;
 case 'pop':pad(.04);if(p4===0){d('kick',0,.42);e('bass',c.R,0,1.8,.3)}if(p4===3)d('kick',0,.24);if(p4===2){d('snare',0,.28);e('bass',c.R,0,1.4,.22)}d('hat',0,.12);e('piano',T[p4%3],0,1.1,.08);e('piano',T[(p4+1)%3]+12,.5,.7,.05);break;
 case 'piano':if(tri){e('piano',p3===0?c.R+12:p3===1?c.F+12:c.R+24,0,1.6,.11);if(p3===0)e('bass',c.R,0,2,.1)}else{e('piano',b%2?c.F:c.R,0,.5,.13);ch('piano',.5,.35,.055);d('hat',.5,.07);if(b%2===0)d('kick',0,.16)}break;
 case 'chip':e('square',c.R,0,.4,.075);e('square',c.R+12,.5,.35,.055);for(let k=0;k<4;k++)e('square',T[(b*4+k)%3]+12,k*.25,.18,.022);d(p4%2?'snare':'kick',0,p4%2?.3:.42);d('hat',.5,.15);if(p4===3)d('hat',.75,.12);break;
 case 'rag':e('bass',b%2?c.F:c.R,0,.5,.26);e('piano',b%2?c.F:c.R,0,.5,.1);ch('piano',.5,.35,.07);d('brush',.5,.14);d('kick',0,.16);break;
 case 'spooky':e('pizz',c.R+12,0,.5,.26);ch('pizz',.5,.35,.1);if(p4===0)d('timp',0,.18+Math.min(.24,b*.0026));if(b>30)d('hat',.5,.13);if(b>62){d(p4%2?'snare':'kick',0,.32);if(first)ch('string',0,4,.055)}break;
 case 'gallop':e('bass',b%2?c.F:c.R,0,.5,.3);if(b%2)ch('brass',0,.3,.04);ch('pizz',.5,.25,.08);d('snare',.5,.12);d('snare',.75,.12);d(b%2?'snare':'kick',0,b%2?.2:.4);if(p4===0)d('timp',0,.22);break}}
/* 곡 하나의 모든 소리를 시간순으로 준비 */
function plan(song,spb,notes,beats){const ev=[];const ch=song.ch.split(' '),cu=song.cu;
 for(let b=0;b<beats;b++){const k=Math.min(ch.length-1,Math.floor(b/cu)),c=chord(ch[k]);const E=(i,m,o,l,v)=>{if(v>0&&m)ev.push([(b+o)*spb,i,m,l*spb,v])},D=(n,o,v)=>ev.push([(b+o)*spb,n,0,0,v]);arrange(song.st,b,c,cu,b%cu===0,E,D)}
 const [l1,l2]=LEAD[song.st];for(const n of notes){if(n.n==='R')continue;if(n.tg)continue;const m=midi(n.n);ev.push([Math.max(0,n.b*spb-(ONS[l1]||0)),l1,m,Math.max(.16,n.d*spb*.95),.20])}
 const last=chord(ch[ch.length-1]);[last.R,...last.t,last.t[0]+12].forEach((m,i)=>ev.push([beats*spb+i*.03,i?(l1==='square'?'bell':'piano'):'bass',m,2.2,i?.12:.3]));ev.push([beats*spb,'ohat',0,0,.3]);
 return ev.sort((a,b)=>a[0]-b[0])}
/* 천천히 커지는 악기는 그만큼 먼저 울려야 귀에 제 박자로 들림 */
const ONS={flute:.026,string:.045,organ:.018,brass:.022};
function hit(ac,dst,st,m,t,dur,v){const [a,b]=LEAD[st];note(ac,dst,a,m,t-(ONS[a]||0),Math.max(.32,dur),.42*v);if(b)note(ac,dst,b,m+(b==='flute'||b==='box'||b==='bell'?12:0),t-(ONS[b]||0),Math.max(.32,dur),.15*v)}
/* 큰 우주 공간 같은 울림 */
function chain(ac){const inp=ac.createGain(),cmp=ac.createDynamicsCompressor(),rv=ac.createConvolver(),wet=ac.createGain(),out=ac.createGain();const N=ac.sampleRate*1.7|0,ir=ac.createBuffer(2,N,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=0;i<N;i++){const t=i/ac.sampleRate;y+=((Math.random()*2-1)-y)*(.65*Math.exp(-t*1.6)+.08);d[i]=y*Math.exp(-t*3.6)*Math.min(1,t*140)}}rv.buffer=ir;wet.gain.value=.30;cmp.threshold.value=-13;cmp.ratio.value=5;cmp.attack.value=.004;cmp.release.value=.18;out.gain.value=.5;const lim=ac.createWaveShaper(),cu=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i/1024-1)*2,a=Math.abs(x);cu[i]=Math.sign(x)*(a<.6?a:.6+.36*Math.tanh((a-.6)/.36))}lim.curve=cu;inp.connect(cmp);inp.connect(rv);rv.connect(wet);wet.connect(cmp);cmp.connect(out);out.connect(lim);lim.connect(ac.destination);return inp}
return {midi,note,drum,plan,hit,chain,LEAD,buf};
})();
