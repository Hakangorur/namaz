// Namaz Hocası: üç boyutlu figür, sesli anlatım, abdest, iki rekât namaz ve kısa sureler. index.html ve kible.js'ten sonra yüklenir.
const FS_H=`
uniform vec2 R;uniform float T,kad,bas,su,odak;uniform vec3 J[18],kam,hed,suY,isik,ufk;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ka(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,c=b-a;float h=clamp(dot(q,c)/max(dot(c,c),1e-4),0.,1.);return length(q-c*h)-mix(r,s,h);}
float el(vec3 p,vec3 r){float k=length(p/r);return (k-1.)*min(r.x,min(r.y,r.z));}
// bas: başın sağa sola dönüşü. Başın ekseni boyundan tepeye
vec3 bY,bX,bZ;
void kur(){bY=normalize(J[3]-J[2]);bX=normalize(vec3(bY.y,-bY.x,0.)+1e-4);bZ=cross(bX,bY);float c=cos(bas),s=sin(bas);vec3 x=bX*c+bZ*s;bZ=bZ*c-bX*s;bX=x;}
vec3 yer(vec3 p){vec3 q=p-J[3];return vec3(dot(q,bX),dot(q,bY),dot(q,bZ));}
// x: uzaklık, y: malzeme 1 ten 2 gömlek 3 alt giysi 4 takke/örtü
vec2 fig(vec3 p){
 vec3 b=yer(p);float yuz=el(b-vec3(.004,-.004,0.),vec3(.092,.118,.080));yuz=sm(yuz,length(b-vec3(.052,-.070,0.))-.040,.05);yuz=sm(yuz,ka(b,vec3(.086,.012,0.),vec3(.106,-.020,0.),.009,.014),.022);yuz=sm(yuz,el(b-vec3(-.005,-.008,.080*sign(b.z)),vec3(.020,.030,.012)),.012);
 float ten=sm(yuz,ka(p,J[2],J[3]-bY*.06,.056,.050),.05);
 float e1=ka(p,J[6],J[6]+normalize(J[6]-J[5])*.060,.034,.024),e2=ka(p,J[9],J[9]+normalize(J[9]-J[8])*.060,.034,.024);
 ten=min(ten,min(e1,e2));
 float ay=min(ka(p,J[12],J[13],.042,.030),ka(p,J[16],J[17],.042,.030));ten=min(ten,ay);
 // gövde: iki yandan kalçadan omuza, ortadan bele
 vec3 oL=mix(J[4],J[1],.28),oR=mix(J[7],J[1],.28);
 float g=min(ka(p,J[10],oL,.112,.100),ka(p,J[14],oR,.112,.100));g=sm(g,ka(p,J[0],J[1],.125,.135),.09);g=sm(g,ka(p,J[4],J[7],.070,.070),.09);
 float kol=min(min(ka(p,J[4],J[5],.061,.054),ka(p,J[5],J[6],.056,.047)),min(ka(p,J[7],J[8],.061,.054),ka(p,J[8],J[9],.056,.047)));
 float br=min(min(ka(p,J[10],J[11],.108,.076),ka(p,J[11],J[12],.076,.056)),min(ka(p,J[14],J[15],.108,.076),ka(p,J[15],J[16],.076,.056)));
 if(odak>.5){float bi=min(ka(p,J[5],J[6],.044,.032),ka(p,J[8],J[9],.044,.032));ten=min(ten,bi);kol=min(min(ka(p,J[4],J[5],.064,.060),ka(p,J[7],J[8],.064,.060)),min(ka(p,J[5],mix(J[5],J[6],.10),.062,.060),ka(p,J[8],mix(J[8],J[9],.10),.062,.060)));if(odak>1.5)br=min(min(ka(p,J[10],J[11],.108,.080),ka(p,J[14],J[15],.108,.080)),min(ka(p,J[11],mix(J[11],J[12],.45),.080,.070),ka(p,J[15],mix(J[15],J[16],.45),.080,.070)));if(odak>1.5)ten=min(ten,min(ka(p,J[11],J[12],.058,.044),ka(p,J[15],J[16],.058,.044)));}
 float kv=(no(vec2(p.y*7.+p.x*3.,p.z*9.+p.x*5.))-.5)*.010;
 vec2 r=vec2(ten,1.);
 if(kad>.5){
  float et=min(min(ka(p,J[10],J[11],.135,.125),ka(p,J[11],J[12],.125,.105)),min(ka(p,J[14],J[15],.135,.125),ka(p,J[15],J[16],.125,.105)));et=sm(et,ka(p,mix(J[10],J[14],.5),mix(J[12],J[16],.5),.13,.13),.12);
  float gy=sm(sm(g,et,.14),kol-.014,.05)+kv*1.3;if(gy<r.x)r=vec2(gy,2.);
  float or=length((b-vec3(-.012,.004,0.))/vec3(1.,1.12,1.))-.112;or=max(or,-(length((b-vec3(.098,-.012,0.))/vec3(1.,1.3,1.))-.074));
  float pe=ka(p,J[2]-bY*.01,mix(J[2],J[1],.55)+bX*.01,.094,.168);or=sm(or,max(pe,-(length(p-J[3]-bX*.02)-.092)),.05)+kv*.6;if(or<r.x)r=vec2(or,4.);
 }else{
  float al=br+kv;if(al<r.x)r=vec2(al,3.);
  float etek=sm(ka(p,J[10],mix(J[10],J[11],.42),.124,.112),ka(p,J[14],mix(J[14],J[15],.42),.124,.112),.08);
  float gm=sm(sm(g,etek,.09),kol,.055)+kv;gm=sm(gm,ka(p,J[2]-vec3(0.,.02,0.),J[1],.066,.10),.05);if(gm<r.x)r=vec2(gm,2.);
  float tk=length(b/vec3(1.02,1.16,.92)-vec3(-.004,.006,0.))-.104;tk=max(tk,-(b.y-.040-b.x*.12));if(odak<.5&&tk<r.x)r=vec2(tk,4.);
  float sa=odak>.5?max(length(b/vec3(1.02,1.12,.92)-vec3(-.006,.006,0.))-.100,max(b.x*.9-b.y-.018,-b.y-.060+b.x*.6)):max(length(b/vec3(1.02,1.12,.90)-vec3(-.012,.0,0.))-.097,max(b.x-.030,-b.y-.055));if(sa<r.x)r=vec2(sa,5.);
 }
 return r;}
float tabure(vec3 p){vec3 q=abs(p-vec3(-.12,.17,0.))-vec3(.20,.17,.26);return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.02;}
vec2 har(vec3 p){vec2 r=fig(p);if(odak>1.5){float t=tabure(p);if(t<r.x)r=vec2(t,6.);}
 if(su>.01){float w=1e3;for(int i=0;i<4;i++){float k=float(i),f=fract(T*1.25+k*.25);vec3 c=suY+vec3(sin(k*2.4)*.030,-.02-f*f*.62,cos(k*3.1)*.030);w=min(w,ka(p,c,c+vec3(0.,.035,0.),.013,.004));}w=min(w,length(p-suY)-.030);if(w<r.x)r=vec2(w,7.);}
 return r;}
vec3 nrm(vec3 p){vec2 e=vec2(.0022,0.);return normalize(vec3(har(p+e.xyy).x-har(p-e.xyy).x,har(p+e.yxy).x-har(p-e.yxy).x,har(p+e.yyx).x-har(p-e.yyx).x));}
float golge(vec3 p,vec3 l){float r=1.,t=.03;for(int i=0;i<18;i++){float h=har(p+l*t).x;r=min(r,9.*h/t);t+=clamp(h,.035,.16);if(r<.02||t>1.9)break;}return smoothstep(0.,1.,clamp(r,0.,1.));}
float kem(vec2 p,vec2 b){float r=b.x*1.42,cx=r-b.x;return p.y>b.y?length(vec2(abs(p.x)+cx,p.y-b.y))-r:max(abs(p.x)-b.x,-p.y);}
// seccade: bordür, mihrap kemeri, kandil. q.x kıble yönü
vec3 sec(vec2 q){vec2 a=abs(q-vec2(.03,0.));float k=max(a.x-.75,a.y-.39);vec3 k1=vec3(.36,.045,.05),k2=vec3(.055,.10,.21),al=vec3(.78,.50,.20),kr=vec3(.80,.68,.50);vec3 c=k1;
 float m=kem(vec2(q.y,q.x+.52),vec2(.245,.62));c=mix(k2,k1,smoothstep(.004,-.004,m));c=mix(c,al,smoothstep(.007,.003,abs(m+.008)));c=mix(c,kr,smoothstep(.004,.001,abs(m+.030))*.7);
 vec2 g=q*vec2(11.,11.);float ci=abs(sin(g.x)*sin(g.y));if(m>.012)c=mix(c,al,smoothstep(.80,.90,ci)*.75);else{float d=length((q-vec2(.10,0.))*vec2(1.,1.5));c=mix(c,al,smoothstep(.007,.003,abs(d-.075)));c=mix(c,al,smoothstep(.030,.024,length(q-vec2(.10,0.)))*.9);c=mix(c,al,smoothstep(.005,.002,abs(q.y))*step(.175,q.x)*step(q.x,.44)*.8);float yp=abs(fract(q.x*7.)-.5)+abs(abs(q.y)-.17)*9.;c=mix(c,al,smoothstep(.34,.26,yp)*.55*step(q.x,.22));}
 float b=-k;if(b<.105){c=k1*.9;float u=a.x-.75>a.y-.39?q.y:q.x;float z=abs(fract(u*8.)-.5)*2.;float w=abs(b-.055)/.030;c=mix(c,k2,smoothstep(.016,.012,abs(b-.055)-.020));c=mix(c,al,smoothstep(1.05,.85,z+w));c=mix(c,k1,smoothstep(.55,.4,z+w));c=mix(c,kr,smoothstep(.005,.002,min(abs(b-.012),abs(b-.098))));}
 return c*(.80+.28*no(q*vec2(210.,260.)))*(.9+.2*no(q*9.));}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.x;kur();
 vec3 f=normalize(hed-kam),r=normalize(cross(f,vec3(0.,1.,0.))),v=cross(r,f),d=normalize(f*1.62+r*u.x+v*u.y),o=kam;
 vec3 L=normalize(vec3(.42,.92,.62));
 // oda: arka duvar, zemin
 vec3 col;float tz=d.y<0.?-o.y/d.y:1e3,tw=d.z<0.?(-1.75-o.z)/d.z:1e3;float tx=d.x>0.?(2.6-o.x)/d.x:1e3;float t0=min(tz,min(tw,tx));vec3 p=o+d*t0;
 vec3 duv=mix(vec3(.150,.205,.300),ufk*.40,.34);
 if(t0==tz){float hali=odak>.5?1.:max(abs(p.x-.03)-.75,abs(p.z)-.39);vec3 zem=vec3(.20,.125,.075)*(.75+.35*no(vec2(p.x*2.,p.z*38.)))*(.86+.14*smoothstep(.0,.03,abs(fract(p.z*3.4)-.5)*.3));
  float sc=1.-smoothstep(-.002,.004,hali);col=mix(zem,sec(p.xz),sc);col*=1.-.42*smoothstep(.05,.0,abs(hali))*(1.-sc);
  float se=max(abs(p.x-.03),0.)-.75;if(odak<.5&&se>0.&&se<.05&&abs(p.z)<.38)col=mix(col,vec3(.72,.60,.42),step(.45,fract(p.z*46.))*smoothstep(.05,.045,se));
  vec2 pe=vec2(p.x*.92-p.z*.38+.05,p.z*.92+p.x*.38+.62);float w=kem(vec2(pe.x,pe.y),vec2(.80,.95));float isi=smoothstep(.10,-.14,w)*(1.-.75*smoothstep(.028,.012,abs(fract(pe.x*1.25+.5)-.5)*.8));
  float gl=1.;if(length(p.xz-hed.xz)<1.9)gl=golge(p+vec3(0.,.004,0.),L);
  float ao=1.;for(int i=1;i<4;i++){float h=.055*float(i);ao-=max(0.,h-fig(p+vec3(0.,h,0.)).x)*2.1/float(i);}
  col*=(vec3(.20,.25,.36)*1.15+isik*(1.55*isi+.24)*gl)*clamp(ao,.25,1.);
 }else if(t0==tw){vec2 w=vec2(p.x-.05,p.y-.30);float k=kem(w,vec2(.62,1.0));vec2 s=p.xy*vec2(1.9,3.4);s.x+=.5*mod(floor(s.y),2.);vec2 z=abs(fract(s)-.5);col=duv*(.82+.24*no(p.xy*5.))*mix(.80,1.,smoothstep(.5,.485,z.x)*smoothstep(.5,.47,z.y));
  col+=isik*duv*1.5*exp(-max(k,0.)*3.2);
  if(k<.0){vec3 g=mix(ufk*1.05,isik*.95,smoothstep(1.9,.2,p.y));vec2 a=w*5.2;vec2 c=fract(a)-.5;float y=min(abs(abs(c.x)+abs(c.y)-.5),min(abs(c.x),abs(c.y))*1.4);col=mix(vec3(.10,.075,.06),g,smoothstep(.03,.055,y));col=mix(col,g,.25);col*=.62+.38*smoothstep(0.,-.10,k);}
  col=mix(col,vec3(.62,.52,.42)*(.42+.6*smoothstep(.09,0.,k)),smoothstep(.004,-.004,abs(k-.045)-.045));
  col*=.55+.45*smoothstep(0.,.9,p.y);
 }else{vec2 w=vec2(p.z,p.y);col=duv*(.7+.2*no(w*4.));float k=kem(w-vec2(0.,.05),vec2(.6,1.1));col*=mix(.55,1.,smoothstep(-.02,.02,k));col=mix(col,vec3(.62,.46,.26)*.6,smoothstep(.03,.02,abs(k-.02)));}
 // huzme
 // figür
 float t=0.,m=0.;vec3 bc=(J[0]+J[3])*.5;vec3 oc=o-mix(J[0],hed,.5);float bb=dot(oc,d),cc=dot(oc,oc)-1.45,hh=bb*bb-cc;
 if(hh>0.){t=max(0.,-bb-sqrt(hh));float son=min(t0,-bb+sqrt(hh));for(int i=0;i<64;i++){vec2 h=har(o+d*t);if(h.x<.0012*t){m=h.y;break;}t+=h.x*.9;if(t>son)break;}}
 if(m>0.){p=o+d*t;vec3 n=nrm(p);vec3 a;if(m<1.5)a=vec3(.70,.43,.29);else if(m<2.5)a=kad>.5?vec3(.33,.45,.50):vec3(.86,.82,.74);else if(m<3.5)a=vec3(.25,.29,.37);else if(m<4.5)a=kad>.5?vec3(.90,.83,.74):vec3(.90,.87,.80);else if(m<5.5)a=vec3(.10,.065,.045);else if(m<6.5)a=vec3(.45,.27,.15)*(.8+.3*no(vec2(p.x*3.,p.y*30.)));else a=vec3(.55,.80,.95);
  if(m>1.5&&m<4.6)a*=.94+.10*no(p.xy*160.+p.z*90.);if(m>3.5&&m<4.5&&kad<.5)a*=.86+.14*step(.35,abs(sin(yer(p).y*190.)));
  float df=max(dot(n,L),0.),gl=df>0.?golge(p+n*.012,L):0.,ar=pow(1.-max(dot(n,-d),0.),2.6),ao=clamp(.45+har(p+n*.09).x*6.,.35,1.);
  col=a*(isik*1.75*df*gl+vec3(.30,.36,.47)*(.60+.45*n.y)*ao+isik*.20*max(dot(n,normalize(vec3(-.3,.1,1.))),0.)*ao+vec3(.24,.13,.07)*max(-n.y,0.)*ao);
  col+=isik*ar*.24*smoothstep(-.3,.6,-n.z*.8+n.y)*ao;if(m<1.5)col+=vec3(.25,.05,.02)*ar*.25;if(m>6.5){col+=pow(max(dot(reflect(d,n),L),0.),30.)*1.2;col=mix(col,vec3(.8,.95,1.),.25+.5*ar);}}
 float hz=smoothstep(.55,.0,abs(u.x*.8+u.y*.62-.10))*smoothstep(-.75,.45,u.y);col+=isik*hz*.050*(.8+.2*no(u*4.+T*.08));
 col*=1.-.30*dot(u,u);col=col/(1.+.32*col);col=pow(max(col,0.),vec3(.82));col+=(h1(gl_FragCoord.xy+fract(T))-.5)*.014;gl_FragColor=vec4(col,1.);}`;
