// Hoca ve Dua'nın yeni düzeni (15 dil). Var olan düğmeleri yeni gruplara taşır; hiçbir düğme silinmez, işlevleri değişmez.
{const css=document.createElement('style');css.textContent=`
#og.dz #hc,#og.dz #hso{display:none!important}#og.dz #ogi{margin-top:0!important;padding:calc(14px + env(safe-area-inset-top)) 16px 14px!important}
#og.dz #ogi>h2{font-size:var(--yz-baslik3)!important;padding:0 54px 0 0!important;margin:0 auto 8px!important}#og.dz #ogu{top:calc(8px + env(safe-area-inset-top))!important}
#og.dz #hus{margin-bottom:6px;gap:6px 14px;flex-wrap:nowrap}#og.dz #hus #cin button{min-height:40px;padding:0 14px;font-size:15.5px}#og.dz #hus #ydg{min-height:44px;font-size:var(--yz-metin);white-space:nowrap}
.dzb{font:400 19px/1.2 var(--show)!important;color:var(--altin);margin:10px 0 7px!important;text-align:start}
#og.dz #hev{display:block}.dzg{display:grid;gap:8px;grid-template-columns:1fr 1fr}.dzg.d4{grid-template-columns:repeat(4,1fr);gap:7px}.dzg.d3{grid-template-columns:repeat(3,1fr);gap:7px}
#og.dz .dzg button,#du.dz .dzg button{position:relative;display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:2px!important;min-width:0!important;width:100%!important;min-height:66px;padding:8px 11px!important;border:0!important;border-radius:var(--ks-kart);overflow:hidden;background:#ffffff14;box-shadow:inset 0 0 0 1.5px #ffffff26;text-align:start;color:#fff}
.dzg b{font:600 16.5px/1.2 var(--sans,inherit)!important;font-family:inherit!important;min-width:0!important;white-space:normal!important;text-wrap:balance;position:relative}.dzg small{font-size:var(--yz-ek)!important;line-height:1.22;color:var(--soft)!important;text-align:start!important;flex:none!important;position:relative}
.dzg .im{padding-inline-end:58px!important}.dzg .im img{position:absolute;inset:0 0 0 auto;width:64px;height:100%;object-fit:cover;object-position:50% 25%;-webkit-mask-image:linear-gradient(90deg,#0000,#000 45%);mask-image:linear-gradient(90deg,#0000,#000 45%)}
#og.dz .dzg .on,#du.dz .dzg .on{background:var(--altin)!important;box-shadow:none!important}.dzg .on b{color:var(--koyu)}.dzg .on small{color:#5a4024!important}
#og.dz .d4 button{padding:0 0 7px!important;align-items:center!important;justify-content:flex-start!important}.d4 img{width:100%;height:62px;object-fit:cover;object-position:50% 22%;display:block}.d4 b{font-size:var(--yz-aciklama)!important;text-align:center;margin-top:4px}.d4 small{text-align:center!important;font-size:var(--yz-not)!important}
#og.dz .d3 button{min-height:62px;padding:7px 9px!important}.d3 b{font-size:15.5px!important}.d3 small{font-size:var(--yz-not)!important}
#du.dz #dic{flex:0 0 auto!important;overflow:visible!important;padding:calc(14px + env(safe-area-inset-top)) 60px 4px!important}#du.dz #dic h2{font-size:var(--yz-baslik3)!important;margin-bottom:2px!important}#du.dz #dic>p{font-size:16.5px!important;line-height:1.3!important}#du.dz #dic p small{display:inline!important;font-size:var(--yz-ek)!important;margin:0 0 0 6px!important}
#du.dz #ddg{display:block!important;flex:1;min-height:0;max-height:none!important;overflow-y:auto;padding:0 16px!important;margin:0 auto!important}#du.dz .dzg{gap:7px!important}#du.dz .dzg button{background:#1d1412d9!important;box-shadow:var(--cer-altin)!important;min-height:64px!important}#du.dz .dzb{text-shadow:0 1px 4px #120c0b,0 0 14px #120c0b}
#du.dz .d3 b{font-size:15.5px!important}#du.dz .d3 button{padding:7px 9px!important}#du.dz .cik{position:sticky;bottom:0;width:100%;margin:10px 0 calc(12px + env(safe-area-inset-bottom));background:#150f12f2!important}
.k1 .dzb{margin:7px 0 5px!important;font-size:var(--yz-satir)!important}.k1 .dzg button{min-height:52px!important;padding-block:5px!important}.k1 .d4 img{height:46px}.k1 .d3 button{min-height:50px!important}.k1#og #ogi>h2{font-size:25px!important;margin-bottom:4px!important}.k1 .dzg{gap:6px!important}.k1#du #dic h2{font-size:27px!important}.k1#du .cik{min-height:46px!important;margin-top:7px}
.k2 .d3 button:not(.on) small,.k2 .d4 small{display:none}.k2 .d4 img{height:38px}
.k3 .dzg small{display:none}.k3 .dzg button{min-height:46px!important}.k3 .d4 img{height:32px}.k3 .d4 button{padding-bottom:4px!important}
.k4 .dzb{margin:4px 0 3px!important;font-size:15.5px!important}.k4 .dzg{gap:5px!important}.k4 .dzg button{min-height:44px!important}.k4#og #ogi{padding-top:8px!important}.k4 .d4 img{height:26px}.k4#og .dzg:not(.d4) .im img{display:none}.k4#og.k4 .dzg .im.im{padding-inline-end:9px!important}.buyuk .k4#og.dz.dz .dzg .im.im{padding-inline-end:6px!important}.k4#du #dic>p{display:none}

#og.dz #ogu{position:absolute!important;inset:calc(6px + env(safe-area-inset-top)) 10px auto auto!important;width:auto!important;height:auto!important;padding:0!important;z-index:2}
#og.dz .dzg .im,#du.dz .dzg .im{padding-inline-end:54px!important}#og.dz .dzg .im img{width:60px;-webkit-mask-image:linear-gradient(90deg,#0000,#000 40%);mask-image:linear-gradient(90deg,#0000,#000 40%)}
#du.dz.dz.dz #ddg .dzg button{grid-column:auto!important;font-size:16.5px!important}#du.dz.dz.dz #ddg{gap:0!important}
#du.dz.dz.dz.k1 #ddg .dzg button{min-height:52px!important;padding-block:5px!important}#du.dz.dz.dz.k3 #ddg .dzg button{min-height:46px!important}#du.dz.dz.dz.k4 #ddg .dzg button{min-height:44px!important;padding-block:3px!important}
.g1 .d4 img{height:88px}#og.g1 .dzg:not(.d4) button{min-height:78px}.g1 .dzb{margin:15px 0 9px!important;font-size:21px!important}
#du.dz #dic p small{white-space:nowrap}.buyuk #og.dz .dzg .im{padding-inline-end:42px!important;padding-inline-start:9px!important}.buyuk #og.dz .dzg .im img{width:50px}
@media(max-width:345px){.buyuk #og.dz .d3 button,.buyuk #du.dz .d3 button{padding-inline:6px!important}.buyuk #og.dz .d3 b,.buyuk #du.dz .d3 b{font-size:14.5px!important}.buyuk #og.dz .d4 b{font-size:var(--yz-ek)!important}}
#og.dz #ogi{mask-image:linear-gradient(#000 calc(100% - 10px),#0000)!important;-webkit-mask-image:linear-gradient(#000 calc(100% - 10px),#0000)!important}#og.k4 #ogi{padding-bottom:4px!important}.k4#og #hus #cin button{min-height:34px!important}
#og.dz.dz.dz.k5 .dzg:not(.d4) button{padding-block:3px!important;min-height:44px!important}#og.dz.k5 .dzg:not(.d4) b{line-height:1.1!important}
#og#og.dz .dzg:not(.d4):not(.d3)>:last-child:nth-child(odd),#du#du#du#du.dz #ddg .dzg:not(.d4):not(.d3)>:last-child:nth-child(odd){grid-column:1/-1!important}
[dir=rtl] #og.dz .dzg .im img{inset:0 auto 0 0;-webkit-mask-image:linear-gradient(-90deg,#0000,#000 40%);mask-image:linear-gradient(-90deg,#0000,#000 40%)}html:not([lang=tr]) :is(#og,#du).dz .dzg :is(b,small){overflow-wrap:break-word;hyphens:manual}
html:not([lang=tr]) #og.dz #hus #cin button{white-space:nowrap;padding:0 11px}html:not([lang=tr]) #og.dz #hus{gap:6px 10px}html:not([lang=tr]) #og.dz #hus #ydg{white-space:normal!important;min-width:0;flex:1;text-align:start;line-height:1.2}
html:not([lang=tr]) #og#og#og.dz.k2 .d4 b{font-size:13.5px!important}html:not([lang=tr]) :is(#og#og#og,#du#du#du#du).dz.k4 .dzg:not(.d4) button{padding-inline:8px!important;font-size:15.5px!important}html:not([lang=tr]) :is(#og#og#og,#du#du#du#du).dz.k4 .dzg:not(.d4) b{font-size:15.5px!important}
#du#du#du#du.dz.k5 #ddg .dzg button{padding-block:3px!important}#du#du#du#du.dz.k5 .dzg b{line-height:1.12!important}#du#du#du#du.dz.k5 .dzb{margin:5px 0 4px!important}#du#du#du#du.dz.k5 #ddg .dzg,#og#og#og.dz.k6 .dzg{gap:6px!important}
.k6 .d4 img{display:none!important}html[lang=ru] #og#og#og.dz .d4 b{letter-spacing:-.45px}html[lang=ru] #og#og#og#og.dz.k4 .d4 b{font-size:12px!important}html[lang=ru] #og#og#og.dz.k4 #hus #ydg{font-size:12px}html[lang=ru] #og#og#og.dz.k4 #hus #cin button{padding:0 5px;font-size:12.5px}html[lang=sw] #og#og.dz #hus #cin button{padding:0 6px;font-size:var(--yz-not)}html[lang=sw] #og#og#og.dz.k4 #hus #cin button{padding:0 4px;font-size:12px}#og#og.dz.k4 #hus #cin button{padding:0 10px}html:not([lang=tr]) #og#og#og.dz.k4 .d4 b{font-size:12.5px!important}html:not([lang=tr]) #og#og.dz.k4 #hus #cin button{padding:0 7px;font-size:13.5px;min-height:32px!important}html:not([lang=tr]) #og#og.dz.k4 #hus #ydg{font-size:13.5px;min-height:40px}html:not([lang=tr]) #og#og.dz.k4 #hus{gap:4px 8px;margin-bottom:0}
#du#du#du#du.dz.k6 #dic h2{font-size:21px!important}#du#du#du#du.dz.k6 #dic{padding-top:calc(6px + env(safe-area-inset-top))!important}#og#og#og.dz.k6 #ogi>h2{font-size:var(--yz-oku1)!important;margin-bottom:2px!important}#og#og#og.dz.k6 #ogi{padding-top:calc(4px + env(safe-area-inset-top))!important}#og#og#og.dz.k6 .dzg:not(.d4) button{padding-block:2px!important}#og#og#og.dz.k6 .d4 button{justify-content:center!important;padding:0!important}:is(#og#og#og,#du#du#du#du).dz.k6 .dzb{font-size:var(--yz-ek)!important;margin:3px 0 2px!important}:is(#og#og#og,#du#du#du#du).dz.k6 .dzg:not(.d4) b{font-size:14.5px!important}#du#du#du#du.dz.k6 .cik{margin-top:4px!important;margin-bottom:calc(6px + env(safe-area-inset-bottom))!important}
/* Rusça mezhep adları uzun: satırda bölünmesin */html[lang=ru] #og#og.dz:not(.k4) #hus #cin button{padding:0 7px;font-size:var(--yz-ek)}html[lang=ru] #og#og.dz:not(.k4) #hus #ydg{font-size:var(--yz-ek)}
#du.dz.g2:not(.k1) #ddg{flex:0 0 auto!important;margin-top:auto!important}
`;document.head.append(css);
const kur=(K,ad,cls,L)=>{L=L.filter(x=>x&&x[0]);if(!L.length)return;const h=document.createElement('h3');h.className='dzb';h.textContent=ad;const g=document.createElement('div');g.className='dzg '+cls;g.setAttribute('role','group');g.setAttribute('aria-label',ad);for(const[b,a,s,r,o]of L){b.className=(o?'on ':'')+(r&&cls!='d4'?'im':'');b.innerHTML=(r?`<img src="hoca/${r}.webp" alt="">`:'')+`<b>${a}</b>${s?`<small>${s}</small>`:''}`;g.append(b)}K.append(h,g)};
// Sığmazsa sırayla sıkışır: aralıklar, küçük kutuların alt yazısı, bütün alt yazılar. Son çare kaydırma
const sig=(D,son,alt)=>{const k=['k1','k2','k3','k4','k5','k6'];D.classList.remove(...k,'g1','g2');if(D.id=='og'){D.classList.add('g1');if(son()<=alt()-40)return;D.classList.remove('g1')}else if(son()<=alt()+1){D.classList.add('g2');return}for(const c of k){if(son()<=alt()+1)return;D.classList.add(c)}};
const hKur=(D,V,L)=>{const say=V.querySelectorAll('button').length;V.replaceChildren();L.forEach(x=>kur(V,x[0],x[1],x[2]));if(V.querySelectorAll('button').length!=say)console.error('HOCA KAYIP DÜĞME',say);const f=()=>sig(D,()=>V.getBoundingClientRect().bottom,()=>$('ogd').getBoundingClientRect().top-4);cevHemen();f()};
window.hDuz=()=>{const D=$('og'),V=$('hev');D.classList.toggle('dz',hb=='ev');if(hb!='ev'||!V)return;const q=s=>V.querySelector(s),p=kad_()?'k-':'e-';
 // Türkçe dışında adlar ve alt yazılar düğmenin kendi sözüdür, yalnız başlıklar yenidir; metin burada Türkçe yazılır, dil.js çevirir
 const o=(b,r,x)=>b&&[b,b.querySelector('b').textContent,b.querySelector('small')?.textContent,r,x],adm=b=>b.querySelector('small').textContent.split(', ').pop();
 if(DIL!='tr'){const A=q('[data-g=a]'),G=q('[data-g=g]'),L=[['Başına bir şey gelince','',[o(q('[data-sn]'),0,1),o(q('[data-g=y]'),p+'ko0'),o(q('#telh'),'o-kr1'),o(q('[data-km]'))]],
  ['Öğren','d4',[[A,'Abdest',adm(A),p+'ab0'],[G,'Gusül',adm(G),'su'],[q('[data-g=n]'),DIL=='en'?'Namaz kıl':'Namaz','',p+'kiyam'],[q('[data-g=s]'),'Sureler','',p+'otur']]],
  ['İbadet ve aile','',[o(q('[data-hj="1"]')),o(q('[data-hj="0"]')),o(q('#zkh')),o(q('#ish')),o(q('#hkh'))]]];hKur(D,V,L);return}
 const L=[['Başına bir şey gelince','',[[q('[data-sn]'),'Şimdi ne yapayım?',(typeof snD!='undefined'?snD().length:'')+' durum, kısa cevap',0,1],[q('[data-g=y]'),'Hastalık, yolculuk','Sandalyede namaz, sehiv',p+'ko0'],[q('#telh'),'Namaz ve oruç borcum','Yemin, kul hakkı, tövbe','o-kr1'],[q('[data-km]'),'Kime sorayım?','Fetva ve yardım hatları']]],
 ['Öğren','d4',[[q('[data-g=a]'),'Abdest',q('[data-g=a] small').textContent,p+'ab0'],[q('[data-g=g]'),'Gusül',q('[data-g=g] small').textContent.split(', ').pop(),'su'],[q('[data-g=n]'),'Namaz',hKal()?hKal()+1+'. adımda':'Adım adım',p+'kiyam'],[q('[data-g=s]'),'Sureler',SUR.length+' sure',p+'otur']]],
 ['İbadet ve aile','',[[q('[data-hj="1"]'),'Haccım sürüyor',typeof hjIler!='undefined'?hjIler():''],[q('[data-hj="0"]'),'Hac ve beş şart','Umre, İslam’ın şartları'],[q('#zkh'),'Zekât, fitre, kurban',yolu()==2?'Humus, fidye':'Fidye, sadaka'],[q('#ish'),'Çocuğuma isim','Anlamlarıyla'],[q('#hkh'),'Kısa hikâyeler','Sesli, birer dakikalık']]]];
 hKur(D,V,L)};
const dKur=(D,K,B,kp,L)=>{const say=B.length-1;K.replaceChildren();L.forEach(x=>kur(K,x[0],x[1],x[2]));if(K.querySelectorAll('button').length!=say)console.error('DUA KAYIP DÜĞME',say);K.append(kp);cevHemen();sig(D,()=>K.scrollHeight,()=>K.clientHeight)};
window.dDuz=()=>{const D=$('du');const ev=dG<0&&!dSon;D.classList.toggle('dz',ev);if(!ev)return;const K=$('ddg'),B=[...K.children],q=t=>B.find(b=>(b.querySelector('b')||b).textContent.replace(/\s+/g,' ').trim()==t),kp=B.at(-1),n=HIS.filter(y=>hsVar(y)&&y.g<=HGR.length).length;
 if(DIL!='tr'){const o=t=>{const b=q(t);return b&&[b,t,b.querySelector('small')?.textContent||'',0,t=='Kısa hikâyeler']};dKur(D,K,B,kp,[['Dua et','',['Gün içinde','Kendim','Ailem ve sevdiklerim','Hastalar','Dert, borç, sıkıntı','Nazar, bela, kaza'].map(o)],['Vefat ve kabir','',['Kabir ziyareti','Vefat edenlerimiz','Hatim ve mevlitten sonra'].map(o)],['Dinle ve oku','',['Kısa hikâyeler','Kur’an dinle','Mevlit','İlahi ve kaside','Ezân-ı Şerif','Ezan makamları'].map(o)]]);return}
 const L=[['Dua et','',[[q('Gün içinde'),'Gün içinde','Uyanınca, yemekte'],[q('Kendim'),'Kendim','Gönül ferahlığı'],[q('Ailem ve sevdiklerim'),'Ailem, sevdiklerim','Eş, çocuk, anne baba'],[q('Hastalar'),'Hastalar','Şifa duası'],[q('Dert, borç, sıkıntı'),'Dert, borç, sıkıntı','Darda kalınca'],[q('Nazar, bela, kaza'),'Nazar, bela, kaza','Korunmak için']]],
 ['Vefat ve kabir','d3',[[q('Kabir ziyareti'),'Kabir ziyareti','Yâsin, selâm'],[q('Vefat edenlerimiz'),'Vefat edenler','Onlara dua'],[q('Hatim ve mevlitten sonra'),'Hatim, mevlit duası','Bitince okunur']]],
 ['Dinle',q('Kur’an dinle')?'':'d3',[[q('Kısa hikâyeler'),'Kısa hikâyeler','Kısadan hisse',0,1],[q('Kur’an dinle'),'Kur’an dinle','Kısa sureler, Yâsin'],[q('Mevlit'),'Mevlit','Dinle, oku'],[q('İlahi ve kaside'),'İlahi, kaside',''],[q('Ezân-ı Şerif')||q('Ezan makamları'),'<span style="white-space:nowrap">Ezân-ı</span> Şerif','Makamlarıyla']]]];
 dKur(D,K,B,kp,L)};
}

