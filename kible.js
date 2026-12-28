// Kıble: ana ekrandaki denize bakan kapıya yaklaşılır. Telefon döndükçe kapıdan görünen manzara gerçek yönüyle kayar, Kâbe kıble yönünde sabit durur.
// Manzara ana sahnenin GL bağlamında bir dokuya çizilir, sahnenin gölgelendiricisi onu kapının içine koyar.
// Tek üçgenlik çizim yüzeyi. ciz({ad:sayı|dizi}) bir kare basar.
const prog=(g,fs)=>{const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},pr=g.createProgram();
 g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,'precision highp float;'+fs));g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;
 const y={};return{ciz(d){g.useProgram(pr);for(const n in d){const v=d[n],l=n in y?y[n]:y[n]=g.getUniformLocation(pr,n);if(l)typeof v=='number'?g.uniform1f(l,v):v.length==2?g.uniform2fv(l,v):g.uniform3fv(l,v)}g.drawArrays(g.TRIANGLES,0,3)}}};
const tuval=(cv,fs,ks)=>{const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return null;const p=prog(g,fs);if(!p)return null;
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const o={k:ks,ciz(d){const w=Math.round(cv.clientWidth*o.k),h=Math.round(cv.clientHeight*o.k);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);d.R=[w,h];p.ciz(d)}};return o};
const renkler=()=>{const i=Math.min(3,Math.floor(S.n)),k=S.n-i;return P[i].map((v,j)=>lerp(v,P[i+1][j],k))};

