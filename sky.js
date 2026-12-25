/* 우주 화면 그리기 (WebGL2): 성운 배경, 날아가는 별, 입체 행성 */
window.Sky=(()=>{
const cv=document.getElementById('sky');
const gl=cv.getContext('webgl2',{alpha:!!window.KJ_THUMB,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:!!window.KJ_THUMB,powerPreference:'high-performance'});
if(!gl){return {ok:false,frame(){},load(){return Promise.resolve()},resize(){},bg(){}}}
const H='#version 300 es\nprecision highp float;\n';
const NOISE=`float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);a*=.5;p=p*2.03+vec3(3.1,1.7,5.3);}return s/.97;}`;
const FULL=H+'layout(location=0) in vec2 a;out vec2 q;void main(){q=a;gl_Position=vec4(a,0,1);}';
/* 네모 하나를 화면의 (중심 uC, 크기 uE)에 놓기. q = 반지름 단위 좌표(y 위쪽) */
const QUAD=H+'layout(location=0) in vec2 a;uniform vec2 uRes,uC;uniform float uR,uE;out vec2 q;void main(){q=a*uE;vec2 p=uC+a*uE*uR*vec2(1,-1);gl_Position=vec4(p/uRes*2.*vec2(1,-1)+vec2(-1,1),0,1);}';
function prog(v,f){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return {p,u}}
const pBg=prog(FULL,H+`in vec2 q;out vec4 o;uniform sampler2D A,B;uniform float mixK,zoom,dim,asp,scroll;uniform vec2 van;uniform vec3 glow;uniform vec4 gp;
vec3 s(sampler2D t,vec2 p){float ta=1200./1700.;vec2 k=asp<ta?vec2(asp/ta,1.):vec2(1.,ta/asp);vec2 u=.5+(p*.5)*k/zoom*.94;u.y=1.-u.y;u.y+=scroll;vec3 c=texture(t,u).rgb;return c*c;}
void main(){vec2 p=(q-van)+van*zoom;vec3 c=mix(s(A,p),s(B,p),mixK);c*=dim;vec2 d=(q-gp.xy)*vec2(asp,1.);c+=glow*gp.w*exp(-dot(d,d)/(gp.z*gp.z));c*=1.-.35*dot(q,q)*.5;o=vec4(sqrt(c),1.);}`);
const pSt=prog(H+`layout(location=0) in vec4 s;layout(location=1) in vec3 c;uniform vec2 uRes,uC;uniform float T,len,sc,wd;out float f;out vec2 k;out vec3 col;
void main(){float z=fract(s.z-T);z=max(z,.012);float z2=z+len;vec2 a=s.xy/z*sc,b=s.xy/z2*sc;vec2 d=a-b;float L=length(d);vec2 t=L>.01?d/L:vec2(1,0),n=vec2(-t.y,t.x);float w=wd*(.45+s.w*1.1)*(1.25-z)+.6;vec2 p=mix(b,a,c.x)+t*(c.x*2.-1.)*w+n*c.y*w;p+=uC;
f=smoothstep(1.,.72,z)*smoothstep(.0,.06,z)*(.35+.65*s.w);k=vec2(c.x*2.-1.,c.y);col=mix(vec3(.62,.78,1.),vec3(1.,.86,.7),fract(s.w*7.3));gl_Position=vec4(p/uRes*2.*vec2(1,-1)+vec2(-1,1),0,1);}`,
H+`in float f;in vec2 k;in vec3 col;out vec4 o;uniform float amt;void main(){float a=exp(-k.y*k.y*4.5)*smoothstep(1.,.2,abs(k.x));o=vec4(col*a*f*amt,0.);}`);
const pPl=prog(QUAD,H+`in vec2 q;out vec4 o;uniform sampler2D M,CL,NI,RG;uniform float uR,rot,inc,roll,sq,ak,bump,emit,ring,t,alpha,texW,earth,thumb,gas,haze;uniform vec3 air,L;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 tx(sampler2D s,vec2 u,float l){vec3 c=textureLod(s,u,l).rgb;return c*c;}
vec4 rings(float r){if(ring<.5)return vec4(0);if(ring<1.5){float u=(r-1.22)/1.06;if(u<0.||u>1.)return vec4(0);vec4 c=texture(RG,vec2(u,.5));return vec4(c.rgb*c.rgb*1.9*vec3(1.,.93,.82),c.a);}
 if(ring<2.5){float u=(r-1.35)/2.35;if(u<0.||u>1.)return vec4(0);float a=.55+.45*sin(u*61.+3.*sin(u*17.));a*=.55+.45*sin(u*23.+1.);a*=smoothstep(0.,.05,u)*smoothstep(1.,.75,u);a*=1.-.92*smoothstep(.012,.0,abs(u-.42))-.9*smoothstep(.02,.0,abs(u-.68));return vec4(mix(vec3(.75,.38,.18),vec3(.95,.78,.55),.5+.5*sin(u*37.)),clamp(a,0.,1.)*.85);}
 if(ring<3.5){float a=smoothstep(.012,.0,abs(r-1.98))*.8+smoothstep(.006,.0,abs(r-1.72))*.35+smoothstep(.006,.0,abs(r-1.8))*.3;return vec4(.55,.75,.8,a*.6);}
 float a=smoothstep(.05,.02,abs(r-1.75));return vec4(.7,.7,.75,a*.4);}
void main(){vec2 p=r2(roll)*q;vec3 Lr=L;Lr.xy=r2(roll)*L.xy;vec2 ps=vec2(p.x,p.y/sq);float d=length(ps);float px=1.4/uR;vec3 col=vec3(0);float A=0.;
 vec3 ax=vec3(0,cos(inc),sin(inc)); // 자전축
 if(d<1.+px){float z=sqrt(max(0.,1.-min(d*d,1.)));vec3 G=vec3(ps,z);vec3 N=G;
  float ci=cos(inc),si=sin(inc);vec3 b=vec3(G.x,G.y*ci+G.z*si,-G.y*si+G.z*ci);float la=asin(clamp(b.y,-1.,1.)),lo=atan(b.x,b.z)+rot;
  if(gas>.5){lo+=.10*sin(t*.045)*sin(b.y*17.);}
  vec2 u=vec2(lo/6.2831853+.5,.5-la/3.14159265);float l=max(0.,log2(texW/(6.2831853*uR))-.35+.55*(1.-z));
  vec3 c=tx(M,u,l);
  if(bump>.01){float e=max(1.,exp2(l))*1.1/texW;float cl=max(.25,cos(la));float dx=dot(tx(M,u+vec2(e/cl,0),l)-tx(M,u-vec2(e/cl,0),l),vec3(.33)),dy=dot(tx(M,u-vec2(0,e*2.),l)-tx(M,u+vec2(0,e*2.),l),vec3(.33));
   vec3 E=normalize(cross(ax,G)+1e-4),No=cross(G,E);float av=dot(tx(M,u,6.),vec3(.33))+.06;N=normalize(G-(dx*E+dy*No)*bump*1.15/av*min(1.,.35+uR/260.));}
  float g=dot(G,Lr),nl=max(dot(N,Lr),0.);float day=smoothstep(-.14,.28,g);float sh=1.;
  if(ring>.5&&ring<2.5){float tt=-dot(G,ax)/dot(Lr,ax);if(tt>0.)sh=1.-.78*rings(length(G+Lr*tt)).a;}
  float dif=mix(nl,max(0.,(g+.18)/1.18),haze*.7);col=c*(dif*1.75*sh*vec3(1.,.97,.93)+vec3(.012,.016,.034));
  if(earth>.5){float sea=smoothstep(.0,.05,c.b-c.r*1.1);col=mix(col,c*vec3(.45,.8,1.)*(nl*1.7+.01),sea*.6);vec3 hv=normalize(Lr+vec3(0,0,1));col+=sea*vec3(1.,.92,.8)*pow(max(dot(G,hv),0.),70.)*.9*day;
   float k=texture(CL,u+vec2(t*.0012,0.)).r;float ks=texture(CL,u+vec2(t*.0012+.004,.003)).r;k=smoothstep(.10,.85,k);col*=1.-.5*smoothstep(.2,.9,ks)*(1.-k);col=mix(col,vec3(1.)*(max(g,0.)*1.7+.012),k*.95);
   vec3 ni=tx(NI,u,max(l-1.,0.));ni=max(ni-vec3(.004,.004,.012),0.);col+=ni*vec3(9.,6.2,3.2)*(1.-smoothstep(-.16,.06,g))*(1.-k*.7);}
  if(emit>0.){float hot=smoothstep(.12,.75,c.r-c.b*.6);col+=c*hot*emit*(1.15+.25*sin(t*1.3+la*9.+lo*5.));}
  float fr=pow(1.-z,2.4);vec3 at=air*(day*1.25+.02);col=mix(col,at,clamp(fr*ak*.85,0.,.92));col+=air*ak*.10*day*(1.-z);
  col+=vec3(.10,.13,.30)*pow(1.-z,4.)*(1.-day)*.35; // 어두운 쪽 가장자리 별빛
  A=smoothstep(1.+px,1.-px,d);col*=A;}
 // 바깥 대기 빛
 if(ak>0.){float h=max(d-1.,0.);float dy=smoothstep(-.55,.75,dot(normalize(vec3(ps,.25)),Lr));float hal=(exp(-h*26.)*.75+exp(-h*7.)*.20)*ak*dy*step(1.-px,d);hal*=smoothstep(.42,.2,h);col+=air*hal*(1.-A);}
 if(ring>.5){float zz=-p.y*ax.y/ax.z;vec3 rp=vec3(p,zz);float rr=length(rp);vec4 rg=rings(rr);if(rg.a>0.){float along=dot(rp,Lr);float per=length(rp-Lr*along);float s=along<0.?smoothstep(.96,1.04,per):1.;float lit=.35+1.15*abs(dot(ax,Lr));vec3 rc=rg.rgb*(s*lit*1.35+.015);
   bool front=d>1.||zz>sqrt(max(0.,1.-d*d));if(front){col=mix(col,rc,rg.a);A=max(A,rg.a);col=mix(col,col,1.);}else if(A<1.){float k=(1.-A)*rg.a;col+=rc*k;A+=k;}}}
 col=1.-exp(-col*1.25);col=sqrt(col);float al=A;if(thumb>.5){float v=smoothstep(1.27,1.08,length(q));if(ring<.5)col*=mix(v,1.,A);al=max(A,max(col.r,max(col.g,col.b)));}o=vec4(col,al)*alpha;}`);
const pSun=prog(QUAD,H+NOISE+`in vec2 q;out vec4 o;uniform sampler2D M;uniform float uR,t,alpha,thumb,rot;void main(){float d=length(q);vec3 c=vec3(0);float A=0.;float px=1.5/uR;
 if(d<1.+px){float z=sqrt(max(0.,1.-min(1.,d*d)));vec3 b=vec3(q,z);float n=fbm(b*5.+vec3(0,0,t*.10));vec2 u=vec2((atan(b.x,b.z)+rot)/6.2831853+.5,.5-asin(clamp(b.y,-1.,1.))/3.14159);u+=(vec2(n3(b*9.+t*.25),n3(b*9.+7.-t*.22))-.5)*.012;vec3 m=texture(M,u).rgb;m*=m;
  float gr=fbm(b*22.+vec3(t*.12));c=m*(1.25+1.5*gr)*vec3(1.35,1.05,.8);c+=vec3(1.,.42,.08)*pow(1.-z,1.7)*1.25;c+=vec3(1.,.75,.35)*smoothstep(.58,.9,n)*.5;A=smoothstep(1.+px,1.-px,d);c*=A;}
 float h=max(d-1.,0.);float a=atan(q.y,q.x);vec3 rp=vec3(cos(a)*3.,sin(a)*3.,d*1.4-t*.22);float ray=fbm(rp*1.6);float cor=exp(-h*3.6)*(.35+1.1*ray*ray*1.6)+exp(-h*14.)*.9;cor*=smoothstep(1.35,.5,h);c+=vec3(1.,.42,.10)*cor*(1.-A)*.95+vec3(1.,.7,.35)*exp(-h*20.)*(1.-A)*.5;
 c=sqrt(1.-exp(-c*1.2));float al=A;if(thumb>.5){c*=mix(smoothstep(1.76,1.3,d),1.,A);al=max(A,max(c.r,max(c.g,c.b)));}o=vec4(c,al)*alpha;}`);
const pTail=prog(QUAD,H+NOISE+`in vec2 q;out vec4 o;uniform float t,alpha,thumb;uniform vec3 air;void main(){vec2 dir=normalize(vec2(.62,.78));float x=dot(q,dir),y=dot(q,vec2(-dir.y,dir.x));float d=length(q);
 float c1=exp(-d*1.5)*.34;float w=.55+max(x,0.)*.30;float n=fbm(vec3(y*3.2/w,x*.9-t*.5,t*.1));float n2=fbm(vec3(y*9./w,x*.6-t*.9,2.));float tl=smoothstep(-.6,.9,x)*exp(-x*.42)*exp(-y*y/(w*w)*1.6)*(.22+n*.75);float ion=smoothstep(-.2,.6,x)*exp(-x*.28)*exp(-pow((y+.05*x*x*.3)/(.16+x*.05),2.))*(.4+n2);
 vec3 c=air*c1+mix(vec3(1.,.93,.8),air,.35)*tl*.85+vec3(.3,.6,1.)*ion*.7;c*=smoothstep(4.2,2.8,d);if(thumb>.5)c*=smoothstep(1.35,.95,length(q*.27/1.-vec2(.27,.31)*.98));c=sqrt(1.-exp(-c));o=vec4(c,thumb>.5?max(c.r,max(c.g,c.b)):0.)*alpha;}`);
const pTex=prog(QUAD,H+`in vec2 q;out vec4 o;uniform sampler2D M;uniform float rot,inc,roll,alpha,thumb,spinK,gain;void main(){float c=cos(roll),s=sin(roll);vec2 p=mat2(c,-s,s,c)*q;p.y/=inc;float a=rot*spinK;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;vec2 u=p*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)discard;vec3 k=texture(M,u).rgb*gain;k*=smoothstep(1.,.86,length(p));o=vec4(k,max(k.r,max(k.g,k.b))*(thumb>.5?1.:.55))*alpha;}`);
const pPul=prog(QUAD,H+NOISE+`in vec2 q;out vec4 o;uniform float t,alpha,thumb;void main(){float d=length(q);vec3 c=vec3(0);float w=t*1.5;vec3 ax=normalize(vec3(sin(w)*.75,.9,cos(w)*.75));vec2 a2=ax.xy;float la=length(a2);vec2 u=a2/la;float x=dot(q,u),y=dot(q,vec2(-u.y,u.x));float cone=.02+abs(x)*.085;float bm=exp(-y*y/(cone*cone))*exp(-abs(x)*.75)*(.55+.45*fbm(vec3(x*3.-t*3.*sign(x),y*9.,1.)));bm*=.6+.9*max(0.,ax.z*sign(x)*.7+.4);
 c+=vec3(.45,.75,1.)*bm*1.5;float n=fbm(vec3(q*2.3,t*.06)),n2=fbm(vec3(q*4.6+n*1.6,3.));float sh=exp(-d*d*1.7);c+=(vec3(.75,.22,.5)*pow(n2,2.2)*2.+vec3(.15,.4,.9)*n*n*1.1)*sh*.85;for(int i=0;i<4;i++){float r=.24+.2*float(i)+.05*n;float e=length(q*vec2(1.,2.1));c+=vec3(.4,.7,1.)*exp(-pow((e-fract(r+t*.05)*1.2)*22.,2.))*.12*(1.-fract(r+t*.05));}
 c+=vec3(.75,.9,1.)*(exp(-d*d*420.)*4.+exp(-d*15.)*1.3+exp(-d*5.)*.25);c*=smoothstep(1.5,1.,d);c=sqrt(1.-exp(-c));o=vec4(c,thumb>.5?max(c.r,max(c.g,c.b)):0.)*alpha;}`);
const pHole=prog(FULL,H+NOISE+`in vec2 q;out vec4 o;uniform float t;void main(){vec2 p=q*7.4;vec3 ro=vec3(0,2.35,-15.),f=normalize(-ro),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 rd=normalize(f*2.05+(r*p.x+u*p.y)*.137);vec3 pos=ro,v=rd;vec3 col=vec3(0);float T=1.;vec3 hv=cross(pos,v);float h2=dot(hv,hv);float mn=99.;
 for(int i=0;i<90;i++){float R=length(pos);mn=min(mn,R);if(R<1.||R>26.)break;float dt=clamp(R*.13,.06,1.2);if(abs(pos.y)<.6)dt=min(dt,.07+.32*abs(pos.y)+.02*R);v+=-1.5*h2*pos/pow(R,5.)*dt;vec3 np=pos+v*dt;
  if(pos.y*np.y<0.){float k=pos.y/(pos.y-np.y);vec3 c=mix(pos,np,k);float rr=length(c.xz);if(rr>2.5&&rr<7.4){float a=atan(c.z,c.x);float w=2.6/pow(rr,1.5);float n=fbm(vec3(rr*3.1,cos(a+w*t*2.2)*2.2,sin(a+w*t*2.2)*2.2));float n2=fbm(vec3(rr*9.,cos(a+w*t*2.2)*1.2,sin(a+w*t*2.2)*1.2+5.));float den=smoothstep(2.5,3.1,rr)*smoothstep(7.4,4.4,rr)*(.25+1.35*n*n2*2.2);float dop=1.+.62*dot(normalize(vec3(-c.z,0,c.x)),normalize(v))*-1.;float tem=pow(3./rr,1.1)*dop;vec3 e=mix(vec3(1.,.28,.05),vec3(1.,.86,.62),clamp(tem*.85-.1,0.,1.))*den*pow(dop,2.6)*2.3*pow(3./rr,.9);col+=T*e;T*=1.-clamp(den*.75,0.,.95);}}
  pos=np;if(T<.02)break;}
 float g=exp(-pow((mn-1.55)*4.2,2.));col+=T*vec3(1.,.72,.42)*g*.22;float A=length(pos)<1.05||mn<1.02?1.:0.;col=sqrt(1.-exp(-col*1.15));o=vec4(col,max(A*.98,max(col.r,max(col.g,col.b))));}`);
const pCopy=prog(QUAD,H+`in vec2 q;out vec4 o;uniform sampler2D M;uniform float roll,alpha,uE;void main(){float c=cos(roll),s=sin(roll);vec2 p=mat2(c,-s,s,c)*q/uE;vec4 k=texture(M,p*.5+.5);o=k*smoothstep(1.,.82,length(p))*alpha;}`);

const qb=gl.createVertexArray();gl.bindVertexArray(qb);let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const NS=520,sv=gl.createVertexArray();gl.bindVertexArray(sv);{const a=[];for(let i=0;i<NS;i++){const r=.06+Math.pow(Math.random(),.6)*1.15,t=Math.random()*6.2832;const s=[Math.cos(t)*r,Math.sin(t)*r,Math.random(),Math.pow(Math.random(),2.2)];for(const c of [[0,-1],[1,-1],[0,1],[0,1],[1,-1],[1,1]])a.push(...s,c[0],c[1],0)}
 b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,16)}
const HB=window.KJ_THUMB?512:480,ht=gl.createTexture(),hf=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,ht);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,HB,HB,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,hf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ht,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);