// Duruşlar: x kıble yönü, y yukarı, z kişinin sağı. Yalnız bir yan yazılır, öteki aynası; farklı olan ayrıca verilir.
// sıra: leğen, göğüs, boyun, baş, omuz, dirsek, el, kalça, diz, bilek, parmak ucu
const du=(o,s={})=>{const k=['omuz','dirsek','el','kalca','diz','bilek','uc'],a=y=>k.map(n=>{const v=(y>0?s[n+'R']:s[n+'L'])||o[n];return[v[0],v[1],(s[n+(y>0?'R':'L')]?1:y)*v[2]]}),L=a(-1),R=a(1);return[o.legen,o.gogus,o.boyun,o.bas,...L.slice(0,3),...R.slice(0,3),...L.slice(3),...R.slice(3)].flat()};
const AYK={legen:[-.42,.93,0],gogus:[-.41,1.23,0],boyun:[-.42,1.43,0],bas:[-.395,1.60,0],omuz:[-.42,1.360,.168],dirsek:[-.45,1.09,.235],el:[-.39,.84,.215],kalca:[-.42,.89,.085],diz:[-.40,.48,.095],bilek:[-.43,.075,.095],uc:[-.27,.032,.115]};
const EG=(o,x)=>({...o,...x});
const DZ=EG(AYK,{legen:[-.05,.50,0],gogus:[-.03,.80,0],boyun:[-.03,1.0,0],bas:[-.005,1.17,0],omuz:[-.03,.945,.175],dirsek:[-.03,.66,.23],el:[.06,.42,.19],kalca:[-.05,.47,.09],diz:[0,.075,.11],bilek:[-.40,.10,.10],uc:[-.45,.03,.10]});
const OT=EG(DZ,{legen:[-.33,.235,0],gogus:[-.30,.53,0],boyun:[-.285,.735,0],bas:[-.25,.90,0],omuz:[-.29,.68,.175],dirsek:[-.27,.40,.225],el:[-.075,.245,.14],kalca:[-.33,.205,.095],diz:[.06,.10,.15],bilek:[-.36,.06,.10],uc:[-.48,.032,.07]});
const DU={ayakta:du(AYK),
 tekbir:du(EG(AYK,{dirsek:[-.36,1.20,.36],el:[-.31,1.45,.175]})),tekbirK:du(EG(AYK,{dirsek:[-.35,1.14,.25],el:[-.22,1.36,.15]})),
 kiyam:du(EG(AYK,{bas:[-.35,1.592,0],dirsek:[-.43,1.10,.27]}),{elL:[-.285,.975,.05],elR:[-.25,.995,-.055]}),kiyamK:du(EG(AYK,{bas:[-.35,1.592,0],dirsek:[-.38,1.11,.255]}),{elL:[-.255,1.19,.05],elR:[-.215,1.21,-.055]}),
 ruku:du(EG(AYK,{legen:[-.565,.885,0],gogus:[-.27,.960,0],boyun:[-.045,1.0,0],bas:[.128,1.012,0],omuz:[-.105,.972,.172],dirsek:[-.21,.70,.225],el:[-.335,.50,.12],kalca:[-.55,.845,.085],diz:[-.41,.47,.095]})),
 rukuK:du(EG(AYK,{legen:[-.52,.88,0],gogus:[-.27,1.05,0],boyun:[-.10,1.165,0],bas:[.045,1.23,0],omuz:[-.145,1.12,.17],dirsek:[-.24,.86,.20],el:[-.29,.60,.12],kalca:[-.51,.85,.085],diz:[-.35,.48,.10]})),
 diz:du(DZ),
 secde:du(EG(DZ,{legen:[-.115,.475,0],gogus:[.16,.375,0],boyun:[.345,.275,0],bas:[.47,.150,0],omuz:[.29,.305,.175],dirsek:[.20,.36,.52],el:[.42,.045,.235],kalca:[-.105,.45,.09]})),
 secdeK:du(EG(DZ,{legen:[-.25,.33,0],gogus:[.03,.28,0],boyun:[.215,.225,0],bas:[.345,.135,0],omuz:[.155,.235,.165],dirsek:[.02,.085,.215],el:[.27,.035,.17],kalca:[-.24,.30,.09]})),
 otur:du(OT,{bilekR:[-.40,.12,.16],ucR:[-.36,.03,.18],bilekL:[-.33,.055,-.02],ucL:[-.45,.032,.03]}),
 oturK:du(EG(OT,{legen:[-.31,.20,-.03]}),{bilekL:[-.25,.06,.16],ucL:[-.33,.032,.27],bilekR:[-.20,.06,.27],ucR:[-.27,.032,.38]}),
 dua:du(EG(OT,{dirsek:[-.23,.42,.215],el:[-.03,.62,.10]})),
 ab0:du(EG(AYK,{dirsek:[-.36,1.12,.20]}),{elL:[-.12,1.06,-.045],elR:[-.11,1.075,.045]}),
 ab1:du(EG(AYK,{gogus:[-.385,1.225,0],boyun:[-.36,1.42,0],bas:[-.30,1.575,0]}),{dirsekR:[-.27,1.17,.23],elR:[-.165,1.42,.035],dirsekL:[-.40,1.10,-.23],elL:[-.17,1.06,-.10]}),
 ab2:du(EG(AYK,{gogus:[-.375,1.22,0],boyun:[-.335,1.41,0],bas:[-.27,1.56,0],dirsek:[-.24,1.20,.21],el:[-.155,1.49,.065]})),
 ab3:du(EG(AYK,{bas:[-.35,1.592,0]}),{dirsekR:[-.23,1.17,.20],elR:[-.04,1.34,.07],dirsekL:[-.33,1.13,-.20],elL:[-.16,1.13,.11]}),
 ab4:du(EG(AYK,{bas:[-.37,1.592,0],dirsek:[-.27,1.50,.27],el:[-.345,1.715,.065]})),
 ab5:du({legen:[-.12,.47,0],gogus:[.055,.73,0],boyun:[.20,.87,0],bas:[.325,.985,0],omuz:[.155,.83,.17],dirsek:[.25,.56,.20],el:[.33,.33,.07],kalca:[-.12,.45,.095],diz:[.30,.47,.12],bilek:[.28,.075,.12],uc:[.44,.032,.13]},{dizR:[.29,.53,.13],bilekR:[.38,.17,.09],ucR:[.53,.14,.09]})};
