// Yol: abdest, gusül, namaz tarifi ve rekâtlar seçilen usule göre gösterilir. 0 Hanefî (hoca.js), 1 Şâfiî, 2 Caferî. Seçim yalnız bu telefonda durur, bildirim sunucusuna gitmez.
// KAYNAKLAR: dini-denetim/defter.json ve uc-yol/kaynak-notlari.md.
Object.assign(OK,{
 vec:['Başlangıç duası',"وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ، لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ",'Veccehtü vechiye lillezî fetaras semâvâti vel arda hanîfen ve mâ ene minel müşrikîn. İnne salâtî ve nüsükî ve mahyâye ve memâtî lillâhi rabbil âlemîn. Lâ şerîke lehû ve bi zâlike ümirtü ve ene minel müslimîn','Yüzümü, gökleri ve yeri yaratana, hakka yönelerek çevirdim. Ben ortak koşanlardan değilim. Namazım, ibadetim, hayatım ve ölümüm âlemlerin Rabbi Allah içindir. O’nun ortağı yoktur. Bana böyle emredildi ve ben Müslümanlardanım.'],
 tahS:['Tahiyyat',"التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ",'Ettehiyyâtül mübârekâtüs salevâtüt tayyibâtü lillâh. Esselâmü aleyke eyyühen nebiyyü ve rahmetullâhi ve berekâtüh. Esselâmü aleynâ ve alâ ibâdillâhis sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden rasûlullâh','Mübarek selamlar, dualar ve güzel sözler Allah içindir. Ey Peygamber, selam, Allah’ın rahmeti ve bereketi sana olsun. Selam bize ve Allah’ın salih kullarına olsun. Allah’tan başka ilah olmadığına ve Muhammed’in Allah’ın elçisi olduğuna şahitlik ederim.'],
 kunS:['Kunut duası',"اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ",'Allâhümmehdinî fîmen hedeyt, ve âfinî fîmen âfeyt, ve tevellenî fîmen tevelleyt, ve bârik lî fîmâ a’tayt, ve kınî şerra mâ kadayt. İnneke takdî ve lâ yukdâ aleyk, ve innehû lâ yezillü men vâleyt, ve lâ yeızzü men âdeyt. Tebârekte rabbenâ ve teâleyt','Allah’ım, hidayet verdiklerin arasında bana da hidayet ver. Âfiyet verdiklerinle beraber bana da âfiyet ver. Dost edindiklerin arasında beni de dost edin. Verdiklerini bana bereketli kıl. Hükmettiğin şeyin şerrinden beni koru. Sen hükmedersin, sana hükmedilmez. Senin dost edindiğin zelil olmaz, düşman olduğun aziz olmaz. Rabbimiz, sen mübareksin ve yücesin.'],
 rukC:['Bir kez',"سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ",'Sübhâne rabbiyel azîmi ve bi hamdih','Yüce Rabbimi hamd ile tesbih ederim.'],
 secC:['Bir kez',"سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ",'Sübhâne rabbiyel a’lâ ve bi hamdih','En yüce Rabbimi hamd ile tesbih ederim.'],
 kunC:['Kunutta',"سُبْحَانَ اللَّهِ",'Sübhânallah','Allah her eksiklikten uzaktır.'],
 tahC:['Teşehhüd',"أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ",'Eşhedü en lâ ilâhe illallâhü vahdehû lâ şerîke leh, ve eşhedü enne Muhammeden abdühû ve rasûlüh. Allâhümme salli alâ Muhammedin ve âli Muhammed','Allah’tan başka ilah olmadığına, tek olduğuna ve ortağı bulunmadığına şahitlik ederim. Muhammed’in O’nun kulu ve elçisi olduğuna şahitlik ederim. Allah’ım, Muhammed’e ve Muhammed’in ailesine rahmet et.'],
 tesC:['Üç kez',"سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",'Sübhânallâhi vel hamdü lillâhi ve lâ ilâhe illallâhü vallâhü ekber','Allah her eksiklikten uzaktır, hamd Allah’adır, Allah’tan başka ilah yoktur, Allah en büyüktür.'],
 selC:['Selam',"السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",'Esselâmü aleyküm ve rahmetullâhi ve berekâtüh','Selam, Allah’ın rahmeti ve bereketi üzerinize olsun.']});
