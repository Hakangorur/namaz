// Kıble penceresi: telefon pencere gibi döner, Kâbe denizin ucunda kıble yönünde durur. index.html'deki yardımcıları kullanır.
// Tek üçgenlik çizim yüzeyi. ciz({ad:sayı|dizi}) bir kare basar.
const tuval=(cv,fs,ks)=>{const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return null;
 const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},pr=g.createProgram();
 g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,'precision highp float;'+fs));g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;
 g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const y={},o={k:ks,boy(){const w=Math.round(cv.clientWidth*o.k),h=Math.round(cv.clientHeight*o.k);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}g.viewport(0,0,w,h)},
  ciz(d){o.boy();d.R=[cv.width,cv.height];for(const n in d){const v=d[n],l=n in y?y[n]:y[n]=g.getUniformLocation(pr,n);if(l)typeof v=='number'?g.uniform1f(l,v):v.length==2?g.uniform2fv(l,v):v.length==3?g.uniform3fv(l,v):g.uniform3fv(l,v)}g.drawArrays(g.TRIANGLES,0,3)}};return o};
const renkler=()=>{const i=Math.min(3,Math.floor(S.n)),k=S.n-i;return P[i].map((v,j)=>lerp(v,P[i+1][j],k))};

const FS_K=`
uniform vec2 R;uniform float T,yaw,pit,on,gece,disk,fazA;uniform vec3 top,hor,wal,lig,gun;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*no(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
const vec3 KM=vec3(0.,7.6,47.);const vec3 KB=vec3(5.6,6.5,6.);
// gök: renk, bulut, yıldız, güneş ya da ay, kıbleden gelen ışık
vec3 gok(vec3 d,float ay){float e=max(d.y,0.);vec3 c=mix(hor,top,pow(clamp(e*1.55,0.,1.),.62));
 float az=atan(d.x,d.z);vec2 q=vec2(az*3.2,e*9.);float b=smoothstep(.46,.86,fb(q+vec2(T*.012,0.)))*smoothstep(.0,.12,e)*smoothstep(.75,.2,e);
 c=mix(c,mix(hor*1.08+lig*.12,vec3(1.),.28*(1.-gece)),b*mix(.62,.22,gece));
 if(ay>.5){vec2 g=vec2(az,e)*34.;vec2 i=floor(g);float r=h1(i);vec2 o=fract(g)-vec2(h1(i+3.),h1(i+9.))*.7-.15;c+=gece*step(.80,r)*smoothstep(.075,.0,length(o))*(.6+.4*sin(T*1.4+r*40.))*smoothstep(.02,.3,e);}
 float s=max(dot(d,gun),0.);c+=lig*(pow(s,18.)*.22+pow(s,240.)*.5)*step(.5,disk)*mix(1.,.45,gece);
 if(ay>.5){float a=acos(min(s,1.));c=mix(c,mix(vec3(1.,.95,.82),vec3(1.,.97,.88),gece),smoothstep(.034,.029,a)*step(.5,disk));}
 float k=abs(az);c+=vec3(1.,.74,.36)*(.34*exp(-k*2.1)*exp(-e*5.5)+on*ay*.34*exp(-k*8.)*exp(-e*1.3));
 return c;}
// Kâbe: kısa kutu testi. Dönen: uzaklık, normal yerel eksende
float kab(vec3 o,vec3 d,out vec3 n,out vec3 p){o-=KM;o.xz=ro(.62)*o.xz;d.xz=ro(.62)*d.xz;vec3 m=1./d,k=abs(m)*KB,t1=-m*o-k,t2=-m*o+k;float a=max(max(t1.x,t1.y),t1.z),b=min(min(t2.x,t2.y),t2.z);
 if(a>b||b<0.)return -1.;n=-sign(d)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz);p=o+d*a;return a;}
vec3 kabRenk(vec3 p,vec3 n,vec3 rd){vec3 L=gun;L.xz=ro(.62)*L.xz;float u=abs(n.x)>.5?p.z:p.x,w=abs(n.x)>.5?KB.z:KB.x,y=p.y+KB.y;
 float kiv=sin(u*5.2+.5*sin(u*2.1))*.5+.5,dif=max(dot(n,L),0.)*disk,sol=abs(n.x)>.5?.72:1.18;
 vec3 c=vec3(.030,.027,.030)*(.7+.6*kiv)*(1.+2.4*dif)*sol+hor*.030*sol;
 vec3 al=vec3(.98,.66,.22)*(.50+.55*dif+.30*sol)*mix(1.,.82,gece);
 // altın kuşak: üstte ve altta ince şerit, ortada geometrik örgü
 float b=y/13.;float ku=smoothstep(.665,.672,b)*smoothstep(.782,.775,b);if(ku>0.){float v=(b-.7235)/.05,x=u*1.15;vec2 g=vec2(fract(x)-.5,v*.5);float yl=abs(abs(g.x)+abs(g.y)-.30);float yl2=max(abs(g.x),abs(g.y));
  float o=max(smoothstep(.075,.03,yl),smoothstep(.17,.12,yl2));o=max(o,smoothstep(.84,.90,abs(v)));c=mix(c,al,ku*mix(.16,1.,o));}
 for(int i=0;i<1;i++){float x=mod(u,3.6)-1.8;float ra=length(vec2(x,(b-.605)*13.));c=mix(c,al*.9,smoothstep(.62,.54,ra)*(1.-.75*smoothstep(.42,.36,ra)*smoothstep(.16,.22,ra)));}
 // kapı, kuzeydoğu yüzünde
 if(abs(n.z)>.5){vec2 k=vec2(u+1.9,y-4.1);float a=max(abs(k.x)-1.0,abs(k.y)-1.9);c=mix(c,al*1.12*(.82+.18*step(.06,abs(k.x))*step(.10,abs(abs(k.y)-.7))),smoothstep(.05,-.05,a));c=mix(c,al*.55,smoothstep(.10,.0,abs(a-.16)));}
 c=mix(c,vec3(.78,.74,.68)*(.38+.5*dif+.2*sol)*mix(1.,.6,gece),smoothstep(.62,.5,y));
 c+=al*.10*exp(-abs(w-abs(u))*3.)*sol;c*=.86+.14*smoothstep(0.,2.4,y);
 return mix(c,hor,.07);}
// mermer meydan, alçak yuvarlak kaide
float mey(vec3 o,vec3 d,out vec3 p){p=vec3(0);if(d.y>=0.)return -1.;float t=(1.1-o.y)/d.y;p=o+d*t;return length(p.xz-KM.xz)<15.?t:-1.;}
vec3 dunya(vec3 o,vec3 d,float ay){vec3 n,p,q;float t=kab(o,d,n,p);if(t>0.)return kabRenk(p,n,d);
 float m=mey(o,d,q);if(m>0.){float r=length(q.xz-KM.xz);vec3 c=mix(vec3(.80,.77,.71),hor,.25)*mix(.92,.42,gece);c*=.93+.07*smoothstep(.02,.06,abs(fract(r*.4)-.5));vec2 l=ro(.62)*(q.xz-KM.xz);float g=max(abs(l.x)-KB.x,abs(l.y)-KB.z);c*=.45+.55*smoothstep(0.,3.4,g);c+=vec3(1.,.72,.36)*.20*exp(-g*.5)*(gece+on);return c;}
 // kaidenin yan yüzü
 vec2 oc=o.xz-KM.xz;float a=dot(d.xz,d.xz),b=dot(oc,d.xz),c=dot(oc,oc)-225.,h=b*b-a*c;if(h>0.){float s=(-b-sqrt(h))/a;float y=o.y+d.y*s;if(s>0.&&y>0.&&y<1.1)return mix(vec3(.70,.66,.60),hor,.3)*mix(.72,.36,gece)*(.7+.3*step(.12,abs(y-.75)));}
 return gok(d,ay);}
float kemer(vec2 p,vec2 b){ // sivri kemer: b.x yarı en, b.y omuz yüksekliği; p.y=0 taban
 float r=b.x*1.42,cx=r-b.x;float a=length(vec2(abs(p.x)+cx,p.y-b.y))-r;float s=max(abs(p.x)-b.x,-p.y);return p.y>b.y?a:s;}
void main(){vec2 f=gl_FragCoord.xy,u=(f-.5*R)/R.x; // yarı en .5
 float H=R.y/R.x;float alt=-.5*H+.205*H,om=min(.31*H-.425*1.345,.2*H);vec2 w=vec2(.425,om-alt);vec2 pp=u-vec2(0.,alt);
 float ic=kemer(pp,w),px=1./R.x;
 vec3 col;
 vec2 e=u-vec2(0.,alt+.33*(om+.42-alt));
 vec3 d=normalize(vec3(e,1.02));d.yz=ro(-pit)*d.yz;d.xz=ro(yaw)*d.xz;d.xz=d.xz;
 vec3 o=vec3(0.,3.4,0.);
 if(ic<.004){
  if(d.y>-.0005)col=dunya(o,d,1.);
  else{vec3 n,p,q;float tk=kab(o,d,n,p),tm=mey(o,d,q);float t=-o.y/d.y;vec2 z=(o+d*t).xz;
   vec2 oc=o.xz-KM.xz;float aa=dot(d.xz,d.xz),bb=dot(oc,d.xz),cc=dot(oc,oc)-225.,hh=bb*bb-aa*cc;float ty=hh>0.?(-bb-sqrt(hh))/aa:-1.;
   if(tk>0.||tm>0.||(ty>0.&&ty<t&&o.y+d.y*ty<1.1))col=dunya(o,d,1.);
   else{float u1=exp(-t*.012);vec2 a=vec2(0.);vec2 k=z*.55;
    a+=vec2(.8,.6)*cos(dot(k,vec2(.8,.6))*1.1+T*1.1)*.5;a+=vec2(-.5,.86)*cos(dot(k,vec2(-.5,.86))*1.9-T*1.3)*.42;a+=vec2(.96,-.28)*cos(dot(k,vec2(.96,-.28))*3.3+T*1.9)*.36;
    vec2 g=vec2(no(z*2.1+T*.5),no(z*2.1+31.-T*.4))-.5;a+=g*.8*smoothstep(40.,3.,t);
    vec3 N=normalize(vec3(a.x*.050*u1,1.,a.y*.085*u1));vec3 r=reflect(d,N);r.y=abs(r.y)+.004;float fr=.05+.95*pow(1.-max(dot(-d,N),0.),4.);
    vec3 dip=mix(top*.42,vec3(.02,.16,.19),.45)*mix(1.,.35,gece);vec3 y=dunya(vec3(z.x,0.02,z.y),normalize(r),0.);
    col=mix(dip,y,clamp(fr,0.,1.));
    float s=max(dot(normalize(r),gun),0.);col+=lig*pow(s,160.)*1.4*disk;
    float az=atan(d.x,d.z);col+=vec3(1.,.76,.40)*(.10+on*.42)*exp(-abs(az)*mix(6.,14.,on))*smoothstep(.35,.9,no(z*vec2(1.6,.5)+T*.7))*smoothstep(140.,20.,t);
    col=mix(hor*.94+vec3(1.,.74,.36)*.2*exp(-abs(az)*2.1),col,exp(-t*.0042));}}
  // nur sütunu
  float az=atan(d.x,d.z);float yk=smoothstep(-.02,.10,d.y);col+=on*vec3(1.,.82,.50)*exp(-pow(az*7.,2.))*yk*.16*(.85+.15*sin(T*.9+az*30.));
  // camın iç kenarında gölge
  col*=mix(.62,1.,smoothstep(-.0,-.045,ic));
 }
 // duvar: kesme taş, pencereden yayılan ışık, mermer pervaz
 vec3 isik=mix(hor,lig,.35)+on*vec3(.35,.22,.08);
 vec2 s=u*vec2(4.2,7.6);s.x+=.5*mod(floor(s.y),2.);vec2 ss=fract(s)-.5;float derz=smoothstep(.5,.485,abs(ss.x))*smoothstep(.5,.47,abs(ss.y));
 float tas=.86+.22*fb(u*9.+floor(s)*3.1)+.05*(no(u*170.)-.5);
 vec3 wc=wal*.42*tas*mix(.72,1.,derz)*mix(.9,1.06,h1(floor(s)));wc*=.42+1.15*exp(-max(ic,0.)*5.5);wc+=isik*wal*.65*exp(-max(ic,0.)*15.);
 float yer=smoothstep(alt,alt-.42,u.y);wc+=isik*wal*.30*yer*exp(-abs(u.x)*2.2);
 float dis=ic-.050;vec3 pc=vec3(.80,.73,.64)*mix(.55,.36,gece)+isik*.10;float eg=clamp(ic/.050,0.,1.);
 vec2 yon=normalize(vec2(kemer(pp+vec2(.004,0.),w)-kemer(pp-vec2(.004,0.),w),kemer(pp+vec2(0.,.004),w)-kemer(pp-vec2(0.,.004),w))+1e-5);
 pc*=.66+.42*dot(yon,normalize(vec2(-gun.x*.4,-1.)))*.5+.5*smoothstep(.55,.0,eg);pc*=.93+.14*fb(u*vec2(16.,30.));pc*=1.-.35*smoothstep(.10,.0,abs(eg-.62));pc+=vec3(1.,.8,.5)*smoothstep(.10,.0,eg)*(.16+.35*on);
 vec3 dv=mix(wc*(1.-.45*exp(-max(dis,0.)*26.)),pc,smoothstep(px,-px,dis));
 // denizlik
 vec2 ep=vec2(abs(u.x)-.482,abs(u.y-alt+.020)-.022);float dn=max(ep.x,ep.y);vec3 mc=vec3(.90,.84,.76)*mix(.74,.46,gece)*(.90+.18*fb(u*vec2(7.,40.)));mc*=mix(.62,1.12,smoothstep(alt-.040,alt+.0,u.y));mc+=isik*.16*exp(-abs(u.x)*3.)*(1.+on);
 dv*=1.-.42*smoothstep(.07,.0,max(ep.x,alt-.042-u.y))*step(u.y,alt-.040);
 col=mix(dv,col,smoothstep(px,-px,ic));col=mix(col,mc,smoothstep(px,-px,dn));
 col=col/(1.+.18*col);col+=(h1(f+fract(T))-.5)*.012;gl_FragColor=vec4(pow(max(col,0.),vec3(1./1.12)),1.);}`;