// iki parçalı uzuv: kök ve uç yerinde kalır, orta eklem uzunlukları korur
const uzuv=(J,a,b,c,l1,l2)=>{const g=i=>[J[i*3],J[i*3+1],J[i*3+2]],A=g(a),B=g(b),C=g(c),e=(x,y)=>x.map((v,i)=>v-y[i]),n=x=>Math.hypot(...x)||1e-4,d=e(C,A),D=n(d),u=d.map(v=>v/D),L=Math.min(D,(l1+l2)*.998),h=(L*L+l1*l1-l2*l2)/(2*L),w=e(B,A),k=w[0]*u[0]+w[1]*u[1]+w[2]*u[2],y=w.map((v,i)=>v-u[i]*k),Y=n(y),q=Math.sqrt(Math.max(0,l1*l1-h*h));for(let i=0;i<3;i++){J[b*3+i]=A[i]+u[i]*h+y[i]/Y*q;if(D>L)J[c*3+i]=A[i]+u[i]*L}};
const eklem=P=>{const J=P.slice();uzuv(J,4,5,6,.29,.27);uzuv(J,7,8,9,.29,.27);uzuv(J,10,11,12,.42,.415);uzuv(J,14,15,16,.42,.415);return J};
const KM_={genel:[[-.24,.74,0],62,9,3.45],yakin:[[-.36,1.24,0],52,7,1.95],on:[[-.33,1.18,0],24,6,2.15],egil:[[-.22,.72,0],72,8,2.85],yer:[[.03,.30,0],66,13,2.25],otur:[[-.18,.52,0],58,10,2.15],liste:[[-.18,.50,0],58,10,3.0],yuz:[[-.27,.68,0],16,7,1.75],ayak:[[.12,.50,0],52,12,2.25]};
/*UI*/
const A_=[{h:'Ellerin',p:'ab0',s:'a0'},{h:'Ağzın ve burnun',p:'ab1',s:'a1'},{h:'Yüzün',p:'ab2',s:'a2',f:1},{h:'Kolların',p:'ab3',s:'a3',f:1},{h:'Başın',p:'ab4',s:'a4',f:1,ku:1},{h:'Ayakların',p:'ab5',c:'ayak',s:'a5',f:1}].map(x=>({c:'yakin',su:1,od:1,...x}));A_[5].od=2;
const N_=[{h:'Niyet',p:'ayakta',s:'n0'},{h:'Başlama tekbiri',p:'tekbir',c:'yakin',s:'n1',o:['tek']},{h:'Ayakta duruş',t:'kıyam',p:'kiyam',c:'yakin',s:'n2',o:['sub']},{h:'Fâtiha ve bir sure',p:'kiyam',s:'n3',fa:1},{h:'Rükû',p:'ruku',c:'egil',s:'n4',o:['ruk']},{h:'Doğrulma',t:'kavme',p:'ayakta',s:'n5',o:['sem','reb']},{h:'Secde',p:'secde',c:'yer',s:'n6',o:['sec']},{h:'İkinci secde',p:'secde',c:'yer',ara:'otur',s:'n7',o:['sec']},{h:'İkinci rekât',p:'kiyam',s:'n8'},{h:'Oturuş',t:'ka’de',p:'otur',c:'otur',s:'n9',o:['tah']},{h:'Salavatlar',p:'otur',c:'otur',s:'n10',o:['sal','bar']},{h:'Dua',p:'otur',c:'otur',s:'n11',o:['rab']},{h:'Selam',p:'otur',c:'yuz',s:'n12',o:['sel'],sl:1},{h:'Kaç rekât?',p:'ayakta',s:'n13'},{h:'Vitir',p:'kiyam',c:'yakin',ara:'tekbir',s:'n14',o:['ku1','ku2']}];
let hb='ev',hi=0,oa=-1,gizli=null,hpen=null,hRaf=0,hSon=0,hK=16,hJ=DU.ayakta.slice(),hY=[],hYt=0,hA=hJ,hPoz='ayakta',hBas=0,hBasT=0,hCam=null,hCamT=KM_.genel,hSu=0,hSuT=0,hOd=0,hCev=0,hSur=null,hT0=0;
const kad_=()=>S.cin==1,hNe=a=>kad_()&&DU[a+'K']?a+'K':a,hCamD=()=>[...hCamT[0],...hCamT.slice(1)];
// Anlatım: her cümlenin başladığı saniye ANL'de. Söylenen cümle öne çıkar.
const HA=new Audio();HA.preload='none';let hZ=0,hNo=0;
const cumle=i=>document.querySelectorAll('#hs span').forEach((b,j)=>b.classList.toggle('son',i>=0&&j>i));
const anlatSus=()=>{hNo++;clearInterval(hZ);HA.pause();cumle(-1)};
const anlat=(k,bit)=>{anlatSus();const Y=ANL[k];if(!Y||S.hs===0)return;const no=hNo;HA.src=`h-${k}.mp3`;cumle(0);HA.onended=()=>{if(no==hNo){anlatSus();bit?.()}};HA.play().then(()=>{if(no!=hNo)return;hZ=setInterval(()=>{let i=0;Y.z.forEach((z,j)=>{if(HA.currentTime>=z-.12)i=j});cumle(i)},90)}).catch(()=>{if(no==hNo)cumle(-1)})};
const gorunur=x=>x.replaceAll('Fatiha','Fâtiha');
const okuma=(x,ad)=>`<section class="oku">${ad?`<h3>${ad}</h3>`:''}<p class="ok_">${x[1]}</p><p class="ar" lang="ar" dir="rtl">${x[0]}</p><p class="an">${x[2]}</p></section>`;
// duruştan duruşa: ayaktan yere inerken ve kalkarken önce diz üstünden geçer
const YR=['secde','otur','diz'],hGec=(p,ara)=>{const y=[];if(YR.includes(p)!=YR.includes(hPoz))y.push('diz');if(ara)y.push(ara);y.push(p);hPoz=p;hA=hJ.slice();hY=y.map(hNe).filter((x,i,a)=>x!=a[i-1]);hYt=0;if(still){hJ=DU[hY.at(-1)].slice();hY=[]}};
const hKare=n=>{if(!$('og').open||$('hc').hidden){hRaf=0;return}hRaf=requestAnimationFrame(hKare);const h=n-hSon;if(h<24)return;hSon=n;const d=Math.min(.06,h/1e3),z=s=>still?1:1-Math.exp(-d*s);
 if(hY.length){const uz=hY.length>1?.85:1.05;hYt+=d/uz;const u=Math.max(0,Math.min(1,hYt)),e=u*u*u*(u*(6*u-15)+10),B=DU[hY[0]];hJ=hA.map((v,i)=>v+(B[i]-v)*e);if(u>=1){hY.shift();hA=B.slice();hYt=hY.length?-.12:0}}
 const K=hY.length>1?[...KM_.genel[0],...KM_.genel.slice(1)]:hCamD();hCam=hCam?hCam.map((v,i)=>lerp(v,K[i],z(2.1))):K;hCev=hSur==null?lerp(hCev,0,z(1.6)):hCev;hSu=lerp(hSu,hSuT&&!hY.length?1:0,z(6));
 const a=hb=='n'&&N_[hi].sl;if(a&&!still){const s=(n-hT0)/1e3%7.2;hBasT=s<1?0:s<3?68:s<4?0:s<6?-68:0}else hBasT=0;hBas=lerp(hBas,hBasT,z(4.5));
 hCiz(n/1e3%900);if(h<200){hK=hK*.92+h*.08;if(hK>42&&hpen&&hpen.k>.6){hpen.k*=.87;hK=30}}};