const FS_K=`
uniform vec2 R;uniform float T,on,gece,disk;uniform vec3 sg,yk,ile,top,hor,wal,lig,gun;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*no(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
const vec3 KM=vec3(0.,7.6,47.);const vec3 KB=vec3(5.6,6.5,6.);
// Dört yanın manzarası, açı uzayında: arkada şehir, yanlarda kıyı, yelkenliler, fener. Martılar kıbleye uçar.
float sar(float a){return mod(a+3.14159,6.28318)-3.14159;}
float yel(vec2 q){float g=max(abs(q.x)-.62+.35*max(.18-q.y,0.)*2.,abs(q.y-.09)-.09);float a=max(max(-(q.x-.04),q.y-1.5+q.x*2.0),.26-q.y);float b=max(max(q.x+.04,q.y-1.25-q.x*2.1),.30-q.y);return min(g,min(a,b));}
vec3 manzara(vec3 c,float az,vec3 d){float e=d.y,k=abs(az);vec3 uz=mix(hor,mix(top*.55,wal,.35),.42)*mix(1.,.72,gece),yz=mix(hor,mix(top*.32,wal*.6,.4),.66)*mix(1.,.62,gece);float px=1.6/R.y;
 vec2 y=vec2(d.x,d.z)*3.1;float s=smoothstep(1.15,2.0,k);float h1_=s*(.018+.085*fb(y+4.)),h2_=smoothstep(1.7,2.5,k)*(.006+.055*fb(y*2.3+11.));
 c=mix(c,uz,smoothstep(px,-px,e-h1_));c=mix(c,yz,smoothstep(px,-px,e-h2_));
 // arkadaki şehir: kubbeler ve minareler
 float x=sar(az-3.14159);if(abs(x)<.42){float m=abs(x),v=length(vec2(x,(e-.058)*1.05))-.052;v=min(v,length(vec2(m-.062,e-.046))-.026);v=min(v,max(m-.092,e-.060));v=min(v,length(vec2(m-.098,e-.034))-.016);
  float n=min(abs(m-.108),abs(m-.158));float t=max(n-.0042,e-.165);t=min(t,max(n-.0042+(e-.165)*.16,max(e-.190,.165-e)));t=min(t,max(n-.0068,abs(e-.120)-.0028));t=min(t,max(n-.0068,abs(e-.145)-.0024));v=min(v,t);v=min(v,max(abs(x)-.0014,abs(e-.118)-.014));
  float ev=.018+.026*h1(vec2(floor(x*46.),3.));v=min(v,e-ev*smoothstep(.42,.25,m));c=mix(c,yz*.86,smoothstep(px,-px,v));
  float w=step(.62,h1(floor(vec2(x*150.,e*190.))))*step(e,ev*.8)*step(.006,e);c+=vec3(1.,.70,.32)*w*gece*.55;}
 // yelkenliler
 for(int i=0;i<4;i++){float f=float(i);float a0=i==0?.72:i==1?-.98:i==2?1.62:-2.12;float o=i==0?.052:i==1?.034:i==2?.040:.046;vec2 q=vec2(sar(az-a0-.012*sin(T*.05+f*2.)),e+.002)/o;float ro_=.05*sin(T*.7+f*1.9);q.x+=q.y*ro_;if(abs(q.x)<1.2&&q.y<2.){float v=yel(q);vec3 b=q.y<.22?mix(vec3(.30,.13,.08),hor,.18):mix(vec3(1.,.97,.90),hor,.16)*(q.x>0.?1.:.84);c=mix(c,b*mix(1.,.40,gece),smoothstep(px/o,-px/o,v));}}
 // fener
 {float a=sar(az+1.52);if(abs(a)<.3){float v=max(abs(a)-.0085+e*.028,e-.098);float ka=e-.020*smoothstep(.065,.0,abs(a))*(.7+.6*no(vec2(a*70.,2.)));vec3 b=mix(vec3(.92,.90,.86),vec3(.72,.16,.12),step(.5,fract(e*30.)));c=mix(c,mix(b,hor,.2)*mix(1.,.36,gece),smoothstep(px,-px,v));c=mix(c,yz*.8,smoothstep(px,-px,ka));float ya=.35+.65*pow(max(sin(T*1.1),0.),6.);float r=length(vec2(a,e-.104));c=mix(c,vec3(.25,.20,.18),smoothstep(px,-px,r-.0075));c+=vec3(1.,.84,.5)*(exp(-r*90.)*1.2+exp(-r*18.)*.3)*ya*mix(.25,1.,gece);}}
 // martılar: iki yandan kıbleye doğru süzülür
 for(int i=0;i<6;i++){float f=float(i),yn=mod(f,2.)<.5?1.:-1.,u=fract(T*.022+f*.37);float a0=yn*mix(2.3,.12,u),e0=.17+.05*sin(f*2.3)+.018*sin(T*.6+f*3.);vec2 q=vec2(sar(az-a0),e-e0)/(.036+.010*sin(f*1.7));float m=abs(q.x);if(m<1.1){float kn=.42*sin(T*(3.2+f*.2)+f*2.)*smoothstep(.2,.9,sin(T*.45+f))+.16;float g=abs(q.y-(m*kn*1.6-m*m*kn*1.1))-.075*(1.-m);c=mix(c,mix(vec3(.97),hor,.12)*mix(.9,.5,gece)*(m<.12?.8:1.),smoothstep(.05,-.03,max(g,m-1.))*smoothstep(0.,.08,u)*smoothstep(1.,.92,u));}}
 return c;}
// gök: renk, bulut, yıldız, güneş ya da ay, kıbleden gelen ışık
vec3 gok(vec3 d,float ay){float e=max(d.y,0.);vec3 c=mix(hor,top,pow(clamp(e*1.55,0.,1.),.62));
 float az=atan(d.x,d.z);vec2 q=d.xz/(e+.16)*1.15;float b=smoothstep(.50,.92,fb(q+vec2(T*.010,T*.004)))*smoothstep(.0,.13,e)*smoothstep(1.1,.5,e);
 c=mix(c,mix(hor*1.08+lig*.12,vec3(1.),.28*(1.-gece)),b*mix(.62,.22,gece));
 if(ay>.5){vec2 g=vec2(az,e)*34.;vec2 i=floor(g);float r=h1(i);vec2 o=fract(g)-vec2(h1(i+3.),h1(i+9.))*.7-.15;c+=gece*step(.80,r)*smoothstep(.075,.0,length(o))*(.6+.4*sin(T*1.4+r*40.))*smoothstep(.02,.3,e);}
 float s=max(dot(d,gun),0.);c+=lig*(pow(s,18.)*.22+pow(s,240.)*.5)*step(.5,disk)*mix(1.,.45,gece);
 if(ay>.5){float a=acos(min(s,1.));c=mix(c,mix(vec3(1.,.95,.82),vec3(1.,.97,.88),gece),smoothstep(.034,.029,a)*step(.5,disk));}
 float k=abs(az);c+=vec3(1.,.74,.36)*(.34*exp(-k*2.1)*exp(-e*5.5)+on*ay*.34*exp(-k*8.)*exp(-e*1.3));
 return manzara(c,az,d);}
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
void main(){vec2 f=gl_FragCoord.xy,u=(f-.5*R)/R.x;
 vec3 d=normalize(sg*u.x+yk*u.y+ile*1.02),o=vec3(0.,3.4,0.),col;
 if(d.y>-.0005)col=dunya(o,d,1.);
 else{vec3 n,p,q;float tk=kab(o,d,n,p),tm=mey(o,d,q);float t=-o.y/d.y;vec2 z=(o+d*t).xz;
  vec2 oc=o.xz-KM.xz;float aa=dot(d.xz,d.xz),bb=dot(oc,d.xz),cc=dot(oc,oc)-225.,hh=bb*bb-aa*cc;float ty=hh>0.?(-bb-sqrt(hh))/aa:-1.;
  if(tk>0.||tm>0.||(ty>0.&&ty<t&&o.y+d.y*ty<1.1))col=dunya(o,d,1.);
  else if(z.y+4.1-.625*abs(z.x)>0.){vec2 l=z-KM.xz;float r=length(l);col=mix(vec3(.74,.71,.65),hor,.22)*mix(.86,.34,gece);col*=.94+.06*smoothstep(.01,.03,abs(fract(r/1.25)-.5));col=mix(col,col*.62,step(fract(r*.1),.045));col=mix(hor*.94,col,exp(-t*.006));}
  else{float u1=exp(-t*.012);vec2 a=vec2(0.);vec2 k=z*.55;
   a+=vec2(.8,.6)*cos(dot(k,vec2(.8,.6))*1.1+T*1.1)*.5;a+=vec2(-.5,.86)*cos(dot(k,vec2(-.5,.86))*1.9-T*1.3)*.42;a+=vec2(.96,-.28)*cos(dot(k,vec2(.96,-.28))*3.3+T*1.9)*.36;
   vec2 g=vec2(no(z*2.1+T*.5),no(z*2.1+31.-T*.4))-.5;a+=g*.8*smoothstep(40.,3.,t);
   // dalga eğimi bakış yönüne göre: yansıma her yanda aynı davranır
   vec2 yo=normalize(d.xz),ya=vec2(yo.y,-yo.x);vec2 sl=ya*dot(a,ya)*.050+yo*dot(a,yo)*.085;
   vec3 N=normalize(vec3(sl.x*u1,1.,sl.y*u1));vec3 r=reflect(d,N);r.y=abs(r.y)+.004;float fr=.05+.95*pow(1.-max(dot(-d,N),0.),4.);
   vec3 dip=mix(top*.42,vec3(.02,.16,.19),.45)*mix(1.,.35,gece);vec3 y=dunya(vec3(z.x,0.02,z.y),normalize(r),0.);
   col=mix(dip,y,clamp(fr,0.,1.));float s=max(dot(normalize(r),gun),0.);col+=lig*pow(s,160.)*1.4*disk;
   float az=atan(d.x,d.z);col+=vec3(1.,.76,.40)*(.16+on*.16)*exp(-abs(az)*mix(3.6,9.,on))*smoothstep(.45,.9,no(z*vec2(5.,2.2)+T*.9))*smoothstep(140.,20.,t);
   col=mix(hor*.94+vec3(1.,.74,.36)*.2*exp(-abs(az)*2.1),col,exp(-t*.0042));}}
 float az=atan(d.x,d.z);col+=on*vec3(1.,.82,.50)*exp(-pow(az*7.,2.))*smoothstep(-.02,.10,d.y)*.16*(.85+.15*sin(T*.9+az*30.));
 col=col/(1.+.18*col);col+=(h1(f+fract(T))-.5)*.012;gl_FragColor=vec4(pow(max(col,0.),vec3(1./1.12)),1.);}`;