let pen=null,ky=0,kv=0,kp=0,kon=0,kSon=0,kRaf=0,kK=null,kOff=null,kPus=0,kTam=0,kSes='',kBak=null,kPit=0,surX=null,kElle=0,kBekT=0,slK=16;
const kAcik=()=>$('kb').open;
// Telefonun baktığı yön: üst kenar ile arka yüzün toplamı, yatık da dik de tutulsa aynı yönü verir
const bakis=(al,be,ga)=>{const a=al*DR,b=be*DR,g=ga*DR,sA=Math.sin(a),cA=Math.cos(a),sB=Math.sin(b),cB=Math.cos(b),sG=Math.sin(g),cG=Math.cos(g);
 return mod(Math.atan2(-cB*sA-(cA*sG+sA*sB*cG),cB*cA-(sA*sG-cA*sB*cG))/DR,360)};
const pusula=e=>{if(e.alpha==null)return;const be=e.beta??60,ga=e.gamma??0,y=bakis(e.alpha,be,ga),w=e.webkitCompassHeading;
 if(w!=null){if(e.webkitCompassAccuracy<0)return;const f=fark(w,y);if(kOff==null)kOff=f;else if(be<70&&be>-10&&Math.abs(ga)<35)kOff+=fark(f,kOff)*.06}
 else{if(!e.absolute&&e.type!='deviceorientationabsolute')return;kOff=0}
 const h=mod(y+kOff+SAP,360);kBak=kBak==null?h:mod(kBak+fark(h,kBak)*.22,360);kPit=lerp(kPit,Math.max(-.16,Math.min(.2,(be-78)*DR*.45)),.15);if(!kPus){kPus=1;kv=0;kElle=0;clearTimeout(kBekT)}};