{const s=document.createElement("style");s.textContent=`/* UI UX Pro Max kurallarına göre ek: touch-spacing (8px), whitespace-balance / section spacing hierarchy,
   scrim and modal legibility, surface readability, border visibility (3:1), press-feedback, reduced-motion, focus */

/* 1) Dokunma aralığı: her kapı arası en az 8px (touch-spacing), 4/8 ritmi (spacing-scale) */
#og#og.dz .dzg,#du#du#du.dz .dzg{gap:8px!important}

/* 2) Bölüm başlığı: üstte geniş, altta dar boşluk; ince altın çizgi bölümü ayırır (whitespace-balance, divider visibility) */
#og#og.dz .dzb,#du#du#du.dz .dzb{display:flex!important;align-items:center;gap:12px;letter-spacing:0}
#og#og.dz .dzb::after,#du#du#du.dz .dzb::after{content:"";flex:1;height:1px;min-width:24px;background:linear-gradient(90deg,#ffe3ab66,#ffe3ab00)}
#og#og.dz.g1 .dzb{margin:24px 0 8px!important}
#og#og.dz.g1 .dzb:first-child{margin-top:12px!important}
#du#du#du.dz.g2 .dzb{margin:16px 0 8px!important}
#du#du#du.dz.g2 .dzb:first-child{margin-top:0!important}

/* 3) Kapı yüzeyi: zeminden net ayrılan yüzey, ince ama 3:1 görünür sınır (surface readability, control boundary contrast) */
#og#og.dz .dzg button:not(.on){background:#ffffff12!important;box-shadow:var(--cer-ince)!important}
#du#du#du.dz #ddg .dzg button:not(.on){background:#1b1312f5!important;box-shadow:var(--cer-altin)!important}
#og#og.dz .dzg button,#du#du#du.dz #ddg .dzg button{touch-action:manipulation;transition:transform .12s ease-out,filter .12s ease-out!important}
/* tek ana eylem altın kalır (primary-action); alt yazısı koyu zeminde 4.5 üstü */
#og#og.dz .dzg .on small,#du#du#du.dz #ddg .dzg .on small{color:#4a3218!important}

/* 4) Basınca geri bildirim, yerleşimi oynatmadan (press-feedback, stable interaction states) */
#og#og.dz .dzg button:active,#du#du#du.dz #ddg .dzg button:active{transform:scale(.97)!important;filter:brightness(1.18)}
#og#og.dz .dzg button:focus-visible,#du#du#du.dz #ddg button:focus-visible{outline:3px solid #ffe3ab;outline-offset:-3px}
@media(prefers-reduced-motion:reduce){#og#og.dz .dzg button,#du#du#du.dz #ddg .dzg button{transition:none!important}
 #og#og.dz .dzg button:active,#du#du#du.dz #ddg .dzg button:active{transform:none!important}}

/* 5) Hoca, geniş ekran: yazı ölçeği tutarlı 14/16 (font-scale, readable font size) */
#og#og.dz.g1 .d3 b,#og#og.dz.g1 .d4 b{font-size:var(--yz-metin)!important}
#og#og.dz.g1 .d3 small,#og#og.dz.g1 .d4 small{font-size:var(--yz-ek)!important}
#og#og.dz.g1 .d4 button{padding-bottom:10px!important}
#og#og.dz.g1 .d4 b{margin-top:8px}
#og#og.dz.g1 .dzg:not(.d4) button{padding-block:10px!important}

/* 6) Hoca, küçük ekran: 8px aralığın yerini alttaki boşluktan al, kapılar yine ilk ekranda */
#og#og.dz.k4 #ogd{padding-bottom:calc(10px + env(safe-area-inset-bottom))!important}

/* 7) Dua: resmin üstündeki yazı için perde (scrim and modal legibility); resim yerinde kalır */
#du#du#du.dz #dic{background:linear-gradient(#120c0bb8,#120c0b66 62%,#120c0b00)!important}
#du#du#du.dz #ddg{z-index:5;padding-top:40px!important;background:linear-gradient(#150f1200,#150f1233 16px,#150f1273 34px,#150f12a6 56px,#150f12cc 160px,#150f12eb)!important}
#du#du#du.dz.k1 #ddg{padding-top:6px!important;background:linear-gradient(#150f1200,#150f1280 30px,#150f12c2 150px,#150f12e6)!important}
#du#du#du.dz .dzb{text-shadow:0 1px 3px #120c0b,0 0 12px #120c0b!important}
#du#du#du.dz #ddg .cik{background:#150f12f5!important}

/* 8) Dua, küçük ekran: Kapat altında boşa duran yer bölümler arasına dağıtılır (section spacing hierarchy) */
@media(min-height:560px){#du#du#du.dz.k4 .dzb{margin:15px 0 7px!important}#du#du#du.dz.k4 .dzb:first-child{margin-top:4px!important}}

/* 9) Birleşik: açıklama yazısı Dua'da da 14 (Refactoring UI denemesinden), dar kutuda "Çocuğuma" kenara dayanmasın */
#du#du#du.dz:not(.k4) .dzg small{font-size:var(--yz-ek)!important;line-height:1.3!important}
#og#og.dz.k4 .d3 button{padding-inline:6px!important}
#og#og.dz.k4 .dzg.d3{gap:5px!important}

/* 10) Hoca kapıları griye değil laciverte çalsın; seçili Erkek/Kadın belirgin olsun (Taste Skill denemesinden) */
#og#og.dz .dzg button:not(.on){background:#1d2540!important}
#og#og.dz #hus #cin button[aria-pressed=true]{background:#4a5488!important;color:#fff!important}
#og#og.dz:not(.k2) .dzg small{font-size:var(--yz-ek)!important}
`;document.head.append(s)}