// Işığı önceden hesaplanmış manzara (manzara/ klasörü, Blender ile çizildi): pg dört yan, po kıble yönünün yüksek çözünürlüklü parçası. Su, yıldız, martı ve ışık burada kıpırdar.
const FS_P=`
uniform vec2 R;uniform float T,on,gece,isi;uniform vec3 sg,yk,ile;uniform sampler2D pg,po;const float DE=.0174533;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float sar(float a){return mod(a+3.14159,6.28318)-3.14159;}
// resim -40..48 dereceyi kapsar: telefon çok eğilince kenar yumuşakça sıkışır
vec3 bak(vec2 a){a/=DE;if(a.y<-28.)a.y=-28.-11.5*(1.-exp((a.y+28.)/11.5));else if(a.y>34.)a.y=34.+13.5*(1.-exp((34.-a.y)/13.5));vec3 c=texture2D(pg,vec2(a.x/360.+.5,(a.y+40.)/88.)).rgb;vec2 q=vec2(a.x/64.+.5,(a.y+20.)/48.),k=min(q,1.-q)*vec2(64.,48.);float m=smoothstep(.2,2.5,min(k.x,k.y));if(m>0.)c=mix(c,texture2D(po,q).rgb,m);return c;}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.x;vec3 d=normalize(sg*u.x+yk*u.y+ile*1.02);vec2 a=vec2(atan(d.x,d.z),asin(d.y));float g=0.,su=0.;
 if(d.y<-.002){float t=4.2/-d.y;vec2 z=d.xz*t,m=vec2(0.,47.6);
  // kıble yanı mermer avlu, su yalnız rıhtımın ötesinde
  su=smoothstep(.2,1.6,(.625*abs(z.x)-z.y-5.)*.848);
  vec2 n=vec2(no(z*vec2(.9,1.3)+vec2(T*.7,T*.5)),no(z*vec2(1.1,.8)+vec2(9.-T*.6,T*.8)))-.5;n+=.6*(vec2(no(z*2.7-T*.9),no(z*2.9+T*1.1+5.))-.5);
  float k=su*min(.018,.30/t)*exp(-t*.004);a+=n*vec2(1.,.75)*k;a.y=min(a.y,-.002);g=(no(z*vec2(2.3,3.1)+T*vec2(1.3,-.9))-.5)*su*exp(-t*.022);}
 vec3 c=bak(a);float l=dot(c,vec3(.3,.6,.1));c*=1.+g*(.16+.75*l*l);
 float e=a.y;
 // yıldızlar yalnız gökte: mavi olan yerde
 if(gece>.5&&e>.02){vec2 q=vec2(a.x*cos(e),e)*30.,i=floor(q);float r=h1(i);vec2 o=fract(q)-vec2(h1(i+3.),h1(i+9.))*.7-.15;float gk=smoothstep(.05,.16,c.b-c.r)*smoothstep(.75,.45,l);c+=gk*step(.62,r)*smoothstep(.055,.0,length(o))*(.25+1.1*h1(i+21.))*(.65+.35*sin(T*1.6+r*90.))*smoothstep(.02,.22,e);}
 for(int i=0;i<5;i++){float f=float(i),yn=mod(f,2.)<.5?1.:-1.,p=fract(T*.018+f*.37),a0=yn*mix(2.3,.22,p),e0=.15+.045*sin(f*2.3)+.018*sin(T*.6+f*3.);vec2 q=vec2(sar(a.x-a0),e-e0)/(.017+.007*sin(f*1.7));float m=abs(q.x);if(m<1.1&&gece<.5){float kn=.42*sin(T*(3.2+f*.2)+f*2.)*smoothstep(.2,.9,sin(T*.45+f))+.16;float v=abs(q.y-(m*kn*1.6-m*m*kn*1.1))-.085*(1.-m);c=mix(c,mix(vec3(.30,.32,.36),c,.35),smoothstep(.08,-.05,max(v,m-1.))*smoothstep(0.,.08,p)*smoothstep(1.,.92,p));}}
 // fenerin ağır ağır dönen ışığı
 {float r=length(vec2(sar(a.x+104.*DE),e-.083)),y=.2+.8*pow(max(sin(T*.8),0.),6.);c+=vec3(1.,.82,.5)*(exp(-r*150.)*.9+exp(-r*26.)*.28)*y*isi;}
 // kıble bulununca gökten inen nur ve sudaki izi
 float ak=a.x*7.;c+=on*vec3(1.,.80,.46)*exp(-ak*ak)*(.13*smoothstep(-.02,.12,e)*(.85+.15*sin(T*.9+a.x*30.))+.10*smoothstep(.0,-.10,e)*smoothstep(-.6,-.1,e));
 gl_FragColor=vec4(c+(h1(gl_FragCoord.xy+fract(T))-.5)*.01,1.);}`;
