// Ayarlar'ın iki katı: ilk ekranda dokuz satır, her satırda bugünkü seçim yazar; dokununca o konunun sayfası açılır, Geri ilk ekrana döner.
// Hiçbir ayar silinmez: var olan satırlar kimlikleri ve işleriyle sayfalarına taşınır. Büyük yazı ve dil ilk ekranda doğrudan değişir.
{const D=$('ay'),css=document.createElement('style');css.textContent=`
#ay[open]{overflow-x:hidden;display:flex;flex-direction:column;height:92%}#ay>*{flex:none}#ay>.altd{margin-top:auto}
#ab{outline:none}.ayl{display:flex;flex:1 0 auto!important;flex-direction:column;gap:12px;padding:8px 0 4px}.ayl[hidden],.ays[hidden]{display:none}
.ayk{display:flex;flex-direction:column;flex:1 0 auto;border-radius:var(--ks-dugme);background:#ffffff12;box-shadow:var(--cer-ince);overflow:hidden}.ayl .ayk{max-height:calc(var(--n)*82px)}
.ayk>.ayr{position:relative;display:flex;flex:1 0 auto;align-items:center;gap:14px;width:100%;min-height:60px;margin:0;padding:7px 14px;color:#fff;text-align:start;font-size:var(--yz-satir);font-weight:500;touch-action:manipulation;transition:background-color .12s ease-out}
.ayk>.ayr+.ayr::before{content:"";position:absolute;inset:0 14px auto 52px;height:1px;background:#ffffff24}[dir=rtl] .ayk>.ayr+.ayr::before{inset:0 52px auto 14px}
.ayr:active{background:#ffffff1f}.ayr:focus-visible,.ayr:has(select:focus-visible,input:focus-visible){outline:3px solid #ffe3ab;outline-offset:-3px;border-radius:var(--ks-dugme)}
.ayr>svg{flex:none;width:24px;height:24px;fill:none;stroke:var(--altin);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.ayr>svg.ayo{width:9px;height:16px;stroke:#ffffffb3;stroke-width:2}[dir=rtl] .ayr>svg.ayo{transform:scaleX(-1)}
.ayr>span{flex:1;min-width:0}.ayr b{display:block;font-weight:500;line-height:1.25}.ayr small{display:block;grid-column:auto;font-size:var(--yz-aciklama);line-height:1.3;font-weight:400;color:var(--soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ay .ayr input[type=checkbox]{flex:none;grid-area:auto}#ay .ayr select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:var(--yz-satir)}
#dily{padding:0 14px 10px 52px;font-size:var(--yz-aciklama);color:#fff}
.ays{padding:8px 0 16px}.ays>.ayk{padding:0 14px}.ays>.ayk+.ayk,.ays>.ayk+p,.ays>p+.ayk{margin-top:12px}.ays .ayk>*{flex:none;margin:0;min-width:0}
.ays .ayk label{padding:13px 0;min-height:60px}.ays .ayk>*+:not([hidden]),.ays .ayk>#a-tr>label+label,.ays .ayk>#a-dn>label+label,.ays #bi-k>*+*{border-top:1px solid #ffffff24}
.ays .ayk>p.kmy{padding:0 0 12px;border-top:0!important}.ays .ayk>.hoc{margin:0;padding:13px 0;min-height:60px;border-radius:0;background:none;box-shadow:none;font-size:var(--yz-satir);font-weight:500}.ays .hoc:active{opacity:.75}
.ays small{display:block;font-size:var(--yz-aciklama)!important;line-height:1.35}.ays .ayk #bi-k,.ays .ayk #ozd{margin:0;padding:0}.ays #ozd{padding-bottom:12px}
.ays>p{font-size:var(--yz-metin);line-height:1.45;margin:0;padding:0 2px}.ays #yed{margin:0;padding:14px 0 2px}.ays #yed summary{display:none}.ays #yed p{font-size:var(--yz-metin)}.ays #yed button{font-size:var(--yz-satir);min-height:54px}
.ays #sur{font-size:var(--yz-satir)!important;margin:0!important;padding:16px 0;color:#fff}.ays #kim{margin:0;font-size:var(--yz-aciklama)}.ays #kim summary{min-height:56px;font-size:var(--yz-satir);text-decoration:none;justify-content:space-between;list-style:none}.ays #kim summary::-webkit-details-marker{display:none}.ays #kim summary::after{content:"";width:9px;height:9px;margin-inline-end:4px;border:solid #ffffffb3;border-width:0 2px 2px 0;transform:rotate(45deg) translate(-3px,-3px)}.ays #kim[open] summary::after{transform:rotate(225deg)}
#ay.y1 .ayl{gap:9px;padding-top:4px}#ay.y1 .ayr{min-height:52px;padding-block:4px}#ay.y1 .ayr small{font-size:var(--yz-ek)}
#ay.y2{padding-top:22px}#ay.y2 #ab{font-size:var(--yz-oku4);margin-bottom:2px}#ay.y2 .ayl{gap:7px}#ay.y2 .ayr{min-height:44px;padding-block:2px}#ay.y2 .ayr b{font-size:var(--yz-metin);line-height:1.15}#ay.y2 .ayr small{font-size:var(--yz-ek);line-height:1.2}#ay.y2 .altd{padding:10px 22px calc(10px + env(safe-area-inset-bottom))}#ay.y2 .altd button{min-height:50px}
#ay.y3{height:100%;max-height:100%;padding:16px 14px 0;border-radius:0}#ay.y3 .ayr b{font-size:var(--yz-metin)}#ay.y3 .tutmac::after{inset-inline:-14px}#ay.y3 #ab{font-size:var(--yz-oku3);margin:0}#ay.y3 .ayl{gap:5px;padding:3px 0 0}#ay.y3 .ayr{min-height:40px;gap:8px;padding:0 10px}#ay.y3 .ayr>svg:not(.ayo){width:21px;height:21px}#ay.y3 .ayk>.ayr+.ayr::before{inset-inline:39px 10px}#ay.y3 .altd{margin-inline:-14px;padding:6px 14px calc(8px + env(safe-area-inset-bottom))}#ay.y3 .altd button{min-height:44px}#ay.y3 .ayr input{margin-inline-start:-10px!important;transform:scale(.86);transform-origin:100% 50%}[dir=rtl] #ay.y3 .ayr input{transform-origin:0 50%}
@media(max-width:345px){.ays label:has(select){display:block!important}.ays label:has(select) select{margin-top:8px}}.buyuk .ays label:has(select){display:block!important}.buyuk .ays label:has(select) select{margin-top:8px}
@media(prefers-reduced-motion:reduce){.ayr{transition:none!important}}`;document.head.append(css);
const IK={by:'<path d="M2.500 19 8 5l5.500 14M4.500 14.500h7M15 19l3.200-8 3.300 8M16 16.500h4.500"/>',ha:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15ZM10 20.500a2.200 2.200 0 0 0 4 0M12 3v2"/>',ye:'<path d="M12 21.500s7-6.400 7-11.500a7 7 0 0 0-14 0c0 5.100 7 11.500 7 11.500Z"/><circle cx="12" cy="10" r="2.500"/>',ki:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.6-4 3.600-6 7.500-6s6.900 2 7.500 6"/>',ka:'<path d="M5 4h14v16.500H5ZM8.500 12.500l2.500 2.500 4.500-5M9 2.500v3M15 2.500v3"/>',se:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>',di:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.500 6 3.500 9s-.5 6-3.500 9c-3-3-3.500-6-3.500-9S9 6 12 3Z"/>',yd:'<path d="M12 3.500v11M7.500 10.500 12 15l4.500-4.500M4.500 16v4.500h15V16"/>',hk:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.300v.2"/>'},
 AD={ha:'Vakit hatırlatması',ye:'Şehir ve ikinci şehir',ki:'Mezhep, cinsiyet, yaş',ka:'Namaz kaydım',se:'Müzik ve efektler',yd:'Kayıtlarımı yedekle',hk:'Uygulama hakkında'},
 // Hangi satır hangi sayfada. Listede olmayan satır (mağaza uygulamasının alarmı gibi) bir öncekiyle gider
 YR={'a-ye':'ye','a-ci':'ki','a-mu':'se','bi-s':'ha','a-yb':'ka','soz1':'hk','yed':'yd','sur':'hk'},
 mk=(t,c,h='')=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e},sv=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IK[k]}</svg>`,L=mk('div','ayl'),SA={},OZ={};L.id='ayl';
let ayS='',ayY=0;const alt=D.querySelector('.altd'),by=$('a-by').closest('label'),di=$('a-di').closest('label'),dy=$('dily');
by.remove();di.remove();let son='';
for(const e of [...D.children]){if(e.matches('.tutmac,#ab,.altd'))continue;const k=YR[e.id]||YR[e.querySelector?.('input,select')?.id]||son;son=k;if(!SA[k]){SA[k]=mk('section','ays');SA[k].hidden=true;SA[k].append(mk('div','ayk'));alt.before(SA[k])}(e.id=='soz1'?SA[k]:SA[k].firstChild).append(e)}
{const m=$('a-yol').closest('label');SA.ki.firstChild.prepend(m)}
// Hatırlatma kapalıyken neyin seçilebileceği yazar
const ip=mk('p');ip.textContent='Açınca sabahın saatini, vakit girmeden ve vakit çıkmadan gelecek haberi seçebilirsin.';SA.ha.append(ip);
// Var olan etiketler ilk ekrana satır olarak gelir
const satir=(l,k,ad)=>{const g=l.querySelector('input,select'),s=mk('span');l.classList.add('ayr');s.innerHTML=`<b>${ad}</b><small></small>`;l.replaceChildren();l.insertAdjacentHTML('afterbegin',sv(k));l.append(s,g);OZ[k]=s.lastChild;return l},
 dug=k=>{const b=mk('button','ayr',sv(k)+`<span><b>${AD[k]}</b><small></small></span><svg class="ayo" viewBox="0 0 10 18" aria-hidden="true"><path d="M1.500 1.500 8.500 9l-7 7.500"/></svg>`);b.type='button';b.dataset.s=k;OZ[k]=b.querySelector('small');b.onclick=()=>{buzz(8);ayGit(k)};return b},
 grup=(...x)=>{const g=mk('div','ayk');g.style.setProperty('--n',x.length);g.append(...x);L.append(g);return g};
satir(by,'by','Büyük yazı').classList.add('ayb');OZ.by.textContent='Bütün ekranlarda';satir(di,'di','Dil · Language');di.insertAdjacentHTML('beforeend','<svg class="ayo" viewBox="0 0 10 18" aria-hidden="true"><path d="M1.500 1.500 8.500 9l-7 7.500"/></svg>');OZ.di.translate=false;
grup(by,dug('ha'),dug('ye'));grup(dug('ki'),dug('ka'));grup(dug('se'),di,dy);grup(dug('yd'),dug('hk'));alt.before(L);
const sec=i=>$(i).selectedOptions[0]?.textContent.trim()||'',c=x=>ceviri(x);
// Satırların ikinci yazısı: şu anki seçim
const ozet=()=>{const acik=S.bi||$('a-al')?.checked,t=S.bi&&S.sh!='yok'&&shAn(S.sh);L.querySelector('[data-s=ha]').hidden=![...SA.ha.firstChild.children].some(e=>!e.hidden&&e.id!='bi-k');
 OZ.ha.textContent=acik?c('Açık')+(t?' · '+c('Sabah')+' '+c(saat(t[0])):''):c('Kapalı');ip.hidden=!!acik||$('bi-s').hidden;
 OZ.ye.textContent=[yerAd(yer_(),1),S.iy?yerAd(yerBul(S.iy)):''].filter(Boolean).join(' + ');
 OZ.ki.textContent=[sec('a-yol'),S.ck||S.cin?sec('a-ci'):'',yasG()||''].filter(Boolean).join(SAGS?'، ':', ');
 OZ.ka.textContent=S.oz?c('Âdet günündeyim'):c($('a-ozr').closest('label').hidden?'Kaza, yeni başlayan':'Âdet günü ve kaza');
 OZ.se.textContent=c(S.mu?S.ses?'Açık':'Yalnız müzik':S.ses?'Yalnız efektler':'Kapalı');OZ.di.textContent=sec('a-di');OZ.yd.textContent=c('Yeni telefona taşı');OZ.hk.textContent=$('sur').textContent+(SAGS?'، ':', ')+c('gizlilik')};
for(const k in OZ)if(k!='by')OZ[k].translate=false;
// Bütün satırlar kaydırmadan görünsün: sığmazsa aralıklar kademe kademe daralır, hiçbir satır gizlenmez
const sig=()=>{if(!D.open||ayS)return;cevHemen();for(let i=0;i<4;i++){D.classList.remove('y1','y2','y3');for(let j=1;j<=i;j++)D.classList.add('y'+j);if(D.scrollHeight<=D.clientHeight+1)break}};
const gecis=y=>{const e=ayS?SA[ayS]:L;if(!still&&e.animate)e.animate([{opacity:0,transform:`translateX(${(SAGS?-1:1)*y*18}px)`},{opacity:1,transform:'none'}],{duration:180,easing:'cubic-bezier(.2,.8,.3,1)'})};
const ciz=()=>{L.hidden=!!ayS;for(const k in SA)SA[k].hidden=k!=ayS;$('ab').textContent=ayS?AD[ayS]:'Ayarlar';$('ayt').textContent=ayS?'Geri':'Kapat';if(!ayS){ozet();sig()}},
 ayGeri=()=>{const k=ayS;ayS='';ciz();D.scrollTop=ayY;gecis(-1);L.querySelector(`[data-s=${k}]`).focus({preventScroll:true})};
window.ayGit=k=>{ayY=D.scrollTop;ayS=k;if(k=='yd')$('yed').open=true;ozet();ciz();D.scrollTop=0;gecis(1);$('ab').focus({preventScroll:true})};
$('ab').tabIndex=-1;const ac=$('ses').onclick;$('ses').onclick=()=>{ayS='';ac();ciz();D.scrollTop=0};
$('ayt').onclick=()=>ayS?ayGeri():D.close();D.addEventListener('cancel',e=>{if(ayS){e.preventDefault();ayGeri()}});
D.addEventListener('change',()=>setTimeout(()=>{if(D.open){ozet();sig()}},60));$('a-bi').addEventListener('change',()=>{for(const t of[1500,6000])setTimeout(()=>D.open&&ozet(),t)});addEventListener('resize',sig);
addEventListener('close',e=>{if(e.target!=D&&D.open){ozet();sig()}},true)}