const hCiz=T=>{if(!hpen)return;const c=hCam||hCamD(),r=renkler(),A=(Math.max(8,Math.min(118,c[3]+hCev))+(still?0:Math.sin(T*.35)*1.6))*DR,E=c[4]*DR,m=c[5]*Math.max(1,1.04*$('hc').clientWidth/Math.max(1,$('hc').clientHeight)),P=hJ.slice(),nf=still?0:Math.sin(T*1.5)*.005;for(const i of[1,2,3,4,7])P[i*3+1]+=nf;const J=eklem(P);
 hpen.ciz({T,kad:kad_()?1:0,bas:hBas*DR,su:hSu,odak:hOd,J:new Float32Array(J),hed:c.slice(0,3),kam:[c[0]+m*Math.cos(A)*Math.cos(E),c[1]+m*Math.sin(E),c[2]+m*Math.sin(A)*Math.cos(E)],suY:[(J[18]+J[27])/2,(J[19]+J[28])/2-.03,(J[20]+J[29])/2],isik:[1,.78,.5].map((v,i)=>v*.62+r[9+i]*.38),ufk:[.95,.72,.55].map((v,i)=>v*.35+r[3+i]*.65)})};
const hSahne=(p,c='genel',o={})=>{hCamT=KM_[c];if((o.od||0)!=hOd||still)hOd=o.od||0;hSuT=o.su||0;hGec(p,o.ara);hT0=performance.now();$('hc').hidden=false;if(!hRaf){hSon=performance.now();hRaf=requestAnimationFrame(hKare)}};
const OKI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
const dug=B=>{$('ogd').hidden=!B.length;$('ogd').replaceChildren(...B.map(([n,f,c,ad])=>{const b=document.createElement('button');if(ad){b.innerHTML=n;b.setAttribute('aria-label',ad)}else b.textContent=n;b.className=c;b.onclick=f;return b}))};
const hKapa=()=>$('og').close();
// bir önceki yere döner: adımda önceki adıma, ilk adımda ve listelerde bir üst ekrana, başlangıçta Bugün'e
const hGeri=()=>{if(hb=='ev')hKapa();else if(hb=='s'){if(oa>=0){oa=-1;gizli=null;hoca(1)}else hGit('ev')}else if(hi){hi--;hoca(1)}else hGit('ev')};
// boy abdesti: figür giyiniktir, adımları yalnız duruşla anlatır
const G_=[{h:'Temizlik',p:'ab0',c:'yakin',su:1,od:1,s:'g0',nt:'Cünüplükten sonra, âdet ve lohusalık bitince gusül gerekir.'},{h:'Ağzın ve burnun',p:'ab1',c:'yakin',su:1,od:1,s:'g1',f:1,nt:'Oruçluysan suyu yutmamaya dikkat et.'},{h:'Abdest',p:'ab3',c:'yakin',su:1,od:1,s:'g2'},{h:'Bütün bedenin',p:'ab4',c:'yakin',su:1,od:1,s:'g3',f:1}];
const seri=()=>hb=='a'?A_:hb=='g'?G_:N_,sKey=x=>kad_()&&ANL[x.s+'K']?x.s+'K':x.s;
const hGit=(b,i=0)=>{hb=b;hi=i;oa=-1;gizli=null;hoca(1)};
const hoca=yeni=>{const G=$('ogi'),D=$('og');if(yeni){sus();anlatSus()}D.className='h-'+(hb=='s'?oa<0?'sl':'su':hb=='ev'?'ev':'ad');const ad=hb!='ev'&&hb!='s';
 $('nok').hidden=!ad;$('hse').setAttribute('aria-pressed',S.hs!==0);
 if(hb=='ev'){G.innerHTML=`<h2>Namaz Hocası</h2><p id="hs">${ANL.karsi.m.map(x=>`<span>${x}</span>`).join(' ')}</p><div id="hev"><button><b>Abdest al</b><small>6 adım</small></button><button><b>Gusül al</b><small>Boy abdesti, 4 adım</small></button><button><b>Namaz kıl</b><small>İki rekât, sonra vitir</small></button><button><b>Kısa sureler</b><small>${SUR.length} sure, ezberle</small></button></div><div id="cin" role="group" aria-label="Tarif kime göre olsun?"><button aria-pressed="${!kad_()}">Erkek</button><button aria-pressed="${kad_()}">Kadın</button></div><p class="not">Tarif Hanefî uygulamasıdır. Metinleri ve kayıtları henüz bir din görevlisi denetlemedi. Anlatan ses yapaydır.</p>`;
  [...$('hev').children].forEach((b,i)=>b.onclick=()=>{sesle('isik');hGit('agns'[i])});[...$('cin').children].forEach((b,i)=>b.onclick=()=>{S.cin=i;sakla();[...$('cin').children].forEach((x,j)=>x.setAttribute('aria-pressed',j==i));hGec('ayakta')});dug([['Bitir',hKapa,'iki']]);if(yeni){hSahne('ayakta');anlat('karsi')}}
 else if(ad){const L=seri(),x=L[hi],k=sKey(x);G.innerHTML=`<h2>${x.h}${x.t?` <small>${x.t}</small>`:''}</h2><p id="hs">${ANL[k].m.map(y=>`<span>${gorunur(y)}</span>`).join(' ')}</p>`+(x.f?`<p class="fr">${hb=='g'?'Guslün':'Abdestin'} farzlarından biridir.</p>`:'')+(x.nt?`<p class="not">${x.nt}</p>`:'')+(x.o||[]).map(y=>okuma(OK[y].slice(1),x.o.length>1||y.length>3?OK[y][0]:'')).join('')+(x.fa?'<button id="din"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/></svg><span>Dinle</span></button>'+SUR[0].a.map(y=>`<div class="ay_">${okuma(y)}</div>`).join('')+`<h3 class="ara_">Örnek kısa sure: ${SUR[2].ad}</h3>`+SUR[2].a.map(y=>okuma(y)).join(''):'');
  if(x.fa){$('din').onclick=()=>{if(calA<0){anlatSus();cal_(0,0,1)}else sus()}}
  $('nok').innerHTML=L.map((_,i)=>`<i class="${i<=hi?'y':''}"></i>`).join('');$('nok').setAttribute('aria-label',`${hi+1}. adım, toplam ${L.length}`);
  const son=hi==L.length-1,ileri=()=>{sesle('isik');hi++;hoca(1)};
  dug([son?null:['Bitir',()=>hGit('ev'),'cik'],[OKI,hGeri,'gri','Önceki adım'],son?hb=='a'?['Namaza geç',()=>hGit('n'),'ana']:['Bitir',()=>hGit('ev'),'ana']:['Devam',ileri,'ana']].filter(Boolean));
  if(yeni){hSahne(x.p,x.c,{ara:x.ara,od:x.od,su:x.su});anlat(k)}}
 else if(oa<0){G.innerHTML='<h2>Kısa sureler</h2><p>Dinle, tekrar et, sonra gizleyip dene.</p><div id="sl">'+SUR.map((x,i)=>`<button><svg viewBox="-22 -22 44 44" aria-hidden="true"><path d="${yld(19,.765)}" fill="${S.ez[i]?'#ffd98a':'none'}" stroke="#ffd98a" stroke-width="1.6"/></svg><span>${x.ad}<small>${x.a.length} âyet${S.ez[i]?', ezberinde':''}</small></span></button>`).join('')+'</div>';[...$('sl').children].forEach((b,i)=>b.onclick=()=>{oa=i;gizli=null;hoca(1)});dug([['Geri',hGeri,'iki']]);if(yeni)hSahne('otur','liste')}
 else{$('hc').hidden=true;const x=SUR[oa];G.innerHTML=`<h2>${x.ad}</h2>${SES[oa]?'<button id="din"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/></svg><span>Dinle</span></button>':''}<p>${gizli?gizli.every(Boolean)?'Hepsi açıldı.':'Sıradaki âyeti içinden oku, sonra dokunup bak.':SES[oa]?'Bir âyete dokunursan yalnız onu duyarsın.':'Âyet âyet oku. Bu surenin sesi henüz yok.'}</p>`+x.a.map((y,i)=>`<button class="ay_${gizli&&!gizli[i]?' giz':''}" ${gizli&&!gizli[i]?`aria-label="${i+1}. âyeti göster"`:''}>${okuma(y)}</button>`).join('');
  if(SES[oa]){$('din').onclick=()=>calA<0?cal_(oa,0,1):sus();dinT()}isa();
  [...G.querySelectorAll('.ay_')].forEach((b,i)=>b.onclick=()=>{if(!gizli||gizli[i]){if(SES[oa])calA==i?sus():cal_(oa,i,0)}else{gizli[i]=1;sesle('isik');buzz(8);const y=G.scrollTop;hoca();G.scrollTop=y}});
  dug([['Geri',hGeri,'iki'],...(!gizli?[['Gizle, deneyeyim',()=>{gizli=x.a.map(()=>0);hoca(1)},'ana']]:gizli.every(Boolean)?[['Ezberledim',()=>{S.ez[oa]=1;sakla();sesle('dol');buzz([10,40,16]);oa=-1;gizli=null;hoca(1)},'ana']]:[['Göster',()=>{gizli=null;hoca(1)},'ana']])])}
 if(yeni){G.scrollTop=0;if(!still){G.classList.remove('gir');void G.offsetWidth;G.classList.add('gir')}}};