let kEl='',kOn='',kGec=1;const MAN=['sabah','ogle','ikindi','aksam','yatsi'],man={};
// o vaktin manzarasını indirir; gelene kadar (ya da ağ yoksa) çizilen manzara görünür
const kBu=()=>kAcik()||S.b||Math.round(sahne())==Math.ceil(S.n); // seçili vakit şimdiki vakit mi
const manAd=()=>{if(!kBu())return MAN[Math.round(sahne())];const i=Math.max(0,Math.min(4,Math.floor(S.n)));return kK&&i==0&&kK.yuk<-.09?'yatsi':kK&&S.n==.5&&kK.yuk>.38?'ogle':MAN[i]};
const manAl=ad=>{if(man[ad])return man[ad];const m=man[ad]={t:[],hazir:0};for(const[i,o]of['g','o'].entries()){const r=new Image();r.onload=()=>{gl.getError();const x=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,r);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.activeTexture(gl.TEXTURE0);m.t[i]=x;m.hazir=gl.getError()?-9:m.hazir+1};r.onerror=()=>{m.hazir=-9;setTimeout(()=>{if(man[ad]==m)delete man[ad]},2e4)};r.src=`manzara/${o}-${ad}.webp`}
 for(const k in man)if(k!=ad&&man[k].hazir==2&&kEl!=k&&kOn!=k){man[k].t.forEach(x=>gl.deleteTexture(x));delete man[k]}return m};

