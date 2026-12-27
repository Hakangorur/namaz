// Kâbe ve çevresi: hac ve umre rehberinin içinde kuşbakışı çizim. Rehberde adı geçen yerlerin nerede olduğunu gösterir. Çizim bizimdir, dış resim ve bağlantı yok.
// Her cümlenin dayanağı: kabe-haritasi/KAYNAK.md. Kaynağa bakmadan değiştirme. Fazilet sözü bilerek yazılmadı.
// Kuzey yukarıda: Hacerülesved doğu köşesinde (sağda), kapı kuzeydoğu duvarında, Hicr kuzeybatıda, Rükn-i Yemânî güneyde, Safâ ile Merve doğuda.
let kbY=0;
// Kıble sayfasından açılınca (kbKib) kıble altta açık kalır, pusula sürer; Geri rehbere değil kıbleye döner. O sırada kıble titremez, konuşmaz, sözünü değiştirmez
let kbKib=0;
$('kkc').onclick=()=>{if(typeof anlatSus=='function')anlatSus();if(gCal)gSus();kbKib=1;kbY=0;$('hjd').showModal();hjGit('hac','kb')};
$('hjd').addEventListener('close',()=>{kbKib=0});
// [ad, | ile ayrılmış cümleler, kaynak]. Her cümle ayrı yazılır ki çeviri bulsun. c: Caferî. Onlarda dua yeri kapının arkasındaki Müstecâr’dır, Hicr’in Kâbe’den sayılması yazılmaz
const KBH=c=>{const T='TDV İslâm Ansiklopedisi',M='Sistânî, Menâsikü’l-hac',K='Kâfî, hac kitabı';return[
 ['Hacerülesved','Kâbe’nin köşesindeki siyah taş.|Tavafın her turu onun hizasında başlar ve biter.',c?[M,T]:['Müslim 1218',T]],
 ['Kâbe’nin kapısı','Hacerülesved’e yakındır, yerden yüksektedir.',c?[T]:['Buhârî 1584',T]],
 c?['Müstecâr','Rükn-i Yemânî’nin yanında, kapının arkasına düşen duvar.|Tavafın sonunda burada dua edilir.',[K,M]]:['Mültezem','Hacerülesved ile kapı arasındaki duvar.|Burada dua etmek müstehaptır.',['İbn Mâce 2962',T]],
 ['Hicr',`Yarım daire duvarın içi.|${c?'':'Bir bölümü Kâbe’den sayılır.|'}Tavaf duvarın dışından yapılır.`,c?[M,T]:['Tirmizî 876',T]],
 ['Rükn-i Yemânî',`Tavafta Hacerülesved’den önceki köşe.|${c?'Buraya el sürmek müstehaptır.':'Peygamber Efendimiz (s.a.v.) buraya elini sürerdi.'}`,c?[K,M]:['Buhârî 1609',T]],
 ['Makām-ı İbrâhim',`Hz. İbrâhim’in ${c?'':'Kâbe’yi yaparken '}üzerinde durduğu taş.|Tavaf namazı bunun arkasında kılınır.`,c?[K,T]:['Buhârî 3364','Müslim 1218']],
 ['Safâ ve Merve','Sa’yin yapıldığı iki tepe.|Hz. Hâcer oğluna su ararken aralarında yedi kez gidip geldi.',c?[K]:['Buhârî 3364',T]]]},