const kKonus=k=>{if(typeof anlat=='function'&&kSes!=k){kSes=k;anlat('k-'+k)}};
const kYaz=()=>{if(!kK)return;const q=kPus?fark(kK.y,kBak):-ky/DR,a=Math.abs(q),h=$('kbb'),p=$('kbp');let b,n;
 if(kPus){const tam=kTam?a<9:a<5;if(tam&&!kTam){buzz([60,50,60]);sesle('dol');kKonus('tam')}kTam=tam?1:0;
  b=tam?'Kıble burası':a<20?`Az daha ${q>0?'sağa':'sola'}`:a>150?'Arkana dön':`${q>0?'Sağa':'Sola'} dön`;n=tam?'Yüzün Kâbe’ye dönük':'Telefonu dik tut, yavaşça dön'}
 else{b=!kBekle&&kK.c?kibYaz(kK):'Kıble';n=kBekle?'Telefonu dik tut, yavaşça dön':'Pusula yok. Parmağınla kaydırıp bakabilirsin.'}
 if(h.textContent!=b)h.textContent=b;if(p.textContent!=n)p.textContent=n;$('kb').classList.toggle('tam',!!kTam);$('kb').classList.toggle('uzun',b.length>18);
 $('sol').classList.toggle('var',!kTam&&kPus&&q<=-5);$('sag').classList.toggle('var',!kTam&&kPus&&q>=5);$('ktu').setAttribute('aria-label',kTam?'Pencerede Kâbe görünüyor':'Pencereden deniz görünüyor')};