const hocaAc=(b='ev')=>{hb=b;hi=0;hPoz='ayakta';hJ=DU.ayakta.slice();hY=[];hCam=null;hBas=0;hOd=0;$('og').showModal();document.body.classList.add('dur');hpen=hpen||tuval($('hc'),FS_H,Math.min(devicePixelRatio||1,1.35));hoca(1);sesDurum()};$('nas').onclick=()=>hocaAc();
$('hse').onclick=()=>{S.hs=S.hs===0?1:0;sakla();$('hse').setAttribute('aria-pressed',S.hs!==0);if(S.hs){if(hb=='ev')anlat('karsi');else if(hb!='s')anlat(sKey(seri()[hi]))}else anlatSus()};
$('og').addEventListener('cancel',e=>{e.preventDefault();hGeri()});
$('og').addEventListener('close',()=>{sus();anlatSus();cancelAnimationFrame(hRaf);hRaf=0;document.body.classList.remove('dur');sesDurum();ui();kick()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){anlatSus();sus()}});
{const t=$('hc');let x=0;t.onpointerdown=e=>{hSur=1;x=e.clientX;t.setPointerCapture(e.pointerId)};t.onpointermove=e=>{if(hSur==null)return;hCev=Math.max(-70,Math.min(60,hCev+(e.clientX-x)*.28));x=e.clientX};t.onpointerup=t.onpointercancel=()=>{hSur=null}}