KBN=c=>[[[214,182]],[[180,104]],c?[[94,228]]:[[210,133]],[[83,113]],[[154,234]],[[236,72]],[[312,30],[312,240]]],
kbSvg=c=>{const y=(i,d,x='')=>`<path class="kby" data-y="${i}" d="${d}" ${x}/>`;return`<svg id="kbh" viewBox="0 0 340 276" role="img" aria-label="Kâbe ve çevresi"><path class="kbt" d="M218.300 131.400A94 94 0 1 0 221.500 166.200"/><path class="kbo" d="M26 148 34 161 43 149"/>
<path class="kbb" d="M192 158H268"/><path class="kbk" d="M128 96 190 158 128 220 66 158Z"/><path class="kbs" d="M128 107 179 158 128 209 77 158Z"/>
${y(4,'M67 146A35 35 0 0 1 116 97')}${y(2,'M172 140 158 126')}${c?y(3,'M125 217 106 198'):y(3,'M187 155 175 143')}<circle class="kby kbd" data-y="1" cx="190" cy="158" r="6"/><circle class="kby kbd" data-y="5" cx="128" cy="220" r="5"/>
<circle class="kby kbd" data-y="6" cx="207" cy="79" r="7"/><path class="kbb" d="M288 58V218"/>${y(7,'M272 52Q288 24 304 52Z M272 240Q288 212 304 240Z','fill-rule="evenodd"')}
${KBN(c).map((L,i)=>L.map(([x,z])=>`<g class="kbn" data-y="${i+1}"><circle class="kbv" cx="${x}" cy="${z}" r="22"/><circle cx="${x}" cy="${z}" r="13"/><text x="${x}" y="${z+5.5}">${i+1}</text></g>`).join('')).join('')}</svg>`};
// O sayfa, K alttaki düğmeler, c Caferî mi
const kbHar=(O,K,c)=>{const L=KBH(c);O.insertAdjacentHTML('beforeend',`<p class="yan">Hac ve umre</p><h2 tabindex="-1">Kâbe ve çevresi</h2>${kbSvg(c)}<div id="kbm" aria-live="polite"></div><p class="kay"><span>Kuşbakışı çizimdir, ölçekli değildir. Ok, tavafın yönünü gösterir.</span><br><span>Metni henüz bir din görevlisi okumadı.</span></p>`);
 const S_=()=>{const x=L[kbY];$('kbm').innerHTML=`<h3><i>${kbY+1}</i><span>${x[0]}</span></h3><p>${x[1].split('|').map(k=>`<span>${k}</span>`).join(' ')}</p><small>${x[2].map(k=>`<span>${k}</span>`).join(' · ')}</small>`;O.querySelectorAll('#kbh [data-y]').forEach(e=>e.classList.toggle('on',e.dataset.y==kbY+1))},g=i=>{kbY=i;buzz(8);S_()};
 $('kbh').onclick=e=>{const n=e.target.closest('.kbn');if(n)g(n.dataset.y-1)};const s=snDg('Sıradaki yer',()=>g((kbY+1)%L.length));s.className='ana';K.replaceChildren(snDg('Geri',hjGeri),s);S_()};
{const s=document.createElement('style');s.textContent=`#kbh{display:block;width:100%;max-width:400px;max-height:46vh;margin:4px auto 6px;direction:ltr;touch-action:manipulation}#kbh path,#kbh circle{fill:none;stroke-linecap:round;stroke-linejoin:round}#kbh .kbt{stroke:#ffffff73;stroke-width:1.8;stroke-dasharray:1 7}#kbh .kbo{stroke:#ffffffb3;stroke-width:2.2}#kbh .kbb{stroke:#ffffff59;stroke-width:1.6;stroke-dasharray:5 6}#kbh .kbk{fill:#0c0a0a;stroke:#ffe3ab;stroke-width:2}#kbh .kbs{stroke:#ffb95e80;stroke-width:1.4}
#kbh .kby{stroke:#ffe3abb3;stroke-width:4}#kbh .kbd{fill:#ffe3ab;stroke:none}#kbh .on.kby{stroke:#ffb95e;stroke-width:8}#kbh .on.kbd{fill:#ffb95e;stroke:#ffb95e59}#kbh .kbn{cursor:pointer}#kbh .kbn circle{fill:#241a2e;stroke:#ffe3ab;stroke-width:1.4}#kbh .kbn .kbv{fill:#0000;stroke:none}#kbh text{fill:#ffe3ab;font:600 15px var(--body);text-anchor:middle}#kbh .on.kbn circle:not(.kbv){fill:#ffe9c9}#kbh .on text{fill:#2b1408}
#kbm{min-height:138px}#hji #kbm h3{display:flex;align-items:center;gap:10px;margin:0 0 6px}#kbm i{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#ffe9c9;color:#2b1408;font:600 16px/1 var(--body)}#hji #kbm p{margin:0 0 6px}#kbm small{font-size:15px;color:var(--soft)}@media(max-height:620px){#hji:has(#kbh)>.yan{display:none}#kbh{max-height:36vh;margin:0 auto}}`;document.head.append(s)}