let kBekle=0;
const kCiz=()=>{if(!pen)return;const r=renkler(),c=kK.c,az=c?fark(c[1],kK.y)*DR:2,yu=c?.[0]=='yıldız'?.72:c?.[0]=='ay'?.42:kK.yuk??.4;
 pen.ciz({T:kSon/1e3%900,yaw:ky,pit:kp,on:kon,gece:Math.max(0,Math.min(1,-(kK.yuk/DR)/11)),disk:c&&c[0]!='yıldız'?1:0,top:r.slice(0,3),hor:r.slice(3,6),wal:r.slice(6,9),lig:r.slice(9,12),gun:[Math.sin(az)*Math.cos(yu),Math.sin(yu),Math.cos(az)*Math.cos(yu)]})};
const kDon=n=>{if(!kAcik())return;const h=n-kSon,d=Math.min(.05,h/1e3),z=s=>1-Math.exp(-d*s);kSon=n;
 if(kPus){const hd=-fark(kK.y,kBak)*DR;ky+=fark(hd/DR,ky/DR)*DR*(still?1:z(9))}
 else if(surX==null){if(!kElle&&!kBekle)ky=still?0:ky*Math.exp(-d*.95);else ky+=kv*d,kv*=Math.exp(-d*3)}
 kp=lerp(kp,kPus?kPit:0,z(5));kon=lerp(kon,Math.max(0,1-Math.abs(ky)/(9*DR))*(kPus?kTam:.8),z(2.4));
 kYaz();kCiz();if(h<200&&pen){slK=slK*.92+h*.08;if(slK>24&&pen.k>.55){pen.k*=.86;slK=16}}
 kRaf=requestAnimationFrame(kDon)};