// Manzaranın dokusu: kapının ölçüsünde. Hazır manzara ucuz olduğu için iki kat ince çizilir
const DKG=1024,DKY=1552;let pen=null,ky=0,kp=0,kr=0,kv=0,kon=0,kK=null,kOff=null,kPus=0,kTam=0,kSes='',kHam=null,kPit=0,kRol=0,surX=null,kBekT=0,kHal='ara',kGor=0;
// kHal: ara (izin ve ilk ölçü bekleniyor), var (telefon yön veriyor), kalib (dönüş var, pusula henüz yok), izin (izin verilmedi), yok (bu cihazda pusula yok)
const kAcik=()=>$('kb').open;window.kAcik_=1;
// Telefonun üç açısından yön (derece, kuzeyden saat yönünde), eğim ve yatma (radyan). Üst kenarla arka yüzün toplamı yatık tutulsa da dik tutulsa da aynı yönü verir.
const bakis=(al,be,ga)=>{const a=al*DR,b=be*DR,g=ga*DR,sA=Math.sin(a),cA=Math.cos(a),sB=Math.sin(b),cB=Math.cos(b),sG=Math.sin(g),cG=Math.cos(g);
 const dik=Math.hypot(cB*sG,sB);return{yon:mod(Math.atan2(-cB*sA-(cA*sG+sA*sB*cG),cB*cA-(sA*sG-cA*sB*cG))/DR,360),egim:Math.asin(Math.max(-1,Math.min(1,-cB*cG))),yat:Math.atan2(-cB*sG,sB)*Math.max(0,Math.min(1,(dik-.35)/.35))}};
const pusula=e=>{if(!kK||e.alpha==null||e.beta==null)return; // şehir seçilmeden kıble yoktur
 const be=e.beta,ga=e.gamma??0,b=bakis(e.alpha,be,ga),w=e.webkitCompassHeading;
 if(w!=null){if(!(e.webkitCompassAccuracy<0)&&w>=0){const f=fark(w+SAP,b.yon);if(kOff==null)kOff=f;else if(be<70&&be>-10&&Math.abs(ga)<35)kOff+=fark(f,kOff)*.05}}
 else{if(!e.absolute&&e.type!='deviceorientationabsolute')return;kOff=SAP}
 const ilk=!kPus;kHam=b.yon;kPit=Math.max(-.42,Math.min(.5,b.egim*.5));kRol=Math.max(-.7,Math.min(.7,b.yat));kPus=1;clearTimeout(kBekT);kHal=kOff==null?'kalib':'var';
 if(ilk){ky=kBak();kp=kAcik()?kPit:kPit*.3;kr=kRol}}; // ilk ölçüde süzülmeden gerçek yöne geçer
// pencerenin baktığı yön, kıbleye göre radyan. Pusula gelene kadar kişinin arkasından başlar
const kBak=()=>fark(kHam+(kOff??0),kOff==null?kK.y+110:kK.y)*DR;
const kKonus=k=>{if(typeof anlat=='function'&&kSes!=k){kSes=k;anlat('k-'+k)}};
// Kâbe sözleri: sayfa her açıldığında sıradaki gelir, açıkken değişmez. Kısa anlamdır, kaynakları defterdedir
// KBZ (sözler) ayet.js’te durur
let kBz=Math.floor(Math.random()*KBZ.length);
// Kıble bulunup iki saniye kalınca alttaki âyet ya da hadis yerini bir dileğe bırakır; her bulunuşta sıradaki gelir, sayfa kapanana kadar durur; telefon oynayınca geri gitmez.
// Söz uygulamanın kendi duasıdır, bu yüzden altında kaynak yazmaz. Âyet ya da hadis okunabilsin diye sayfa açıldıktan sonraki ilk altı saniyede değişmez
// Örtüye tutunma yalnız Hanefî ve Şâfiî'de (kaynağı kabe-haritasi/KAYNAK.md). KDS: kaydı olan diller; dokunmadan ses çıkmaz
const KDL=['Hacerülesved’e el sürmek nasip olsun inşallah.','Kâbe’nin örtüsüne tutunup dua etmek nasip olsun inşallah.','Beytullah’a yüz sürmek nasip olsun inşallah.'],KDS='tr en ar de fr id ms ru'.split(' ');let kDi=Math.floor(Math.random()*3);
const kDuaYaz=z=>{do kDi=(kDi+1)%3;while(kDi==1&&yolu()>1);const i=kDi;if(!KDS.includes(DIL)){z.innerHTML=`<span class="kdua">${KDL[i]}</span>`;return}
 z.innerHTML=`<button class="kdua" aria-pressed="false"><span>${KDL[i]}</span>${DSVG}</button><small hidden></small>`;const b=z.firstChild,n=z.lastChild,bit=x=>{b.setAttribute('aria-pressed','false');n.hidden=!x;n.textContent=x||''};
 b.onclick=()=>{if(gCal)return gSus();buzz(8);if(typeof anlatSus=='function')anlatSus();const y=gCal=`dua-ses/1/kd-${i}-${DIL}.mp3`;b.setAttribute('aria-pressed','true');n.textContent='Yapay sesle okunur.';n.hidden=false;sesDurum(.4);gSes.onpause=()=>{gSes.onpause=null;bit()};gSes.src=y;gSes.play().catch(e=>{if(e.name!='AbortError'&&gCal==y){gSes.onpause=null;gSus();bit('İnternet gerekli')}})}};