/* 그림 불러오기: 필요한 것만, 오래된 것은 비우기 */
const T=new Map(),ani=gl.getExtension('EXT_texture_filter_anisotropic');
const black=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,black);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([5,6,16,255]));
const viaImg=url=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});
function load(path){let e=T.get(path);if(e){e.use=performance.now();return e.p}
 e={tex:null,use:performance.now(),w:1,at:0};T.set(path,e);
 e.p=fetch(path).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(x=>createImageBitmap(x,{colorSpaceConversion:'none',premultiplyAlpha:'none'})).catch(()=>viaImg(path)).then(im=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  const eq=path.startsWith('tex/')&&im.width===im.height*2;gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,eq?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(ani)gl.texParameterf(gl.TEXTURE_2D,ani.TEXTURE_MAX_ANISOTROPY_EXT,4);
  e.w=im.width;e.tex=t;e.at=performance.now();im.close&&im.close();trim()}).catch(()=>{T.delete(path)});return e.p}
function trim(){if(T.size<=11)return;const a=[...T.entries()].filter(x=>x[1].tex).sort((x,y)=>x[1].use-y[1].use);while(T.size>11&&a.length){const [k,e]=a.shift();if(performance.now()-e.use<1500)break;gl.deleteTexture(e.tex);T.delete(k)}}
const need=d=>{const a=[];if(d.tex)a.push(load('tex/'+d.tex+'.jpg'));if(d.kind==='earth')a.push(load('tex/clouds.jpg'),load('tex/night.jpg'));if(d.ring===1)a.push(load('tex/ring.png'));return Promise.all(a)};
const get=p=>{const e=T.get(p);if(!e){load(p);return null}e.use=performance.now();return e.tex?e:null};
let W=1,Hh=1,dpr=1,t0=performance.now();
function resize(){dpr=window.KJ_THUMB?1:Math.min(2,window.devicePixelRatio||1)*(Sky_q);W=cv.clientWidth||innerWidth;Hh=cv.clientHeight||innerHeight;cv.width=W*dpr|0;cv.height=Hh*dpr|0}
let Sky_q=1,slow=0;
const bind=(u,tex,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(u,i)};
const quad=(P,x,y,r,E)=>{gl.uniform2f(P.u.uRes,cv.width,cv.height);gl.uniform2f(P.u.uC,x*dpr,y*dpr);gl.uniform1f(P.u.uR,r*dpr);gl.uniform1f(P.u.uE,E);};
function body(o,time){const d=o.d,x=o.x,y=o.y,r=Math.max(o.r,.5);let a=o.a==null?1:o.a;if(a<=0)return;const th=window.KJ_THUMB?1:0;const rot=(d.rot||0)+time*(d.spin||.03)*(o.sp==null?1:o.sp);
 let e=null;if(d.tex){e=get('tex/'+d.tex+'.jpg');if(!e)return;a*=Math.min(1,(performance.now()-e.at)/500+th)}
 gl.bindVertexArray(qb);
 if(d.kind==='sun'){const P=pSun;gl.useProgram(P.p);quad(P,x,y,r,2.3);bind(P.u.M,e.tex,0);gl.uniform1f(P.u.t,time);gl.uniform1f(P.u.rot,rot);gl.uniform1f(P.u.alpha,a);gl.uniform1f(P.u.thumb,th);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return}
 if(d.kind==='neb'||d.kind==='gal'){const P=pTex,g=d.kind==='gal';gl.useProgram(P.p);quad(P,x,y,r,1);bind(P.u.M,e.tex,0);gl.uniform1f(P.u.rot,time*.02);gl.uniform1f(P.u.spinK,g?-1:.12);gl.uniform1f(P.u.inc,g?.52:1);gl.uniform1f(P.u.roll,d.roll);gl.uniform1f(P.u.gain,1.12);gl.uniform1f(P.u.alpha,a);gl.uniform1f(P.u.thumb,th);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return}
 if(d.kind==='pulsar'){const P=pPul;gl.useProgram(P.p);quad(P,x,y,r*1.15,1.5);gl.uniform1f(P.u.t,time);gl.uniform1f(P.u.alpha,a);gl.uniform1f(P.u.thumb,th);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return}
 if(d.kind==='hole'){gl.bindFramebuffer(gl.FRAMEBUFFER,hf);gl.viewport(0,0,HB,HB);gl.disable(gl.BLEND);gl.useProgram(pHole.p);gl.uniform1f(pHole.u.t,time*.5);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.enable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);
  const P=pCopy;gl.useProgram(P.p);quad(P,x,y,r,1.5);bind(P.u.M,ht,0);gl.uniform1f(P.u.roll,d.roll);gl.uniform1f(P.u.alpha,a);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return}
 if(d.kind==='comet'){const P=pTail;gl.useProgram(P.p);quad(P,x,y,r,4.2);gl.uniform1f(P.u.t,time);gl.uniform1f(P.u.alpha,a);gl.uniform1f(P.u.thumb,th);gl.uniform3fv(P.u.air,d.air);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 const P=pPl;gl.useProgram(P.p);quad(P,x,y,r,d.ring===2?3.8:d.ring?2.4:1.45);bind(P.u.M,e.tex,0);const E=d.kind==='earth';const c=E?get('tex/clouds.jpg'):null,n=E?get('tex/night.jpg'):null,rg=d.ring===1?get('tex/ring.png'):null;bind(P.u.CL,c?c.tex:black,1);bind(P.u.NI,n?n.tex:black,2);bind(P.u.RG,rg?rg.tex:black,3);
 const u=P.u,f=(k,v)=>gl.uniform1f(u[k],v);f('rot',rot);f('inc',d.inc);f('roll',d.roll);f('sq',d.sq||1);f('ak',d.ak||0);f('bump',d.bump||0);f('emit',d.emit||0);f('ring',d.ring===1&&!rg?0:d.ring||0);f('t',time);f('alpha',a);f('texW',e.w);f('earth',E?1:0);f('thumb',th);f('gas',d.gas||0);f('haze',d.haze||0);gl.uniform3fv(u.air,d.air);const L=o.L||[-.66,.44,.56],m=Math.hypot(...L);gl.uniform3f(u.L,L[0]/m,L[1]/m,L[2]/m);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
/* s: {bg:[a,b,mix],zoom,dim,van:[x,y](css px),bodies:[],T,len,star,glow:{x,y,r,c,k},scroll} */
function frame(s,time){gl.viewport(0,0,cv.width,cv.height);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,window.KJ_THUMB?0:1);gl.clear(gl.COLOR_BUFFER_BIT);
 const van=s.van||[W/2,Hh*.3];
 if(!window.KJ_THUMB){const A=get(`bg/bg${s.bg[0]}.jpg`),B=s.bg[2]>0?get(`bg/bg${s.bg[1]}.jpg`):A;const P=pBg;gl.useProgram(P.p);gl.bindVertexArray(qb);bind(P.u.A,(A||B||{tex:black}).tex,0);bind(P.u.B,(B||A||{tex:black}).tex,1);gl.uniform1f(P.u.mixK,s.bg[2]);gl.uniform1f(P.u.zoom,s.zoom||1);gl.uniform1f(P.u.dim,s.dim==null?1:s.dim);gl.uniform1f(P.u.asp,W/Hh);gl.uniform1f(P.u.scroll,s.scroll||0);gl.uniform2f(P.u.van,van[0]/W*2-1,1-van[1]/Hh*2);const g=s.glow||{x:0,y:0,r:1,c:[0,0,0],k:0};gl.uniform3fv(P.u.glow,g.c);gl.uniform4f(P.u.gp,g.x/W*2-1,1-g.y/Hh*2,g.r/Hh*2,g.k);gl.disable(gl.BLEND);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.enable(gl.BLEND)}
 const far=(s.bodies||[]).filter(o=>!o.near);for(const o of far)body(o,time);
 if(!window.KJ_THUMB&&s.star!==0){const P=pSt;gl.useProgram(P.p);gl.bindVertexArray(sv);gl.uniform2f(P.u.uRes,cv.width,cv.height);gl.uniform2f(P.u.uC,van[0]*dpr,van[1]*dpr);gl.uniform1f(P.u.T,(s.T||0)%1);gl.uniform1f(P.u.len,s.len||.002);gl.uniform1f(P.u.sc,Math.max(W,Hh)*dpr*.16);gl.uniform1f(P.u.wd,1.15*dpr);gl.uniform1f(P.u.amt,s.star==null?1:s.star);gl.drawArrays(gl.TRIANGLES,0,NS*6)}
 for(const o of (s.bodies||[]))if(o.near)body(o,time)}
/* 느린 기기에서는 해상도를 스스로 낮춤 */
function perf(dt){if(dt>.030)slow++;else slow=Math.max(0,slow-.5);if(slow>45&&Sky_q>.55){Sky_q*=.8;slow=0;resize()}}
return {ok:true,gl,cv,frame,resize,need,load,perf,get W(){return W},get H(){return Hh}};
})();
