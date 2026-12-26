// Dua ve Kabir'in ışığı. Dua: kandilden doğan altın tanecikler, her Âmin'de göğe yükselir, sahne bir ton daha ısınır.
// Kabir: ufukta yatay süzülen birkaç soluk tanecik. Mezardan ışık çıkmaz, sayı ve kabul sözü yoktur. Okunan metnin üstünden geçmez.
const nurYap=(kap,tuval)=>{const c=tuval.getContext('2d');if(!c){const y=()=>{};return{ac:y,sil:y,kapat:y,at:y,say:()=>0}}let T=[],ac=0,son=0,bek=0,sah=null,hiz=.35,W=0,H=0,k=1;
 const PUL=renk=>{const p=document.createElement('canvas');p.width=p.height=32;const x=p.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fffdf4');g.addColorStop(.16,renk+'f2');g.addColorStop(.42,renk+'4d');g.addColorStop(1,renk+'00');x.fillStyle=g;x.fillRect(0,0,32,32);return p},P={a:PUL('#ffd27a'),s:PUL('#dfe6ff')};
 const olc=()=>{k=Math.min(2,devicePixelRatio||1);W=tuval.clientWidth;H=tuval.clientHeight;if(tuval.width!=Math.round(W*k)||tuval.height!=Math.round(H*k)){tuval.width=Math.round(W*k);tuval.height=Math.round(H*k)}};
 const don=t=>{if(!ac)return;requestAnimationFrame(don);const d=Math.min(.05,(t-son)/1e3);if(d<.015)return;son=t;olc();if(sah&&!document.hidden){bek-=d;if(bek<=0){bek=hiz*(.6+Math.random()*.8);sah(T,W,H)}}
  c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,H);T=T.filter(p=>(p.t+=d)<p.o);
  for(const p of T){if(p.t<0)continue;p.vx+=(p.ax||0)*d;p.vy+=(p.ay||0)*d;p.x+=(p.vx+Math.sin(p.t*p.f+p.s)*p.g)*d;p.y+=p.vy*d;const u=p.t/p.o,r=p.r*4;c.globalAlpha=p.a*Math.min(1,u*5)*Math.min(1,(1-u)*2.4)*(.82+.18*Math.sin(p.t*3+p.s));c.drawImage(P[p.k||'a'],p.x-r,p.y-r,r*2,r*2)}c.globalAlpha=1};
 return{ac:(f,h)=>{sah=f;hiz=h||.35;bek=0;if(still||ac)return;ac=1;son=performance.now();requestAnimationFrame(don)},sil:()=>{T=[]},kapat:()=>{ac=0;T=[];sah=null;c.clearRect(0,0,9999,9999)},at:p=>{if(!still)T.push(...p)},say:()=>T.length}};
const nR=(a,b)=>a+Math.random()*(b-a),nT=(x,y,vx,vy,o,r,a,e)=>({x,y,vx,vy,o,r,a,t:0,f:nR(.8,1.8),g:nR(3,9),s:nR(0,6.3),...e});
// Resmin (en, boy) içindeki bir noktasının ekrandaki yeri: background-size cover hesabı
const nYer=(W,H,en,boy,px,py,x,y)=>{const s=Math.max(W/en,H/boy);return[x*s+(W-en*s)*px,y*s+(H-boy*s)*py]};