let kDuaT=0,kDuaB=0,kDuaV=0;
const kDuaG=b=>{const s=performance.now();if(!b||kbKib){kDuaB=0;return}kDuaB=kDuaB||s;if(kDuaV||s-kDuaB<2e3||s-kDuaT<6e3)return;kDuaV=1;const z=$('kbz'),y=()=>{if(kDuaV)kDuaYaz(z)};
 if(still)return y();z.animate([{opacity:1},{opacity:0}],{duration:450}).finished.then(()=>{y();z.animate([{opacity:0},{opacity:1}],{duration:900,easing:'ease-out'})},()=>{})};
const kYaz=()=>{if(!kK)return;const ac=kAcik(),q=-ky/DR,a=Math.abs(q),h=$('kbb'),p=$('kbp');let b,n='';const gor=a<(kGor?26:20);
 const tam=kHal=='var'&&(kTam?a<8:a<4.5);if(tam&&!kTam&&ac&&!kbKib){buzz([60,50,60]);sesle('dol');kKonus('tam')}kTam=tam?1:0;kGor=gor?1:0;
 if(!ac){const y=kHal!='var'?'Kıble':tam?'Kıble önünde':a>140?'Arkanda':q>0?'Sağında':'Solunda',e=$('kiy'),o=kHal=='var'?(tam?0:Math.round(q/10)*10):'';if(e.dataset.o!=o){e.dataset.o=o;e.style.setProperty('--ok',o+'deg')}if(e.dataset.n!=y){e.dataset.n=y;e.textContent='Kıble';const K=/^K/.test(y);$('kib').setAttribute('aria-label',K?y:'Kıble');K?$('kib').removeAttribute('title'):$('kib').title=y}$('kib').classList.toggle('tam',!!kTam);return}
 kDuaG(tam||kHal=='yok'&&gor);
 if(kHal=='var'){b=tam?'Kâbe-i Muazzama':gor?'Kâbe göründü':a>150?'Arkana dön':`${q>0?'Sağa':'Sola'} dön`;n=tam?'Kıblen burası, yüzün Beytullah’a dönük':gor?`Az daha ${q>0?'sağa':'sola'} dön`:kK.c&&kK.c[0]!='yıldız'&&Math.abs(fark(kK.y,kK.c[1]))<=65?kibYaz(kK):'Beytullah o yönde'}
 else if(kHal=='ara'){b='Beytullah’a yönel';n='Bismillah. Telefonu dik tut, yavaşça dön'}
 else if(kHal=='kalib'){b='Pusula uyanıyor';n='Telefonu havada 8 çizer gibi çevir'}
 else if(kHal=='izin'){b='Hareket izni kapalı';n='Uygulamayı kapatıp yeniden aç, Kıble’ye dokun ve izin ver'+(kK.c?`.
${kibYaz(kK)}`:'')}
 else{b=gor?'Kâbe-i Muazzama':'Beytullah’ı ara';n=!gor?'Manzarayı sağa sola kaydır':navigator.maxTouchPoints>0&&kK.c?`Pusula kapalı. ${kibYaz(kK)}`:'Gerçek yönü telefonunda gösterir'}
 if(h.dataset.n!=b)h.textContent=h.dataset.n=b;if(p.dataset.n!=n){p.dataset.n=n;p.replaceChildren(...n.split('\n').flatMap((x,i)=>i?[document.createElement('br'),x]:[x]))}$('kb').classList.toggle('tam',!!kTam);
 const ok=kHal=='var'&&!tam;$('sol').classList.toggle('var',ok&&q<0);$('sag').classList.toggle('var',ok&&q>0);$('ktu').setAttribute('aria-label',gor?'Pencerede Kâbe görünüyor':'Pencereden deniz görünüyor')};
