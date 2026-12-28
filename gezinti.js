// Kâbe ve çevresi, eğik ve üstten bakış. Kütüphane, resim ve dış bağlantı yok; yalnız yüzeyler çizilir, durunca hiçbir kare çizilmez.
// Sınırlar: bakış hep yüksektedir (en az 30 derece), Kâbe'nin içi ve üstü gezilmez, kişi ve okunur yazı çizilmez, bakış yalnız tavaf yönünde döner.
// Ölçü metredir (TDV Kâbe: 10,70 x 12, yükseklik 15, kapı yerden 1,92, Hatîm duvarı 1,31). x doğu, y kuzey, z yukarı. Safâ ile Merve gerçekte çok daha uzaktadır.
function kb3Kur(svg,c){const cv=document.createElement('canvas'),X=cv.getContext&&cv.getContext('2d');if(!X)return null;
 const Q=Math.SQRT1_2,n1=[Q,Q],d=[-Q,Q],P=(a,b,z=0)=>[n1[0]*a+d[0]*b,n1[1]*a+d[1]*b,z],DR_=Math.PI/180; // a: kapı duvarından dışarı, b: Hacerülesved'den kapıya doğru
 const kut=(a0,a1,b0,b1,z0,z1)=>{const K=[[a1,b0],[a1,b1],[a0,b1],[a0,b0]];return[...K.map((k,i)=>{const m=K[(i+1)%4];return[P(...k,z0),P(...m,z0),P(...m,z1),P(...k,z1)]}),K.map(k=>P(...k,z1))]};
 const sil=(m,r,n,z0,z1,o=0)=>{const N=[...Array(n)].map((_,i)=>{const t=o+i*2*Math.PI/n;return[m[0]+r*Math.cos(t),m[1]+r*Math.sin(t)]});return[...N.map((k,i)=>{const e=N[(i+1)%n];return[[...k,z0],[...e,z0],[...e,z1],[...k,z1]]}),N.map(k=>[...k,z1])]};
 const A=5.35,B=6,H0=15,E=P(A,-B),hm=P(0,B+1.6),MK=P(A+12,-1.5),TEP=[[33,-15],[33,17]],ZM=[24.2,-4.5];
 // Hatîm duvarı on iki parça: öndeki ile arkadaki doğru sırada boyansın
 const HT=[...Array(12)].map((_,i)=>{const t=i=>45*DR_+i*Math.PI/12,y=(r,u)=>[hm[0]+r*Math.cos(u),hm[1]+r*Math.sin(u)],[a,b]=[t(i),t(i+1)],o=[y(7,a),y(7,b),y(5.7,b),y(5.7,a)];return[...[[0,1],[2,3],[3,0],[1,2]].map(([p,q])=>[[...o[p],0],[...o[q],0],[...o[q],1.31],[...o[p],1.31]]),o.map(k=>[...k,1.31])]});
 // yer: sayının durduğu nokta, bakılan yön. Duraklar: yön (kuzeyden saat yönünde derece), yükseklik, uzaklık, bakılan nokta
 const Y=[{p:[E[0]+3.4,E[1]-.4,1.5],n:[1,0]},{p:P(A+.8,-B+6.2,4.4),n:n1},c?{p:P(-A-1,-B+2.5,7),n:[-Q,-Q]}:{p:P(A+.6,-B+1.2,7.6),n:n1},{p:[hm[0]+d[0]*2.2,hm[1]+d[1]*2.2,.2]},{p:[P(-A,-B)[0]-.3,P(-A,-B)[1]-3,1.8],n:[0,-1]},{p:[MK[0]+.6,MK[1]+3.4,3.2]},{p:[TEP[0][0],TEP[0][1],5.6]},{p:[TEP[1][0],TEP[1][1],5.6]},{p:[ZM[0],ZM[1],2.4]}],
 D=[[92,38,40,[4,0,4]],[52,34,38,[3,3,4.5]],c?[-132,34,38,[-3,-3,4.5]]:[58,34,36,[4,2,4.5]],[-38,44,50,[-4,6,4]],[-172,36,40,[0,-4,4]],[-300,42,50,[8,7,2]],[-262,52,86,[14,1,0]],[-272,46,56,[11,-1,0]]],UST=[180,86,84,[9,1,0]];
 if(c)for(const L of[Y,D])L.splice(2,2,L[3],L[2]);
 // G'den p'ye bakışı Kâbe kesiyor mu
 const ort=p=>{const c3=v=>[(v[0]+v[1])*Q,(v[1]-v[0])*Q,v[2]],o=c3(G),e=c3(p),S=[[-A,A],[-B,B],[0,H0]];let t0=0,t1=.985;for(let i=0;i<3;i++){const u=e[i]-o[i]||1e-9,x=(S[i][0]-o[i])/u,y=(S[i][1]-o[i])/u;t0=Math.max(t0,Math.min(x,y));t1=Math.min(t1,Math.max(x,y))}return t0<t1};
 let W=0,H=0,f=1,b=[...UST.slice(0,3),...UST[3]],on=0,G=[0,0,0],R,U,I,son=[],yz='sans-serif';const hi=c?2:3,mu=c?3:2;
 const nok=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],yon=()=>{const y=b[0]*DR_,e=b[1]*DR_,ce=Math.cos(e),se=Math.sin(e);I=[-Math.sin(y)*ce,-Math.cos(y)*ce,-se];R=[-Math.cos(y),Math.sin(y),0];U=[-Math.sin(y)*se,-Math.cos(y)*se,ce];G=[0,1,2].map(i=>b[3+i]-I[i]*b[2])},
 iz=p=>{const v=[p[0]-G[0],p[1]-G[1],(p[2]||0)-G[2]],z=Math.max(1,nok(v,I));return[W/2+nok(v,R)*f/z,H/2-nok(v,U)*f/z,z]},
 yol=(L,k=1)=>{X.beginPath();L.forEach((p,i)=>{const q=iz(p);i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])});if(k)X.closePath()},cem=(r,n=64,m=[0,0],a=0,e=2*Math.PI)=>[...Array(n+1)].map((_,i)=>{const t=a+(e-a)*i/n;return[m[0]+r*Math.cos(t),m[1]+r*Math.sin(t),0]}),
 isik=n=>.62+.38*Math.max(0,n[0]*.35-n[1]*.45+n[2]*.82),
 yuz=(F,r,kn)=>{for(const L of F){const a=[0,1,2].map(i=>L[1][i]-L[0][i]),e=[0,1,2].map(i=>L[2][i]-L[1][i]);let n=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]];const u=Math.hypot(...n);n=n.map(x=>x/u);if(nok(n,[0,1,2].map(i=>L[0][i]-G[i]))>=0)continue;const s=isik(n);yol(L);X.fillStyle=`rgb(${r.map(x=>x*s|0)})`;X.fill();X.lineWidth=kn?1.2:.7;X.strokeStyle=kn||X.fillStyle;X.stroke()}},
 // Kâbe'nin yalnız bakana dönük duvarındaki şerit, kapı gibi düz parçalar. s: duvar (0 kapı, 1 Hicr, 2 arka, 3 Yemânî), t0-t1 duvar boyunca
 duv=(s,t0,t1,z0,z1,r,x)=>{const[o,q,g]=[[P(A,-B),P(A,B),n1],[P(A,B),P(-A,B),d],[P(-A,B),P(-A,-B),[-Q,-Q]],[P(-A,-B),P(A,-B),[Q,-Q]]][s];if(g[0]*(o[0]-G[0])+g[1]*(o[1]-G[1])>=0)return;const l=Math.hypot(q[0]-o[0],q[1]-o[1]),y=(t,z)=>[o[0]+(q[0]-o[0])*t/l,o[1]+(q[1]-o[1])*t/l,z];yol([y(t0,z0),y(t1,z0),y(t1,z1),y(t0,z1)]);X.fillStyle=r;X.fill();if(x){X.strokeStyle=x;X.lineWidth=2.5;X.stroke()}},
 VR='#ffb95e',cal=()=>{yz=getComputedStyle(cv).fontFamily;W=cv.clientWidth;H=cv.clientHeight;const o=Math.min(2,devicePixelRatio||1);cv.width=W*o;cv.height=H*o;X.setTransform(o,0,0,o,0,0);f=Math.min(W,H*1.12)*1.18},
 ciz=()=>{yon();X.clearRect(0,0,W,H);const o=iz([0,0,0]);
  // mermer zemin, sa'y yeri, tavaf çizgisi
  yol(cem(27));const zg=X.createRadialGradient(o[0],o[1],0,o[0],o[1],27*f/b[2]);zg.addColorStop(0,'#efe6d6');zg.addColorStop(.75,'#cfc4b4');zg.addColorStop(1,'#a79d95');X.fillStyle=zg;X.fill();X.strokeStyle='#8d7f7466';X.lineWidth=1;for(const r of[12,17.5,23.5]){yol(cem(r));X.stroke()}
  yol([[31,-15,0],[35,-15,0],[35,17,0],[31,17,0]]);X.fillStyle=on==6?'#e5b56f':'#b9ada0';X.fill();
  X.setLineDash([1,8]);X.lineCap='round';X.lineWidth=3;X.strokeStyle='#7a4a12';yol(cem(20.5));X.stroke();X.setLineDash([]);
  for(const t of[-35,85,205]){const u=t*DR_,q=(r,e)=>[r*Math.cos(u+e),r*Math.sin(u+e),0];yol([q(19.1,-.07),q(20.5,.03),q(21.9,-.07)],0);X.lineWidth=3;X.strokeStyle='#7a4a12';X.stroke()}
  yol([E,[27,E[1],0]],0);X.setLineDash([5,5]);X.lineWidth=2;X.strokeStyle=on?'#7a4a1266':'#c0660a';X.stroke();X.setLineDash([]);
  if(on==hi){yol(cem(5.7,24,hm,45*DR_,225*DR_));X.fillStyle='#ffb95eaa';X.fill()}
  // zemzem: yerdeki yuvarlak taş, kuyunun yeri
  yol(cem(1.7,24,ZM));X.fillStyle=on==7?'#ffb95e':'#8fb3bd';X.fill();X.lineWidth=2;X.strokeStyle=on==7?'#c0660a':'#5d7f89';X.stroke();
  // gölge: ışık güneydoğudan
  yol([P(A,B),P(-A,B),P(-A,-B),[P(-A,-B)[0]-6,P(-A,-B)[1]+4,0],[P(-A,B)[0]-6,P(-A,B)[1]+4,0],[P(A,B)[0]-6,P(A,B)[1]+4,0]]);X.fillStyle='#2a201a38';X.fill();
  const C=[[0,0,()=>{yuz(kut(-A-.45,A+.45,-B-.45,B+.45,0,.5),[214,203,186]);yuz(kut(-A,A,-B,B,.5,H0),[30,25,24],'#5a4a3a');for(let s=0;s<4;s++){const l=s%2?2*A:2*B;duv(s,0,l,10.1,11.2,'#d3a447');duv(s,0,l,10.35,10.45,'#8a6420');duv(s,0,l,10.85,10.95,'#8a6420')}
    duv(0,2,3.9,1.92,5.2,on==1?VR:'#dcae4e',on==1?'#fff2d8':'#8a6420');if(c)on==mu&&duv(2,2*B-4,2*B-.6,.6,8,'#ffb95e99',VR);else on==mu&&duv(0,.35,1.85,.6,8,'#ffb95e99',VR);
    if(E[0]-G[0]<0){const q=iz([E[0]+.1,E[1],1.6]),r=Math.max(2.6,.75*f/q[2]);X.beginPath();X.ellipse(q[0],q[1],r,r*1.25,0,0,7);X.fillStyle=on?'#dfe3e8':VR;X.fill();X.beginPath();X.ellipse(q[0],q[1],r*.55,r*.75,0,0,7);X.fillStyle='#120d0c';X.fill()}
    if(on==4){const S=P(-A,-B);if(S[1]-G[1]>0){yol([[S[0],S[1]-.1,.5],[S[0],S[1]-.1,8]],0);X.lineWidth=6;X.strokeStyle=VR;X.stroke()}}}],
   ...HT.map(F=>[F[4][0][0],F[4][0][1],()=>yuz(F,on==hi?[255,196,118]:[236,226,208])]),[MK[0],MK[1],()=>{yuz(sil(MK,1.5,6,0,.7),[150,140,128]);yuz(sil(MK,1.25,6,.7,2.7),on==5?[255,185,94]:[214,170,84],'#7a5a20');yuz(sil(MK,.8,6,2.7,3.5),on==5?[255,205,130]:[226,190,110])}],
   ...TEP.map(m=>[m[0],m[1],()=>{for(const[r,z0,z1]of[[4.2,0,1.2],[3,1.2,2.5],[1.7,2.5,3.7]])yuz(sil(m,r,10,z0,z1),on==6?[232,170,98]:[158,134,112])}])];
  C.map(x=>[Math.hypot(x[0]-G[0],x[1]-G[1]),x[2]]).sort((a,b)=>b[0]-a[0]).forEach(x=>x[1]());
  // sayılar: arkada kalanlar yazılmaz
  son=[];const N=Y.map((y,i)=>{const q=iz(y.p),k=i>6?i-1:i;return{i:k,q,s:k==on,a:ort(y.p)||y.n&&b[1]<70&&y.n[0]*(G[0]-y.p[0])+y.n[1]*(G[1]-y.p[1])<0?0:1}}).filter(n=>n.s||n.a).sort((a,b)=>a.s-b.s||b.q[2]-a.q[2]);
  for(const n of N){const r=n.s?16:13.5;X.beginPath();X.arc(n.q[0],n.q[1],r,0,7);X.fillStyle=n.s?'#ffe9c9':'#241a2e';X.fill();X.strokeStyle=n.s?'#c0660a':'#ffe3ab';X.lineWidth=n.s?2.5:1.4;X.stroke();X.fillStyle=n.s?'#2b1408':'#ffe3ab';X.font=`600 ${n.s?17:15}px ${yz}`;X.textAlign='center';X.textBaseline='middle';X.fillText(n.i+1,n.q[0],n.q[1]+1);son.push([n.i,n.q[0],n.q[1]])}};
 let ra=0,ol=[];
 const git=(i,h)=>{if(i>=0)on=i;const y=i<0?[UST[0],UST[1],UST[2],UST[3]]:D[i];let g=y[0];while(g>b[0]+1)g-=360;while(g<b[0]-359)g+=360;const z=[g,y[1],y[2],...y[3]],b0=[...b];cancelAnimationFrame(ra);const sr=h||document.hidden?0:Math.min(2200,900+Math.abs(g-b0[0])*5);if(!sr){b=z;ciz();return}
  const t0=performance.now();ol=[];const ad=t=>{const u=Math.min(1,Math.max(0,(t-t0)/sr)),e=u*u*u*(u*(u*6-15)+10);b=b0.map((x,j)=>x+(z[j]-x)*e);const p=performance.now();ciz();ol.push(performance.now()-p);if(u<1)ra=requestAnimationFrame(ad);else if(ol.length>5&&ol.sort((a,b)=>a-b)[ol.length>>1]>28)yed()};ra=requestAnimationFrame(ad)},
 // telefon yetişemiyorsa düz çizime dönülür
 yed=()=>{kb3Yok=1;cv.hidden=true;svg.style.display=''};
 cv.id='kb3';cv.setAttribute('role','img');cv.setAttribute('aria-label',svg.getAttribute('aria-label'));svg.before(cv);svg.style.display='none';cal();on=0;ciz();
 return{cv,git,sec:e=>{const k=cv.getBoundingClientRect(),x=e.clientX-k.left,y=e.clientY-k.top,n=son.map(s=>[Math.hypot(s[1]-x,s[2]-y),s[0]]).sort((a,b)=>a[0]-b[0])[0];return n&&n[0]<30?n[1]:-1},boy:()=>{if(cv.isConnected&&!cv.hidden){cal();ciz()}},ol:()=>ol,b:()=>b,koy:x=>{b=x;ciz()},ust:()=>git(-1,still)}}

let kb3Yok=0;