// m: cümleler (sesi yok), mK: kadın için farklıysa. r:'bos' kişisiz oda, r:'su' kişisiz çeşme: hareketin doğru resmi çizilene kadar
Object.assign(OK,{rukS:['Üç kez',...OK.rukC.slice(1)],secS:['Üç kez',...OK.secC.slice(1)]});
const YT={1:{
 a:[{h:'Niyet ve ellerin',r:'ab0',m:['Ellerini bileklerine kadar üç kez yıka.','Yüzünü yıkarken abdeste kalbinden niyet et. Niyet Şâfiîlerde farzdır.']},
  {h:'Ağzın ve burnun',r:'ab1',m:['Ağzını üç kez çalkala, burnuna üç kez su çek.']},
  {h:'Yüzün',r:'ab2',m:['Saç bitiminden çenenin altına, bir kulağından öbürüne kadar yıka.'],f:'Niyetle birlikte yüzü yıkamak farzdır.'},
  {h:'Kolların',r:'ab3',m:['Sağ kolunu, ardından sol kolunu dirseklerinle birlikte yıka.'],f:'Abdestin farzlarındandır.'},
  {h:'Başın',r:'ab4',m:['Elini ıslat ve başını sıvazla.'],f:'Farz olan, ıslak elin başın bir kısmına değmesidir. Başın tamamı sünnettir.'},
  {h:'Ayakların',r:'ab5',m:['Sağ ayağını, ardından sol ayağını bilek kemikleriyle birlikte yıka.','Abdestin tamam. Şimdi namaza hazırsın.'],f:'Abdestin farzlarındandır. Bu sırayı gözetmek de farzdır.'}],
 g:[{h:'Niyet ve temizlik',r:'su',m:['Ellerini ve bedenindeki kiri yıka.','Bedenini yıkamaya başlarken guslün farzına niyet et.'],f:'Niyet guslün farzıdır.'},
  {h:'Ağzın, burnun ve abdest',r:'su',m:['Ağzına ve burnuna su al, namaz abdesti gibi abdest al.'],nt:'Ağza ve buruna su almak Şâfiîlerde farz değil, sünnettir.'},
  {h:'Bütün bedenin',r:'su',m:['Önce başını, sonra sağ, sonra sol yanını yıka.','Bütün bedenine su değsin, kuru yer kalmasın.'],f:'Guslün farzıdır. Bedende pislik varsa önce onu temizle.'}],
 n:[{h:'Niyet',r:'ayakta',m:['Kıbleye dön.','Hangi namazın farzını kılacaksan kalbinden geçir.']},
  {h:'Başlama tekbiri',r:'tekbir',m:['Ellerini omuzlarının hizasına kaldır, başparmakların kulak yumuşağının hizasında olsun, tekbir getir.'],mK:['Ellerini omuzlarının hizasına kaldır, tekbir getir.'],o:['tek']},
  {h:'Ayakta duruş',t:'kıyam',r:'kiyamS',m:['Sağ elini sol bileğinin üstüne koy. Ellerin göğsünün altında, göbeğinin üstünde, biraz sola doğru dursun.','Şimdi bu duayı oku.'],o:['vec']},
  {h:'Fâtiha ve bir sure',r:'kiyamS',m:['Eûzü çek, besmeleyle Fâtiha’yı oku, bitince âmin de.','Ardından bildiğin kısa bir sureyi ekle.'],nt:'Sabah, akşam ve yatsıda besmele ile âmin açıktan söylenir.',fa:1},
  {h:'Rükû',r:'ruku',m:['Ellerini omuz hizasına kaldırarak tekbir getir ve eğil, dizlerini tut.','Sırtın düz olsun. Bu sözü üç kez söyle.'],mK:['Ellerini omuz hizasına kaldırarak tekbir getir ve öne eğil.','Dümdüz eğilmen gerekmez, kollarını bedenine yakın tut. Bu sözü üç kez söyle.'],o:['rukS']},
  {h:'Doğrulma',t:'itidal',r:'dogrul',m:['Ellerini yine omuz hizasına kaldırarak doğrul.','Kısa bir an dimdik dur.'],o:['sem','reb']},
  {h:'Secde',r:'secde',m:['Tekbir getirerek secdeye var.','Bu sözü üç kez söyle.'],mK:['Tekbir getirerek secdeye var, dirseklerin yanlarına yapışsın.','Bu sözü üç kez söyle.'],o:['secS']},
  {h:'İkinci secde',r:['otur','secde'],m:['Doğrul, kısa bir an otur.','Sonra yeniden secdeye var ve aynı sözü söyle. Kalkmadan önce kısaca otur. Bir rekâtı tamamladın.'],o:['secS']},
  {h:'İkinci rekât',r:'kiyamS',m:['Ayağa kalk. Besmele, Fâtiha ve kısa bir sure ile başla.','Sonra rükûya var.']},
  {h:'Kunut',r:'kunut',m:['Yalnız sabahın farzında, ikinci rekâtın rükûsundan doğrulunca okunur.','Avuçlarını göğe aç ve bu duayı oku. Ellerini yüzüne sürme, secdeye var.'],o:['kunS']},
  {h:'Oturuş',r:'bos',m:['İkinci rekâtın secdelerinden sonra otur, ellerin dizlerinin üstünde olsun.','Son oturuşta sol ayağını sağ yanından çıkarıp yere oturursun. “İllallâh” derken sağ işaret parmağını kaldır.'],o:['tahS']},
  {h:'Salavatlar',r:'bos',m:['Yerinden kalkma. Peygamberimiz ve ailesi için rahmet ve bereket dile.'],o:['sal','bar']},
  {h:'Selam',r:['selamS','selamL'],m:['Başını sağa çevir ve selam ver, ardından sola.','Namazın tamam. Allah kabul etsin.'],o:['sel'],sl:1},
  {h:'Kaç rekât?',r:'ayakta',m:['Sabahın farzı iki, öğle, ikindi ve yatsının farzı dört, akşamınki üç rekâttır.','İlk oturuşta Tahiyyat’tan sonra Allâhümme salli de okunur, sonra eller kaldırılarak kalkılır.'],nt:'Vitir Şâfiîlerde sünnettir. En azı bir, en çoğu on bir rekâttır. Üç kılarken ikinci rekâtta selam verip bir rekât daha kılmak daha faziletlidir.'}]},
2:{
 a:[{h:'Niyet',r:'su',m:['Allah’a itaat için abdest almaya niyet et.','Suyun ve abdest uzuvların temiz olsun.']},
  {h:'Yüzün',r:'su',m:['Yüzünü saç bitiminden çenenin ucuna kadar, yukarıdan aşağıya bir kez yıka.']},
  {h:'Kolların',r:'su',m:['Sağ kolunu dirseğinden parmak uçlarına kadar bir kez yıka, ardından sol kolunu.']},
  {h:'Başın',r:'su',m:['Elinde kalan ıslaklıkla başının ön kısmını, tepeden alnına doğru meshet.','Yeniden su alma.']},
  {h:'Ayakların',r:'su',m:['Elinde kalan ıslaklıkla sağ ayağının üstünü parmak uçlarından bilek eklemine kadar meshet, ardından sol ayağını.','Abdestin tamam. Şimdi namaza hazırsın.'],nt:'Bu sıraya uyulur ve ara verilmeden yapılır.'}],
 g:[{h:'Niyet',r:'su',m:['Bedeninde kir ve engel kaldıysa gider.','Allah’a itaat için gusletmeye niyet et.']},
  {h:'Başın ve boynun',r:'su',m:['Önce başını ve boynunu yıka.']},
  {h:'Bedenin',r:'su',m:['Sonra bedeninin kalanını yıka, kuru yer kalmasın.'],nt:'Bütün bedeni birden suya daldırmakla da gusül olur.'}],
 n:[{h:'Niyet',r:'ayakta',m:['Kıbleye dön. Alnını koyacağın yerde toprak, taş ya da yerden biten, yenmeyen ve giyilmeyen bir şey olsun.','Hangi namazı kılacaksan kalbinden geçir.']},
  {h:'Başlama tekbiri',r:'tekbir',m:['Ellerini kaldır ve tekbir getir. Artık namazdasın.'],o:['tek']},
  {h:'Ayakta duruş',t:'kıyam',r:'ayakta',m:['Ellerini bağlama. Kolların salık, ellerin uyluklarının üstünde, parmakların bitişik dursun.','Secde edeceğin yere bak.']},
  {h:'Fâtiha ve tam bir sure',r:'ayakta',m:['Fâtiha’yı oku, sonunda âmin deme.','Ardından bir sureyi baştan sona oku.'],nt:'Erkek sabah, akşam ve yatsıda sesli, herkes öğle ve ikindide sessiz okur.',fa:1},
  {h:'Rükû',r:'ruku',m:['Eğil, ellerini dizlerine koy.','Bu sözü bir kez söyle ya da üç kez Sübhânallah de.'],mK:['Eğil, ellerini dizlerinin biraz üstüne koy.','Bu sözü bir kez söyle ya da üç kez Sübhânallah de.'],o:['rukC']},
  {h:'Doğrulma',r:'dogrul',m:['Doğrul, bedenin sakinleşince bu sözü söyle.'],o:['sem']},
  {h:'Secde',r:'bos',m:['Secdeye var, alnını toprağa ya da secdesi sahih olan şeye koy, avuçlarını yere yay.','Bu sözü bir kez söyle ya da üç kez Sübhânallah de.'],o:['secC']},
  {h:'İkinci secde',r:'bos',m:['Doğrul, kısa bir an otur, sonra yeniden secdeye var.','Kalkmadan önce biraz otur. Bir rekâtı tamamladın.'],o:['secC']},
  {h:'İkinci rekât',r:'ayakta',m:['Ayağa kalk, Fâtiha’yı ve bir sureyi oku.']},
  {h:'Kunut',r:'kunut',m:['İkinci rekâtta, rükûya varmadan önce ellerini yüzünün hizasına kaldır, avuçlarını göğe aç.','Bir kez Sübhânallah demek bile yeter. Sonra rükûya ve secdelere var.'],o:['kunC']},
  {h:'Teşehhüd',r:'bos',m:['İkinci secdeden sonra otur, ellerin uyluklarının üstünde olsun.','Bedenin sakinleşince bu duayı oku.'],o:['tahC']},
  {h:'Selam',r:'bos',m:['Oturduğun yerden selam ver.','Namazın tamam. Allah kabul etsin.'],o:['selC'],sl:1},
  {h:'Üçüncü ve dördüncü rekât',r:'ayakta',m:['Öğle, ikindi ve yatsı dört, akşam üç rekâttır. İkinci rekâtta teşehhüdden sonra selam vermeden kalk.','Sonraki rekâtlarda Fâtiha ya da bu tesbihi sessizce oku.'],o:['tesC']},
  {h:'Vakitler',r:'ayakta',m:['Öğle ile ikindi, akşam ile yatsı arka arkaya kılınabilir. Önce öğle, önce akşam kılınır.'],nt:'Akşam, doğudaki kızıllık başının üstünden geçince girer. Öğle ile ikindi güneş batınca, akşam ile yatsı gece yarısında biter.'}]}};
const seriY=()=>YT[yolu()]?.[hb],sozY=x=>x.m?kad_()&&x.mK||x.m:ANL[sKey(x)].m;
const yolSec=v=>{S.yol=+v;vitY();vakit='';saatBak();S.m=hal(S.t);yolNot();sakla();ui();guYaz()},yolNot=()=>{$('a-yon').textContent=['Rekâtlar, tarifler ve kaza hükümleri buna göre','Dayanağı Şâfiî fıkhı kitapları. Metinleri henüz bir din görevlisi okumadı','Dayanağı Âyetullah Sistânî’nin Tam İlmihal’i. Vakitler Tahran Üniversitesi’nin ölçüsüyle. Metinleri henüz bir din görevlisi okumadı'][yolu()]};vitY();$('a-yol').closest('label').hidden=typeof DIL!='undefined'&&DIL=='en';yolNot();
{const e=$('a-yol');e.innerHTML=YOLAD.map((x,i)=>`<option value="${i}">${x}</option>`).join('');e.value=yolu();e.onchange=()=>yolSec(e.value)}