const kKur=()=>{if(pen||!U)return;const p=prog(gl,FS_K),h=prog(gl,FS_P);if(!p)return;const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,DKG,DKY,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);if(h){h.ciz({});for(const[i,n]of['pg','po'].entries())gl.uniform1i(gl.getUniformLocation(gl.getParameter(gl.CURRENT_PROGRAM),n),i+1)}pen={p,h,f,x,w:DKG};gl.useProgram(ANA)};
// ana sahne çizilmeden önce çağrılır, işi bitince ana programı geri bağlar
const kCiz=()=>{if(!pen||!kK)return;const yak=kg>.12;const r=renkler(),c=kK.c,az=c?fark(c[1],kK.y)*DR:2,yu=c?.[0]=='yıldız'?.72:c?.[0]=='ay'?.42:kK.yuk??.4;
 const sy=Math.sin(ky),cy=Math.cos(ky),sp=Math.sin(kp),cp=Math.cos(kp),sr=Math.sin(kr),cr=Math.cos(kr),S0=[cy,0,-sy],Y0=[-sy*sp,cp,-cy*sp],kar=(a,b,x,y)=>a.map((v,i)=>v*x+b[i]*y);
 // ana ekrandaki küçük pencerede manzara biraz daha yakındır
 const sgv=kar(S0,Y0,cr,sr),ykv=kar(S0,Y0,-sr,cr),yk_=1.45-.45*kg,ile=[sy*cp*yk_,sp*yk_,cy*cp*yk_],is_=manAd(),ye=manAl(is_).hazir==2,ad=!ye&&man[kEl]?.hazir==2?kEl:is_,m=man[ad]||manAl(ad),hz=pen.h&&m.hazir==2;
 // hazır manzara yoksa eski çizim yarı ölçüde
 if(hz&&kEl!=ad){kOn=man[kEl]?.hazir==2?kEl:'';kEl=ad;kGec=kOn&&!still?0:1}const kq=hf||drd?Math.max(.45,Math.min(1,q/Q0)):1,dw=Math.round((hz&&yak?DKG:DKG/2)*kq),dh=Math.round((hz&&yak?DKY:DKY/2)*kq);if(pen.w!=dw){pen.w=dw;gl.bindTexture(gl.TEXTURE_2D,pen.x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,dw,dh,0,gl.RGBA,gl.UNSIGNED_BYTE,null)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,pen.f);gl.viewport(0,0,dw,dh);
 // vakit değişirken iki manzara birbirine erir
 const man_=a=>{man[a].t.forEach((x,i)=>{gl.activeTexture(gl.TEXTURE1+i);gl.bindTexture(gl.TEXTURE_2D,x)});gl.activeTexture(gl.TEXTURE0);pen.h.ciz({R:[dw,dh],T:T%900,sg:sgv,yk:ykv,ile,on:kon,gece:a=='yatsi'?1:0,isi:{yatsi:1,aksam:.8,sabah:.35}[a]||0})};
 if(hz){if(kGec<1&&man[kOn]?.hazir==2){man_(kOn);gl.enable(gl.BLEND);gl.blendColor(0,0,0,kGec*kGec*(3-2*kGec));gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);man_(ad);gl.disable(gl.BLEND)}else man_(ad)}
 else pen.p.ciz({R:[dw,dh],T:T%900,sg:sgv,yk:ykv,ile,on:kon,gece:Math.max(0,Math.min(1,-(kK.yuk/DR)/11)),disk:c&&c[0]!='yıldız'?1:0,top:r.slice(0,3),hor:r.slice(3,6),wal:r.slice(6,9),lig:r.slice(9,12),gun:[Math.sin(az)*Math.cos(yu),Math.sin(yu),Math.cos(az)*Math.cos(yu)]});gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.useProgram(ANA)};
// ana döngünün her karesinde: kapıya yaklaş, telefonun yönünü izle
// kDur: telefon yön vermiyorken pencerenin baktığı yer, arkadaki şehre yakın deniz
let pm=0,kYak=0;const kDur=-1.95,kCanli=()=>kPus&&kHal=='var';
const kAdim=d=>{const z=s=>still?1:1-Math.exp(-d*s),ac=kAcik();kg=lerp(kg,ac?1:0,z(ac?2.6:3.4));if(kg<.004&&!ac)kg=0;
 // hazır manzara her vakitte kapının içinde durur, vakit değişince yenisi yüklenene kadar eskisi görünür
 if(pen?.h&&!kBu())manAl(manAd());const var_=pen?.h&&(man[manAd()]?.hazir==2||man[kEl]?.hazir==2);kGec=Math.min(1,kGec+d/1.1);if(kGec==1)kOn='';pm=lerp(pm,ac||var_&&S.b!=3?1:0,z(2.4));if(pm<.004)pm=0;
 if(kPus){ky+=fark(kBak()/DR,ky/DR)*DR*(1-Math.exp(-d*16));kp=lerp(kp,ac?kPit:kPit*.3,1-Math.exp(-d*12));kr=lerp(kr,ac?kRol:kRol*.35,1-Math.exp(-d*12))}
 else{kp=lerp(kp,0,z(4));kr=lerp(kr,0,z(4));if(!ac)ky+=fark(kDur/DR,ky/DR)*DR*z(3);else if(surX==null){ky+=kv*d;kv*=Math.exp(-d*3.4)}}
 ky=fark(ky/DR,0)*DR;kon=lerp(kon,kTam||ac&&kHal=='yok'&&Math.abs(ky)<8*DR?1:0,z(2.4));
 // Kâbe pencereye girince kapının nuru çekilir, önünde hiçbir şey durmaz
 kYak=lerp(kYak,pm*Math.max(0,Math.min(1,(52-Math.abs(ky/DR))/16)),z(3));kYaz()};
