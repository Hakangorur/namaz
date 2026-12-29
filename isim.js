// Çocuğuma isim: kız ve erkek isimleri, anlamı, taşıyanı ve geçtiği âyet. Namaz Hocası listesinden açılır, 15 dilde vardır.
// Dayanak: /mnt/project-files/cocuk-isimleri/KAYNAK.md. İsim, anlam ve notlar yap.py ile üretilir, elle değiştirme.
// ISL satırı: ad|Arapça|k kız, e erkek, b ikisi|etiketler (p peygamber, s sahâbe, q Kur'an'da geçer, a kulluk, h Ehl-i beyt, T yalnız Türkçe, S Caferî'de görünmez)|anlam no|not no|âyet
const ISL=`Muhammed|مُحَمَّد|e|pq|0|0|3:144
Ahmed|أَحْمَد|e|pq|1|0|61:6
Mustafa|مُصْطَفَى|e|p|2|0|
Mahmud|مَحْمُود|e|q|3||17:79
Âdem|آدَم|e|pq||1|2:31
İdris|إِدْرِيس|e|pq||1|19:56
Nuh|نُوح|e|pq||1|71:1
Hud|هُود|e|pq||1|7:65
Salih|صَالِح|e|pq|4|1|7:73
İbrahim|إِبْرَاهِيم|e|pq||1|2:124
İsmail|إِسْمَاعِيل|e|pq||1|19:54
İshak|إِسْحَاق|e|pq||1|6:84
Yakup|يَعْقُوب|e|pq||1|2:132
Yusuf|يُوسُف|e|pq||1|12:4
Eyüp|أَيُّوب|e|pq||1|38:41
Şuayb|شُعَيْب|e|pq||1|7:85
Musa|مُوسَى|e|pq||1|2:51
Harun|هَارُون|e|pq||1|7:142
Davut|دَاوُد|e|pq||1|2:251
Süleyman|سُلَيْمَان|e|pq||1|2:102
İlyas|إِلْيَاس|e|pq||1|37:123
Yunus|يُونُس|e|pq||1|10:98
Zekeriya|زَكَرِيَّا|e|pq||1|3:37
Yahya|يَحْيَى|e|pq||1|3:39
İsa|عِيسَى|e|pq||1|2:87
Lokman|لُقْمَان|e|q||2|31:12
İmran|عِمْرَان|e|q||3|3:33
Ebubekir|أَبُو بَكْر|e|sS||4|
Ömer|عُمَر|e|sS||4|
Osman|عُثْمَان|e|sS||4|
Ali|عَلِيّ|e|sh|5|5|
Hasan|حَسَن|e|sh|6|6|
Hüseyin|حُسَيْن|e|sh|6|6|
Hamza|حَمْزَة|e|s||7|
Abbas|عَبَّاس|e|s||7|
Cafer|جَعْفَر|e|sh|7|8|
Bilal|بِلَال|e|s|8|9|
Talha|طَلْحَة|e|sS|9|10|
Zübeyr|زُبَيْر|e|sS||10|
Enes|أَنَس|e|s|10|10|
Muaz|مُعَاذ|e|s|11|10|
Ammar|عَمَّار|e|s||10|
Selman|سَلْمَان|e|s||10|
Huzeyfe|حُذَيْفَة|e|s||10|
Üsame|أُسَامَة|e|s|12|10|
Zeyd|زَيْد|e|sq|13|10|33:37
Musab|مُصْعَب|e|s||10|
Said|سَعِيد|e|sq|14|10|11:105
Cabir|جَابِر|e|s|15|10|
Halid|خَالِد|e|sS|16|10|
Ubeyde|عُبَيْدَة|e|s|17|10|
Erkam|أَرْقَم|e|s||10|
Yasir|يَاسِر|e|s|18|10|
Süheyl|سُهَيْل|e|s|19|10|
Suheyb|صُهَيْب|e|s||10|
Kasım|قَاسِم|e|s|20|11|
Haris|حَارِث|e|sS|21|10|
Abdullah|عَبْد الله|e|asq|22|12|19:30
Abdurrahman|عَبْد الرَّحْمَن|e|as|23|12|
Abdurrahim|عَبْد الرَّحِيم|e|a|24||
Abdülkadir|عَبْد الْقَادِر|e|a|25||
Abdülaziz|عَبْد الْعَزِيز|e|a|26||
Abdülkerim|عَبْد الْكَرِيم|e|a|27||
Abdüllatif|عَبْد اللَّطِيف|e|a|28||
Abdülhamid|عَبْد الْحَمِيد|e|a|29||
Abdülmelik|عَبْد الْمَلِك|e|a|30||
Abdülvehhab|عَبْد الْوَهَّاب|e|a|31||
Abdüssamed|عَبْد الصَّمَد|e|a|32||
Ubeydullah|عُبَيْد الله|e|as|33|10|
Zeynelabidin|زَيْن الْعَابِدِين|e|h|34|13|
Sadık|صَادِق|e|qh|35||19:54
Kâzım|كَاظِم|e|h|36||
Rıza|رِضَا|e|h|37||
Mehdi|مَهْدِيّ|e|h|38||
Cevat|جَوَاد|e|h|39||
Emin|أَمِين|e|q|40||7:68
Enver|أَنْوَر|e||41||
Kerim|كَرِيم|e|q|42||44:17
Halim|حَلِيم|e|q|43||11:75
Ekrem|أَكْرَم|e||44||
Kemal|كَمَال|e||45||
Cemal|جَمَال|e|q|46||16:6
Celal|جَلَال|e|q|47||55:27
Faruk|فَارُوق|e||48||
Furkan|فُرْقَان|e|q|48||2:53
İhsan|إِحْسَان|e|q|49||55:60
İrfan|عِرْفَان|e||50||
Fatih|فَاتِح|e||51||
Tarık|طَارِق|e|q|52||86:1
Tahir|طَاهِر|e||53||
Tayyip|طَيِّب|e|q|54||7:58
Muhsin|مُحْسِن|e|q|55||2:112
Muhlis|مُخْلِص|e|q|56||39:2
Münir|مُنِير|e|q|57||33:46
Mansur|مَنْصُور|e|q|58||17:33
Muzaffer|مُظَفَّر|e||59||
Mesut|مَسْعُود|e||14||
Eymen|أَيْمَن|e|q|60||19:52
Esat|أَسْعَد|e||61||
Selim|سَلِيم|e|q|62||26:89
Salim|سَالِم|e||63||
Şakir|شَاكِر|e|q|64||16:121
Sabir|صَابِر|e|q|65||18:69
Zahid|زَاهِد|e||66||
Abid|عَابِد|e||67||
Asım|عَاصِم|e||68||
Arif|عَارِف|e||69||
Akif|عَاكِف|e|q|70||22:25
Adil|عَادِل|e||71||
Habib|حَبِيب|e||72||
Halil|خَلِيل|e|q|73||4:125
Hamid|حَامِد|e||74||
Raşid|رَاشِد|e||75||
Şerif|شَرِيف|e||76||
Tevfik|تَوْفِيق|e|q|77||11:88
Zeki|زَكِيّ|e|q|78||19:19
Ziya|ضِيَاء|e|q|79||10:5
Burhan|بُرْهَان|e|q|80||4:174
Nureddin|نُور الدِّين|e||81||
Selahaddin|صَلَاح الدِّين|e||82||
Hüsameddin|حُسَام الدِّين|e||83||
Hayreddin|خَيْر الدِّين|e||84||
Seyfullah|سَيْف الله|e|S|85|14|
Ramazan|رَمَضَان|e|q|86||2:185
Recep|رَجَب|e||87||
Hatice|خَدِيجَة|k|hs||15|
Ayşe|عَائِشَة|k|sS|88|16|
Hafsa|حَفْصَة|k|sS||16|
Zeynep|زَيْنَب|k|sh|89|17|
Rukiye|رُقَيَّة|k|sh||17|
Ümmügülsüm|أُمّ كُلْثُوم|k|sh||17|
Fatma|فَاطِمَة|k|sh|90|17|
Safiye|صَفِيَّة|k|s|91|16|
Cüveyriye|جُوَيْرِيَة|k|s|92|16|
Meymune|مَيْمُونَة|k|s|60|16|
Sevde|سَوْدَة|k|s||16|
Reyhane|رَيْحَانَة|k|s|93|10|
Mariye|مَارِيَة|k|s||18|
Âmine|آمِنَة|k|q|94|19|16:112
Halime|حَلِيمَة|k|s|43|20|
Sümeyye|سُمَيَّة|k|s||21|
Esma|أَسْمَاء|k|sq|95|10|2:31
Nesibe|نَسِيبَة|k||96|10|
Havle|خَوْلَة|k|s||10|
Rümeysa|رُمَيْصَاء|k|s||10|
Lübabe|لُبَابَة|k|s|97|10|
Şeyma|شَيْمَاء|k|s|98|22|
Meryem|مَرْيَم|k|q||23|3:36
Asiye|آسِيَة|k|||24|
Hacer|هَاجَر|k|||25|
Sare|سَارَة|k|||26|
Havva|حَوَّاء|k|||27|
Zehra|زَهْرَاء|k|h|99|28|
Betül|بَتُول|k|h|100|28|
Kübra|كُبْرَى|k|q|101||20:23
Masume|مَعْصُومَة|k|h|102||
Nefise|نَفِيسَة|k|h|103||
Büşra|بُشْرَى|k|q|104||2:97
Emine|أَمِينَة|k||40||
Cemile|جَمِيلَة|k||105|29|
Kerime|كَرِيمَة|k||42||
Saliha|صَالِحَة|k||4||
Saide|سَعِيدَة|k||14||
Şerife|شَرِيفَة|k||76||
Azize|عَزِيزَة|k||106||
Abide|عَابِدَة|k||67||
Zahide|زَاهِدَة|k||66||
Hafize|حَفِيظَة|k|T|68||
Habibe|حَبِيبَة|k|s|72|10|
Latife|لَطِيفَة|k||107||
Leyla|لَيْلَى|k||108||
Münire|مُنِيرَة|k||57||
Mümine|مُؤْمِنَة|k|q|109||2:221
Naciye|نَاجِيَة|k||110||
Nimet|نِعْمَة|k|q|111||5:7
Nur|نُور|b|q|112||5:15
Nisa|نِسَاء|k|q|113||4:1
Hayrunnisa|خَيْر النِّسَاء|k||114||
Beyza|بَيْضَاء|k|q|115||7:108
Ebrar|أَبْرَار|k|qT|137||3:193
Elif|أَلِف|k|T|138||
Esra|إِسْرَاء|k||116|30|
Feyza||k|T|139||
Firdevs|فِرْدَوْس|k|qT|140||18:107
Kevser|كَوْثَر|k|q|117||108:1
Kamile|كَامِلَة|k|q|118||2:196
Lina|لِينَة|k|q|119||59:5
Merve|مَرْوَة|k|q|120||2:158
Müberra|مُبَرَّأَة|k|T|141||
Rabia|رَابِعَة|k||121||
Rahime|رَحِيمَة|k||122||
Reyyan|رَيَّان|k|T|142||
Ravza|رَوْضَة|k|q|123||30:15
Selma|سَلْمَى|k|s||10|
Selva|سَلْوَى|k|q|124||2:57
Sena|ثَنَاء|k||125||
Sidre|سِدْرَة|k|q|9|31|53:14
Şüheda|شُهَدَاء|k|qT|143||3:140
Şükran|شُكْرَان|k|T|144||
Tuba|طُوبَى|k|q|126||13:29
Tesnim|تَسْنِيم|k|q|127||83:27
Tahire|طَاهِرَة|k||53||
Yüsra|يُسْرَى|k|q|128||87:8
Zekiye|زَكِيَّة|k|q|78||18:74
Hilal|هِلَال|k|T|145||
Hümeyra|حُمَيْرَاء|k||129||
İman|إِيمَان|k|q|130||3:173
İffet|عِفَّة|k||131||
Cennet|جَنَّة|k|q|132||3:133
Hidayet|هِدَايَة|b||133||
Hikmet|حِكْمَة|b|q|134||2:269
Melek|مَلَك|k|qT|146||12:31
Samiha|سَمِيحَة|k||135||
Şule|شُعْلَة|k|T|147||
Vahide|وَحِيدَة|k||136||`.split('\n').map(x=>x.split('|')),
ISA=["Çok övülen","Övülmeye en lâyık olan","Seçilmiş","Övülen","İyi, dürüst","Yüce","Güzel, iyi","Akarsu","Su, ıslaklık","Bir ağaç adı","Cana yakınlık, dostluk","Korunan, sığınan","Aslan","Artma, çoğalma","Mutlu, bahtiyar","Onaran, düzelten","Kalıcı, sürekli","Küçük kul","Yumuşak huylu","Parlak bir yıldızın adı","Paylaştıran","Çalışıp kazanan, eken","Allah’ın kulu","Rahmân’ın, esirgeyen Allah’ın kulu","Rahîm’in, merhamet eden Allah’ın kulu","Kādir’in, her şeye gücü yeten Allah’ın kulu","Azîz’in, üstün olan Allah’ın kulu","Kerîm’in, cömert olan Allah’ın kulu","Latîf’in, lütfeden Allah’ın kulu","Hamîd’in, övülmeye lâyık olan Allah’ın kulu","Melik’in, hükümdar olan Allah’ın kulu","Vehhâb’ın, karşılıksız veren Allah’ın kulu","Samed’in, herkesin muhtaç olduğu Allah’ın kulu","Allah’ın küçük kulu","İbadet edenlerin süsü","Doğru sözlü, sadık","Öfkesini yutan","Hoşnutluk","Doğru yola iletilmiş","Cömert","Güvenilir","Çok parlak, nurlu","Cömert, değerli","Yumuşak huylu, sabırlı","Çok cömert, çok değerli","Olgunluk, eksiksizlik","Güzellik","Ululuk, büyüklük","Doğruyu yanlıştan ayıran","İyilik, iyilik etme","Bilgi, kavrayış","Açan, fetheden","Gece gelen, parlak yıldız","Temiz","İyi, temiz, hoş","İyilik eden","İçten, samimi","Işık saçan","Yardım görmüş","Zafer kazanmış","Uğurlu, bereketli","Çok mutlu","Sağlam, kusursuz","Sağ, esen","Şükreden","Sabreden","Dünyaya düşkün olmayan","İbadet eden","Koruyan","Bilen, anlayışlı","İbadete kapanan","Adaletli","Sevgili, sevilen","Yakın dost","Hamd eden, öven","Doğru yolda olan","Şerefli, soylu","Allah’ın yardımıyla başarma","Temiz, arınmış","Işık","Sağlam delil","Dinin nuru","Dinin iyiliği, doğruluğu","Dinin keskin kılıcı","Dinin hayrı","Allah’ın kılıcı","Oruç ayı","Üç ayların ilki","Yaşayan","Güzel kokulu bir ağaç","Sütten kesen","Seçilmiş, temiz","Küçük kız","Güzel kokulu bitki, fesleğen","Güven içinde olan","Adlar","Soylu","Her şeyin özü, en iyisi","Bedeninde beni olan","Parlak, ak yüzlü","Kendini ibadete veren","En büyük","Korunmuş, günahsız","Çok değerli","Müjde","Güzel","Değerli, saygın","İnce, nazik","Çok karanlık, uzun gece","İman eden","Kurtulan","İyilik, lütuf","Işık, aydınlık","Kadınlar","Kadınların hayırlısı","Bembeyaz","Gece yolculuğu","Çok hayır, cennetteki ırmak","Olgun, eksiksiz","Hurma ağacı","Kâbe yakınındaki iki tepeden biri","Dördüncü","Merhametli","Bahçe","Bıldırcın, teselli","Övgü","Mutluluk, güzellik","Cennette bir pınar","Kolaylık","Pembe beyaz tenli","İnanç","Namus, temizlik","Bahçe, cennet","Doğru yola iletme","Derin ve doğru bilgi","Eli açık, hoşgörülü","Tek, eşsiz","İyiler","Arap alfabesinin ilk harfi","Bolluk","Cennetin en yüksek yeri","Temize çıkarılmış","Suya kanmış, cennetin bir kapısı","Şehitler, tanıklar","Şükür, teşekkür","Yeni ay","Melek","Alev, ışık"],
ISN=['Peygamber Efendimiz’in (s.a.v.) adlarından','Kur’an’da adı geçen bir peygamber','Kur’an’da öğütleri anlatılan bilge kişi','Kur’an, Hz. Meryem’in ailesini bu adla anar','Dört halifeden biri','Peygamber Efendimiz’in (s.a.v.) amcasının oğlu ve damadı','Peygamber Efendimiz’in (s.a.v.) torunu','Peygamber Efendimiz’in (s.a.v.) amcası','Peygamber Efendimiz’in (s.a.v.) amcasının oğlu','Peygamber Efendimiz’in (s.a.v.) müezzini','Sahâbe isimlerinden','Peygamber Efendimiz’in (s.a.v.) oğlu','Allah’ın en sevdiği iki isimden biri. Müslim 2132','Hz. Hüseyin’in oğlunun lakabı','Hz. Hâlid b. Velîd’in lakabı','Peygamber Efendimiz’in (s.a.v.) ilk hanımı','Peygamber Efendimiz’in (s.a.v.) hanımlarından','Peygamber Efendimiz’in (s.a.v.) kızlarından','Peygamber Efendimiz’in (s.a.v.) oğlu İbrahim’in annesi','Peygamber Efendimiz’in (s.a.v.) annesi','Peygamber Efendimiz’in (s.a.v.) sütannesi','İslam’ın ilk kadın şehidi','Peygamber Efendimiz’in (s.a.v.) sütkardeşi','Hz. Îsâ’nın annesi','Firavun’un iman eden hanımı','Hz. İsmail’in annesi','Hz. İshak’ın annesi','Hz. Âdem’in eşi','Hz. Fâtıma’nın lakaplarından','Peygamber Efendimiz (s.a.v.) kötü anlamlı bir adı bununla değiştirdi. Müslim 2139','Peygamber Efendimiz’in (s.a.v.) Mekke’den Kudüs’e gece yolculuğu','Kur’an’da “sidretü’l-müntehâ” olarak geçer'],
ISU=['Çocuğuma isim','Kız ve erkek isimleri','Kız','Erkek','İsim ya da anlam ara','İsimleri süz','Bütün isimler','Peygamber isimleri','Sahâbe isimleri','Ehl-i beyt isimleri','Kur’an’da geçenler','Allah’a kulluk bildirenler','Beğendiklerim','Beğendiklerime ekle','Beğendiklerimden çıkar','Beğendiklerimi paylaş','İsim koyarken',
'Anlamı güzel olsun. Peygamber Efendimiz (s.a.v.) kötü anlamlı isimleri değiştirirdi. Müslim 2139, Ebû Dâvûd 4952.',
'Allah’ın en sevdiği isimler Abdullah ve Abdurrahman’dır. Müslim 2132, Ebû Dâvûd 4949.',
'Yalnız Allah’a ait isimler insana tek başına verilmez. Başına kul anlamındaki “abd” eklenir, meselâ Abdüssamed. İbn Kayyim, Tuhfetü’l-mevdûd.',
'İsim doğduğu gün de konabilir, yedinci gün de. Müslim 2315, Tirmizî 2832.',
'Bazı âlimler Tâhâ ve Yâsîn gibi sure başlarındaki harflerin isim olmasını hoş görmemiştir. İbn Kayyim, Tuhfetü’l-mevdûd.',
'Anlamı güzel olsun.','En güzeli Allah’a kulluğu anlatan isimlerdir. Sonra peygamber ve imam isimleri gelir. Şerâiu’l-İslâm; el-Kâfî.','Yedinci gün konması tavsiye edilmiştir. Şerâiu’l-İslâm; el-Kâfî.',
'Bu isim listemizde yok. Bir ismin listede olmaması, konamayacağı anlamına gelmez. Anlamını bilen birine sorabilirsin.','Beğendiğin isimler burada durur.','Anlamlar klasik Arapça sözlüklerden alındı ve ikinci kaynaktan sınandı. Bir ismin listede olmaması, konamayacağı anlamına gelmez. Metni henüz bir din görevlisi okumadı.','Kur’an',
'Kur’an’da geçen her kelime isim olmaz. Meselâ “aleyna”, “üzerimize” demektir. Anlamına da bak.'];
const ciTr=()=>DIL=='tr',ciVar=()=>ciTr()||typeof ISV!='undefined',ciT=i=>(ciTr()?ISU:ISV.u)[i];
let ciK='k',ciF='',ciQ='',ciB=0,ciI=-1,ciY=0,ciYL=0,ciLst=0;
// Aynı kişi başka yazılışla da ararsa bulunsun: şapka, nokta, hareke ve kesme işareti sayılmaz
const ciSad=s=>s.normalize('NFD').replace(/[\u0300-\u036f\u0640\u064b-\u065f\u0670\u093c\u09bc\u200c]/g,'').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ə/g,'e').replace(/ё/g,'е').replace(/ى|ی|ے/g,'ي').replace(/ک/g,'ك').replace(/ہ|ۃ|ة/g,'ه').replace(/['’‘ʼ`\s-]/g,''),
ISE={Muhammed:'mehmet mehmed mohamed',Ebubekir:'ebu bekir abubakir',Ömer:'umar',Hatice:'hadice hatica',Ayşe:'aişe',Fatma:'fatıma',Yakup:'yakub',Davut:'davud',Eyüp:'eyüb',Mahmud:'mahmut',Ahmed:'ahmet',Said:'sait',Halid:'halit',Zeyd:'zeyt zeid',Musab:'musap',Hamid:'hamit',Zahid:'zahit',Abid:'abit',Tayyip:'tayyib',Mesut:'mesud',Esat:'esad',Cevat:'cevad',Recep:'receb',Zeynep:'zeyneb',Rukiye:'rukayye rukiyye',Ümmügülsüm:'ümmü gülsüm ümmü külsüm',Nureddin:'nurettin',Selahaddin:'selahattin',Hüsameddin:'hüsamettin',Hayreddin:'hayrettin',Zeynelabidin:'zeynel abidin',Üsame:'usame',Süheyl:'suheyl',Suheyb:'süheyb',Abdülhamid:'abdülhamit',Abdüssamed:'abdussamed samet',Abdülvehhab:'abdulvahap abdülvahap',Şuayb:'şuayip',Firdevs:'firdes',Müberra:'mübera',Cüveyriye:'cuveyriye',Selma:'salma',Esra:'isra',Mariye:'marya mariya',Rümeysa:'rumeysa',Hümeyra:'humeyra',Âmine:'emine',Emine:'amine'},
// Seçili dil ve mezhepte görünecek isimler
ciHep=()=>{const v=ciTr()?0:ISV.s.split('|');return ISL.map((x,i)=>({i,k:x[0],ad:v?v[i]:x[0],ar:x[1],c:x[2],e:x[3],m:x[4],n:x[5],r:x[6]})).filter(x=>x.ad&&!(yolu()==2&&x.e.includes('S'))).sort((a,b)=>a.ad.localeCompare(b.ad,DIL))},
ciAnl=(x,c)=>{if(x.m==='')return'';const p=(ciTr()?ISA:ISV.a)[+x.m].split('~');return p[(c||x.c)=='k'&&p[1]?1:0]},
ciNot=x=>x.n===''||yolu()==2&&(x.n==12||x.n==29)?'':(ciTr()?ISN:ISV.n)[+x.n],
ciBeg=()=>Array.isArray(S.isb)?S.isb:[],
ciAr=x=>x.ar&&DIL!='ar'?`<span class="isr" lang="ar" dir="rtl">${x.ar}</span>`:'',
ciBul=()=>{const q=ciSad(ciQ),c=x=>x.c=='b'||x.c==ciK;if(ciB)return ciLst.filter(x=>ciBeg().includes(x.k));if(!q)return ciLst.filter(x=>c(x)&&(!ciF||x.e.includes(ciF)));
 const p=ciLst.map(x=>{const a=[x.ad,x.k,x.ar,...(ISE[x.k]||'').split(' ')].filter(Boolean).map(ciSad);return[x,a.some(y=>y.startsWith(q))?0:a.some(y=>y.includes(q))?1:q.length>1&&ciSad(ciAnl(x)+ciNot(x)).includes(q)?2:9]});return p.filter(x=>x[1]<9).sort((a,b)=>a[1]-b[1]).map(x=>x[0])},
ciAra=()=>!!ciSad(ciQ),ciCin=x=>` <span class="isn">· ${x.c=='b'?ciT(2)+', '+ciT(3):ciT(x.c=='k'?2:3)}</span>`,
// Süzgeçte yalnız seçili cinsiyette karşılığı olanlar durur
ciSuz=()=>{const L=ciLst.filter(x=>x.c=='b'||x.c==ciK);if(ciF&&!L.some(x=>x.e.includes(ciF)))ciF='';$('isf').innerHTML=[['',6],['p',7],['s',8],...(yolu()==2?[['h',9]]:[]),['q',10],['a',11]].filter(y=>L.some(x=>x.e.includes(y[0]))).map(([v,t])=>`<option value="${v}">${ciT(t)}</option>`).join('');$('isf').value=ciF;$('iso').hidden=ciF!='q';
 $('isu').innerHTML=(yolu()==2?[22,23,24,27]:[17,...(ciK=='e'?[18]:[]),19,20,21,27]).map(i=>`<li>${ciT(i)}</li>`).join('')},
ciSat=()=>{const L=ciBul(),g=ciB||ciAra(),c=x=>g?x.c:ciK;$('isl').innerHTML=L.map(x=>`<button data-i="${x.i}"><span><b><bdi>${x.ad}</bdi>${!ciB&&ciBeg().includes(x.k)?`<svg viewBox="0 0 24 24" role="img" aria-label="${ciT(12)}"><path d="M12 20.500C5 15.500 3 12 3 8.700A4.700 4.700 0 0 1 12 6.500a4.700 4.700 0 0 1 9 2.200c0 3.300-2 6.800-9 11.800Z"/></svg>`:''}</b><small>${ciAnl(x,c(x))||`<i>${ciNot(x)}</i>`}${g?ciCin(x):''}</small></span>${SAGS?'':ciAr(x)}</button>`).join('')||`<p class="uy" role="status">${ciT(ciB?26:25)}</p>`},
ciDg=(t,f,a)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;if(a)b.className='ana';return b},
ciListe=()=>{ciI=-1;const O=$('isi');ciLst=ciHep();if(ciB){O.innerHTML=`<h2 tabindex="-1">${ciT(12)}</h2><div id="isl"></div>`}else{
 O.innerHTML=`<h2 tabindex="-1">${ciT(0)}</h2><input id="isq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="${ciT(4)}" aria-label="${ciT(4)}"><div id="iss"><div id="isc" role="group" aria-label="${ciT(5)}">${['k','e'].map((x,i)=>`<button data-c="${x}" aria-pressed="${ciK==x}">${ciT(2+i)}</button>`).join('')}</div><select id="isf" aria-label="${ciT(5)}"></select></div><details><summary>${ciT(16)}</summary><ul id="isu"></ul></details><p id="iso" class="yan" hidden>${ciT(29)}</p><div id="isl"></div><p class="kay">${ciT(27)}</p>`;
 const q=$('isq'),d=()=>{const a=ciAra();ciSat();$('iss').hidden=O.querySelector('details').hidden=a;$('iso').hidden=a||ciF!='q'};q.value=ciQ;ciSuz();
 q.oninput=()=>{ciQ=q.value;d()};q.onkeydown=e=>{if(e.key=='Enter')q.blur()};
 $('isf').onchange=e=>{ciF=e.target.value;ciSuz();ciSat()};$('isc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;ciK=b.dataset.c;ciSuz();[...$('isc').children].forEach(x=>x.setAttribute('aria-pressed',x==b));buzz(8);ciSat()};
 d()}
 if(ciB)ciSat();$('isl').onclick=e=>{const b=e.target.closest('[data-i]');if(b){ciY=O.scrollTop;ciI=+b.dataset.i;ciCiz();buzz(8)}};
 $('isz').replaceChildren(ciDg(ciGt(),ciGeri));if(!ciB&&ciLst.some(x=>ciBeg().includes(x.k)))$('isz').append(ciDg(ciT(12),()=>{ciYL=O.scrollTop;ciB=1;ciY=0;ciCiz();buzz(8)}));if(ciB&&navigator.share&&ciBul().length)$('isz').append(ciDg(ciT(15),()=>navigator.share({text:ciT(12)+'\n'+ciBul().map(x=>x.ad+(ciAnl(x)?': '+ciAnl(x):'')).join('\n')}).catch(()=>{}),1));
 O.scrollTop=ciY},
ciTek=()=>{const x=ciLst.find(x=>x.i==ciI),v=ciBeg().includes(x.k),n=ciNot(x),m=ciAnl(x,ciB||ciAra()?x.c:ciK),O=$('isi');
 O.innerHTML=`<div id="isd1">${ciAr(x)}<h2 tabindex="-1"${DIL=='ar'?' lang="ar"':''}><bdi>${x.ad}</bdi></h2>${m?`<p class="isa">${m}</p>`:''}<p class="yan">${ciCin(x).replace('· ','')}</p>${n?`<p>${n}</p>`:''}${x.r?`<p class="yan">${ciT(28)} <bdi>${x.r}</bdi></p>`:''}</div>`;
 $('isz').replaceChildren(ciDg(ciGt(),ciGeri),ciDg(ciT(v?14:13),()=>{S.isb=v?ciBeg().filter(y=>y!=x.k):[...ciBeg(),x.k];sakla();buzz(12);ciTek();$('isz').lastChild.focus()},!v));O.scrollTop=0},
ciGt=()=>DIL=='tr'?'Geri':EN_D.Geri,
ciCiz=()=>{ciI<0?ciListe():ciTek();$('isi').querySelector('h2').focus({preventScroll:true})},
ciGeri=()=>{if(ciI>=0){ciI=-1;ciCiz()}else if(ciB){ciB=0;ciY=ciYL;ciCiz()}else $('isd').close()},
ciAc=()=>{if(!ciVar())return;hKapa();geriAc('isd',()=>hocaAc());ciQ=ciF='';ciB=ciY=0;ciI=-1;$('isd').showModal();ciCiz()},
// Namaz Hocası listesinin satırı, "Kime sorayım?"dan önce
ciEk=()=>{if(!ciVar()||!$('hev'))return;const b=document.createElement('button');b.id='ish';b.translate=false;b.innerHTML=`<b>${ciT(0)}</b><small>${ciT(1)}</small>`;b.onclick=()=>{sesle('isik');ciAc()};$('hev').insertBefore(b,$('hev').querySelector('[data-km]'))};
$('isd').addEventListener('cancel',e=>{if(ciI>=0||ciB){e.preventDefault();ciGeri()}});
