// Yalnız resmî hatlar. Dayanak: /mnt/project-files/dogrusu-ne/KAYNAK.md. Kaynağa bakmadan değiştirme.
const KIM=[
{ad:'Dinî bir sorum var',k:'Diyanet İşleri Başkanlığı',n:{h:'Alo 190 Fetva Hattı',a:['Diyanet’in dinî soruları cevaplandırma hattıdır.','Durumunu olduğu gibi anlat.'],f:1}},
{ad:'Ailemle ilgili bir meselem var',k:'Diyanet, Aile ve Dinî Rehberlik Büroları yönergesi',n:{h:'Müftülükteki Aile ve Dinî Rehberlik Bürosu',a:['İl ve bazı ilçe müftülüklerinde bulunur. Telefonla ya da yüz yüze görüşürler.','Aileyle ilgili dinî sorularına yardım ederler, gerekirse uzmana yönlendirirler.'],not:['Evde şiddet varsa önce Alo 183’ü, tehlike varsa hemen 112’yi ara.'],f:1}},
{ad:'Şiddet var',k:'Aile ve Sosyal Hizmetler Bakanlığı, Alo 183; Emniyet Genel Müdürlüğü, KADES',n:{h:'Alo 183',y:'Tehlike şu an varsa hemen 112’yi ara.',a:['Gece gündüz açıktır, yurt içinden ücretsizdir.','Kendin için arayabilirsin. Şiddete şahit olan da haber verebilir.'],not:['<b>Konuşamayacak durumdaysan:</b> 112’ye mesaj at.','Emniyet’in KADES uygulaması kadınların tek dokunuşla polis ya da jandarma çağırması içindir. Önceden kurulup kaydolmak ve konumun açık olması gerekir.'],f:1}},
{ad:'Bağımlılıktan kurtulmak istiyorum',k:'Sağlık Bakanlığı Alo 191 ve Alo 171; Yeşilay Danışmanlık Merkezi (YEDAM)',n:{h:'Yardım alabileceğin hatlar',a:['<b>Alo 191.</b> Uyuşturucu için. Gece gündüz açıktır.','<b>115 YEDAM.</b> Alkol, kumar, internet, sigara ve madde için.','<b>Alo 171.</b> Sigarayı bırakmak için. Gece gündüz açıktır.'],not:['Yakının için de 191’i ya da 115’i arayabilirsin.'],f:1}},
{ad:'Can tehlikesi var',k:'112 Acil Çağrı Merkezi',n:{h:'Hemen 112’yi ara',a:['Sağlık, polis, jandarma ve itfaiye için tek numaradır.','Konuşamayacak durumdaysan 112’ye mesaj at.'],f:1}}
];
// Kime sorayım?: Namaz Hocası'nın son satırı. Yalnız Türkçe ve Türkiye seçiliyken görünür, mezhebe bağlı değildir. Hiçbir şey kaydedilmez, danışma hatları dokununca aranır, 112 düz yazıdır.
const kmVar=()=>DIL=='tr'&&yerCc()=='TR';let kmI=-1;
const kmGit=i=>{kmI=i;kmYaz();buzz(8)},kmGeri=()=>kmI<0?$('kmd').close():kmGit(-1);
const kmTel=s=>s.replace(/(Alo )?\b(190|183|191|171|115)\b/g,(m,a,n)=>`<a class="kmt" href="tel:${n}">${m}</a>`);
const kmYaz=()=>{const O=$('kmi'),d=KIM[kmI],n=d?.n;O.replaceChildren();
 if(!d){O.innerHTML='<h2 tabindex="-1">Kime sorayım?</h2><p class="yan">Sana lazım olanı seç.</p>';KIM.forEach((x,i)=>O.append(snDg(x.ad,()=>kmGit(i))));O.insertAdjacentHTML('beforeend','<p class="kay">Hatlar kurumların kendi bilgilerinden alındı.</p>')}
 else O.innerHTML=`<p class="yan">${d.ad}</p><h2 tabindex="-1">${kmTel(n.h)}</h2>${n.y?`<p class="uy">${n.y}</p>`:''}${snAd(n.a.map(kmTel))}${(n.not||[]).map(x=>`<p class="uy">${kmTel(x)}</p>`).join('')}<p class="kay">Kaynak: ${d.k}.</p>`;
 $('kmk').replaceChildren(snDg('Geri',kmGeri));O.scrollTop=0;O.querySelector('h2').focus({preventScroll:true})};
const kmAc=()=>{if(!kmVar())return;hKapa();geriAc('kmd',()=>hocaAc());$('kmd').showModal();kmGit(-1)};
$('kmd').addEventListener('cancel',e=>{if(kmI>=0){e.preventDefault();kmGeri()}});