const kTazele=()=>{if(!S.il)return;kK=kible();const il=IL.find(x=>x[0]==S.il)||IL[0];kK.yuk=gokte(Date.now(),+il[1],+il[2]).g[1]*DR;if(U){kKur();manAl(manAd())}};
// Telefonun yönü. Android sormadan verir, iPhone her açılışta bir dokunuşla izin ister: ilk dokunuş neresi olursa olsun izin oraya bağlanır
const YON=window.DeviceOrientationEvent,yonVar=()=>YON&&navigator.maxTouchPoints>0;let izinli=0;
const dinle=()=>{for(const a of['deviceorientation','deviceorientationabsolute']){removeEventListener(a,pusula);addEventListener(a,pusula)}};
const yonIste=()=>YON.requestPermission().then(r=>{dinle();if(r=='granted')S.yon=izinli=1;else if(r=='denied')S.yon=0;sakla();return r});
const yonBas=()=>{if(!yonVar())return;dinle();if(!YON.requestPermission||S.yon===0)return;
 const ilk=e=>{if(!S.il||$('ilk').open&&e.target.id!='ilt')return;removeEventListener('click',ilk,true);if(!izinli&&!kPus&&S.yon!==0)yonIste().catch(()=>{})};
 YON.requestPermission().then(r=>{if(r=='granted'){izinli=1;dinle()}else addEventListener('click',ilk,true)},()=>addEventListener('click',ilk,true))};
const kAc=()=>{kK=kible();const il=IL.find(x=>x[0]==S.il)||IL[0],o=gokte(Date.now(),+il[1],+il[2]);kK.yuk=o.g[1]*DR;
 const canli=kCanli();kSes='';kv=0;kTam=0;if(!canli){kOff=null;kHam=null;kPus=0;kGor=0;kon=0;ky=-1.35;kp=kr=0;kHal='ara'}kDuaT=performance.now();kDuaB=kDuaV=0;kBz=(kBz+1)%KBZ.length;$('kbz').innerHTML=`${KBZ[kBz][0]}<small>${KBZ[kBz][1]}</small>`;$('kb').showModal();document.body.classList.add('kib');
 kKur();sesDurum();kick();
 if(canli)return kKonus('ara');
 const yok=x=>{kHal=x;if(typeof anlatSus=='function')anlatSus()},bek=()=>{if(!kAcik())return;dinle();clearTimeout(kBekT);kBekT=setTimeout(()=>{if(!kPus)yok('yok')},2500)};
 if(!yonVar())yok('yok');else{kKonus('ara');if(YON.requestPermission)yonIste().then(r=>r=='denied'?yok('izin'):bek()).catch(()=>yok('izin'));else bek()}};
$('kib').onclick=kAc;$('kbt').onclick=()=>$('kb').close();
$('kb').addEventListener('close',()=>{gSus();clearTimeout(kBekT);document.body.classList.remove('kib');if(typeof anlatSus=='function')anlatSus();sesDurum();kick()});
{const t=$('ktu');let sx=0,sz=0;t.onpointerdown=e=>{if(kPus)return;surX=sx=e.clientX;sz=e.timeStamp;kv=0;t.setPointerCapture(e.pointerId)};
 t.onpointermove=e=>{if(surX==null)return;if(kHal=='izin'&&Math.abs(e.clientX-sx)>3)kHal='yok';const g=-(e.clientX-sx)/t.clientWidth*.92;ky+=g;kv=.6*g/Math.max(.008,(e.timeStamp-sz)/1e3);sx=e.clientX;sz=e.timeStamp};t.onpointerup=t.onpointercancel=()=>{surX=null};
 addEventListener('keydown',e=>{if(kAcik()&&!kPus&&(e.key=='ArrowLeft'||e.key=='ArrowRight'))kv=e.key=='ArrowLeft'?-1.1:1.1})}
// açılınca o vaktin manzarası sessizce hazırlanır, yön dinlenir
setTimeout(()=>{kTazele();yonBas()},300);setInterval(()=>{if(!document.hidden)kTazele()},6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)kTazele()});