const kAc=()=>{kK=kible();const il=IL.find(x=>x[0]==S.il)||IL[0],o=gokte(Date.now(),+il[1],+il[2]);kK.yuk=o.g[1]*DR;
 kBak=null;kOff=null;kPus=0;kTam=0;kSes='';kElle=0;kv=0;kon=0;ky=-62*DR;kBekle=1;$('kb').showModal();document.body.classList.add('dur');
 pen=pen||tuval($('ktu'),FS_K,Math.min(devicePixelRatio||1,1.5));kSon=performance.now();sesDurum();
 const D=window.DeviceOrientationEvent,dinle=()=>{for(const a of['deviceorientation','deviceorientationabsolute'])addEventListener(a,pusula)},yok=()=>{kBekle=0;if(typeof anlatSus=='function')anlatSus()},bek=()=>{dinle();clearTimeout(kBekT);kBekT=setTimeout(yok,1800)};
 if(D&&navigator.maxTouchPoints>0)kKonus('ara');
 if(!D||!(navigator.maxTouchPoints>0))yok();else if(D.requestPermission)D.requestPermission().then(r=>r=='denied'?yok():bek()).catch(yok);else bek();
 cancelAnimationFrame(kRaf);kRaf=requestAnimationFrame(kDon)};
$('kib').onclick=kAc;$('kbt').onclick=()=>$('kb').close();
$('kb').addEventListener('close',()=>{cancelAnimationFrame(kRaf);clearTimeout(kBekT);document.body.classList.remove('dur');for(const a of['deviceorientation','deviceorientationabsolute'])removeEventListener(a,pusula);if(typeof anlatSus=='function')anlatSus();sesDurum();kick()});
{const t=$('ktu');let sx=0,sz=0;t.onpointerdown=e=>{if(kPus)return;surX=sx=e.clientX;sz=e.timeStamp;kElle=1;kBekle=0;kv=0;t.setPointerCapture(e.pointerId)};
 t.onpointermove=e=>{if(surX==null)return;const g=-(e.clientX-sx)/t.clientWidth*.86;ky=fark((ky+g)/DR,0)*DR;kv=.6*g/Math.max(.008,(e.timeStamp-sz)/1e3);sx=e.clientX;sz=e.timeStamp};t.onpointerup=t.onpointercancel=()=>{surX=null}}
