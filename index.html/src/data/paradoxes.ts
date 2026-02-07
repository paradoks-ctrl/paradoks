export interface Paradox {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullExplanation: string;
  origin: string;
  philosopher: string;
  year: string;
  category: 'logic' | 'physics' | 'time' | 'identity' | 'probability' | 'ethics';
  icon: string;
  color: string;
}

export const paradoxes: Paradox[] = [
  {
    id: 'zeno-achilles',
    title: 'Achilles ve Kaplumbağa',
    subtitle: 'Zeno\'nun Hareket Paradoksu',
    description: 'Hızlı koşucu Achilles, yavaş bir kaplumbağayı asla yakalayamaz mı?',
    fullExplanation: `Antik Yunan filozofu Zeno'nun en ünlü paradokslarından biri olan Achilles ve Kaplumbağa, hareketin doğası üzerine derin sorular sorar.

**Paradoksun Hikayesi:**
Hızlı koşucu Achilles, yavaş bir kaplumbağa ile yarışır. Achilles kaplumbağaya 100 metre avantaj verir. Zeno'ya göre Achilles kaplumbağayı asla yakalayamaz çünkü:

1. Achilles kaplumbağanın başladığı noktaya geldiğinde, kaplumbağa biraz ilerlemiş olur.
2. Achilles bu yeni noktaya geldiğinde, kaplumbağa yine biraz daha ilerlemiş olur.
3. Bu süreç sonsuza kadar devam eder.

**Matematiksel Çözüm:**
Modern matematikte limit kavramı ile çözülebilir. Achilles'in kaplumbağayı yakalama süresi:
- t = 100/90 + 10/90 + 1/90 + ... = 100/90 × (1 + 1/10 + 1/100 + ...)
- Bu sonsuz seri 10/9'a yakınsar
- t = 100/90 × 10/9 = 100/81 saniye

Yani Achilles, 1.23 saniye sonra kaplumbağayı yakalar.

**Felsefi Önemi:**
Bu paradoks, sonsuz bölünebilirlik ve hareketin doğası hakkında düşünmeye zorlar. Zeno'nun amacı, duyusal deneyimlerimizin yanıltıcı olabileceğini göstermektir.`,
    origin: 'Antik Yunan',
    philosopher: 'Zeno of Elea',
    year: 'MÖ 450',
    category: 'physics',
    icon: 'Turtle',
    color: '#6366f1'
  },
  {
    id: 'russell',
    title: 'Russell Paradoksu',
    subtitle: 'Kümeler Kuramının Çöküşü',
    description: 'Kendini içermeyen kümelerin kümesi, kendini içerir mi?',
    fullExplanation: `20. yüzyılın başlarında matematikçi Bertrand Russell tarafından keşfedilen bu paradoks, küme teorisinin temellerini sarsmıştır.

**Paradoksun İfadesi:**
"R" kümesini "kendisini içermeyen tüm kümelerin kümesi" olarak tanımlayalım. Peki R kendini içerir mi?

- **Eğer R kendini içerirse:** O zaman R'nin tanımına aykırıdır, çünkü R sadece kendisini içermeyen kümeleri içermelidir.
- **Eğer R kendini içermezse:** O zaman R'nin tanımına göre kendini içermelidir.

Her iki durumda da çelişki!

**Popüler Versiyon - Berber Paradoksu:**
"Bir köyde bir berber varmış, sadece kendi saçını kesemeyenlerin saçını kesermiş. Bu berber kendi saçını kesebilir mi?"

**Matematiksel Etkiler:**
Bu paradoks, naif küme kuramının çelişkiler içerdiğini gösterdi ve modern aksiyomatik küme kuramının (Zermelo-Fraenkel) geliştirilmesine yol açtı.

**Çözüm Yaklaşımları:**
1. **Tip Teorisi:** Russell'ın önerdiği çözüm - kümeleri hiyerarşik tiplere ayırmak
2. **Zermelo-Fraenkel Aksiyomları:** "Tüm kümelerin kümesi" gibi kavramları yasaklamak`,
    origin: 'İngiltere',
    philosopher: 'Bertrand Russell',
    year: '1901',
    category: 'logic',
    icon: 'CircleDot',
    color: '#8b5cf6'
  },
  {
    id: 'liar',
    title: 'Yalancının Paradoksu',
    subtitle: 'Epimenides Paradoksu',
    description: 'Bu cümle yanlıştır. Peki bu cümle doğru mu?',
    fullExplanation: `Antik Yunan'dan günümüze uzanan bu paradoks, mantığın temellerini sorgular.

**Tarihsel Köken:**
Giritli filozof Epimenides (MÖ 7. yüzyıl) şöyle demiştir: "Bütün Giritliler yalancıdır." Kendisi de Giritli olduğuna göre:
- Eğer söylediği doğruysa, o zaman yalancıdır ve söylediği yanlıştır.
- Eğer söylediği yanlışsa, o zaman doğru söylüyor olmalıdır.

**Modern Versiyon:**
"Bu cümle yanlıştır."

- Cümle doğruysa, söylediği gibi yanlıştır.
- Cümle yanlışsa, o zaman doğru olmalıdır.

**Mantıksal Analiz:**
Bu paradoks, öz-referanslı (kendine gönderme yapan) ifadelerin yarattığı sorunu gösterir. Klasik mantıkta bir önerme ya doğrudur ya yanlış, ikisi birden olamaz.

**Çözüm Arayışları:**
1. **Tarski'nin Doğruluk Teorisi:** Bir dildeki doğruluk, daha üst bir "meta-dil"de tanımlanmalıdır.
2. **Paraconsistent Logic:** Çelişkilerin var olabileceği mantık sistemleri.
3. **Yasaklama:** Öz-referanslı ifadeleri mantık dışı bırakmak.

**Gödel ile Bağlantı:**
Bu paradoks, Gödel'in Eksiklik Teoreminin ilham kaynaklarından biridir.`,
    origin: 'Girit',
    philosopher: 'Epimenides',
    year: 'MÖ 600',
    category: 'logic',
    icon: 'MessageSquareWarning',
    color: '#ec4899'
  },
  {
    id: 'theseus',
    title: 'Theseus\'un Gemisi',
    subtitle: 'Kimlik ve Değişim Paradoksu',
    description: 'Tüm parçaları değişen bir nesne, hala aynı nesne midir?',
    fullExplanation: `Plutark tarafından aktarılan bu düşünce deneyi, kimlik ve değişim felsefesinin temel sorularından biridir.

**Hikaye:**
Theseus'un Girit'ten zaferle döndüğü gemi, anıt olarak korunur. Zamanla çürüyen parçalar yenileriyle değiştirilir. Sonunda geminin hiçbir orijinal parçası kalmaz.

**Temel Soru:**
Tüm parçaları değişen bu gemi, hala Theseus'un gemisi midir?

**Filozofik Yaklaşımlar:**

**1. Aristoteles - Dört Neden:**
- **Şekilsel Neden:** Geminin tasarımı değişmemiştir → Aynı gemi
- **Maddesel Neden:** Maddesi tamamen değişmiştir → Farklı gemi
- **Etkin Neden:** Yapım süreci farklıdır → Farklı gemi
- **Nihai Neden:** Amaç (Theseus'u taşımak) aynıdır → Aynı gemi

**2. Hobbes'un Uzantısı:**
Eski parçalar bir araya getirilip yeni bir gemi yapılırsa, hangisi Theseus'un gemisidir?

**Modern Uygulamalar:**
- İnsan vücudu: 7-10 yılda tüm hücreler yenilenir. Hala aynı kişi miyiz?
- Kurumlar: Tüm çalışanları değişen bir şirket, aynı şirket midir?
- Yazılım: Tüm kodu değişen bir program, aynı program mıdır?

**Sorites Paradoksu ile Bağlantı:**
Bu paradoks, "bir tane daha parça değiştirince gemi farklılaşır mı?" sorusuyla Sorites paradoksuna bağlanır.`,
    origin: 'Antik Yunan',
    philosopher: 'Plutarch',
    year: 'MÖ 75',
    category: 'identity',
    icon: 'Ship',
    color: '#06b6d4'
  },
  {
    id: 'schrodinger',
    title: 'Schrödinger\'in Kedisi',
    subtitle: 'Kuantum Süperpozisyonu',
    description: 'Kutu içindeki kedi hem ölü hem canlı mıdır?',
    fullExplanation: `1935'te Erwin Schrödinger tarafından ortaya atılan bu düşünce deneyi, kuantum mekaniğinin gizemli doğasını gösterir.

**Deneyin Kurulumu:**
1. Bir kedi, kapatılmış bir kutuya konur
2. Kutuda radyoaktif bir madde vardır (%50 ihtimalle bozunur)
3. Bozunma olursa, bir dedektör zehirli gazı salar
4. Kedi ölür veya yaşar

**Kuantum Mekaniği Bakış Açısı:**
Kopenhag yorumuna göre, gözlem yapılana kadar radyoaktif madde hem bozunmuş hem bozunmamış durumdadır (süperpozisyon). Dolayısıyla kedi de hem ölü hem canlıdır!

**Süperpozisyon:**
Kuantum sistemler, birden fazla durumun aynı anda var olabileceği bir durumda bulunabilir. Ölçüm yapıldığında, sistem rastgele bir duruma "çöker".

**Paradoksun Amacı:**
Schrödinger bu deneyi, kuantum mekaniğinin makroskopik dünyaya uygulanmasının absürtlüğünü göstermek için tasarladı. Bir kedinin hem ölü hem canlı olması mantıksız görünür.

**Modern Yorumlar:**
1. **Çok Dünyalar Yorumu:** Her gözlemde evren dallanır, biri canlı kediyle, biri ölü kediyle.
2. **Dekorehens Teorisi:** Süperpozisyon, çevresel etkilerle hızla kaybolur.
3. **Objektif Çöküş:** Süperpozisyon, gözlemci olmadan da belirli bir süre sonra çöker.

**Teknolojik Etkiler:**
Kuantum bilgisayarlar, süperpozisyonu hesaplama gücü için kullanır.`,
    origin: 'Avusturya',
    philosopher: 'Erwin Schrödinger',
    year: '1935',
    category: 'physics',
    icon: 'Cat',
    color: '#10b981'
  },
  {
    id: 'twin',
    title: 'İkizler Paradoksu',
    subtitle: 'Görelilik ve Zaman',
    description: 'Yüksek hızda seyahat eden ikiz, kardeşinden daha genç mi kalır?',
    fullExplanation: `Einstein'ın özel görelilik teorisinden türeyen bu paradoks, zamanın göreceli doğasını gösterir.

**Senaryo:**
İkizlerden biri (Uzaylı) Dünya'da kalır, diğeri (Astronot) ışık hızının %99'uyla uzay yolculuğuna çıkar ve geri döner.

**Görelilik Teorisine Göre:**
- Uzay gemisindeki astronot, Dünya'nın zamanının yavaşladığını görür
- Dünya'daki ikiz, uzay gemisinin zamanının yavaşladığını görür

**Paradoks:**
Her ikisi de diğerinin zamanının yavaşladığını gördüğüne göre, geri döndüklerinde hangisi daha genç olur?

**Çözüm:**
Paradoks, "aynı anda" kavramının göreliliğinden kaynaklanır. Uzay gemisi hızlanır ve yavaşlar (ivmelenir), bu simetriyi bozar.

**Matematiksel Hesaplama:**
Lorentz faktörü γ = 1/√(1-v²/c²)

Işık hızının %99'u için γ ≈ 7.09

Yani uzay gemisinde 1 yıl geçerken Dünya'da 7 yıl geçer.

**Deneysel Doğrulama:**
1971'de Hafele-Keating deneyi: Uçaklardaki atomik saatler, yerdeki saatlerden farklı gösterdi.

GPS uyduları, bu etkiyi düzeltmek zorundadır.

**Uzay-Zaman Diyagramı:**
Dünya düz bir çizgide hareket ederken, uzay gemisi eğri bir yol izler. Bu eğrilik, zaman farkını oluşturur.`,
    origin: 'Almanya/İsviçre',
    philosopher: 'Albert Einstein',
    year: '1911',
    category: 'physics',
    icon: 'Users',
    color: '#f59e0b'
  },
  {
    id: 'grandfather',
    title: 'Büyükbaba Paradoksu',
    subtitle: 'Zaman Yolculuğu Paradoksu',
    description: 'Geçmişe gidip büyükbabanızı öldürürseniz, nasıl var olabilirsiniz?',
    fullExplanation: `Zaman yolculuğu kurgularının en ünlü paradoksu, nedensellik ve zamanın doğası üzerine derin sorular sorar.

**Senaryo:**
Bir zaman makinesi icat edersiniz ve geçmişe gidip, henüz ebeveynlerinizden birini doğurmadan önce büyükbabanızı öldürürsünüz.

**Çelişki:**
- Eğer büyükbabanınızı öldürürseniz, ebeveyniniz doğmaz
- Ebeveyniniz doğmazsa, siz de doğmazsınız
- Siz doğmazsanız, büyükbabanizi öldüremezsiniz
- Ama öldürmezseniz, ebeveyniniz doğar ve siz de doğarsınız...

**Olası Çözümler:**

**1. Öz-Tutarlılık İlkesi (Novikov):**
Zaman yolculuğu mümkün olsa bile, olaylar kendilerini tutarlı bir şekilde şekillendirir. Büyükbabanizi öldürmeye çalışsanız bile, bir şekilde başarısız olursunuz.

**2. Paralel Evrenler:**
Zaman yolculuğu, farklı bir evrene dalıştır. Sizin evreninizde büyükbaba yaşar, diğer evrende ölür.

**3. Tekel Zaman Çizgisi:**
Zaman yolculuğu, zaten geçmişte gerçekleşmiş olayların bir parçasıdır. (12 Mayıs 2024'te garip bir adam gelip büyükbamı vurmaya çalıştı ama başarısız oldu...)

**4. Zamansal Koruma Hipotezi (Hawking):**
Fizik yasaları, zaman yolculuğunu imkansız kılar.

**2025 Araştırması:**
Vanderbilt Üniversitesi'nden Lorenzo Gavassino, kuantum mekaniği ve termodinamik yasalarının bu paradoksları önleyecek şekilde zaman yolculuğunu şekillendirebileceğini gösterdi.

**Popüler Kültür:**
Geleceğe Dönüş, Terminator, Interstellar filmlerinin temel çatışma kaynağı.`,
    origin: 'Bilim Kurgu',
    philosopher: 'René Barjavel',
    year: '1943',
    category: 'time',
    icon: 'Clock',
    color: '#ef4444'
  },
  {
    id: 'sorites',
    title: 'Sorites Paradoksu',
    subtitle: 'Kum Yığını Paradoksu',
    description: 'Bir kum tanesi daha ekleyince yığın ne zaman oluşur?',
    fullExplanation: `Eubulides tarafından ortaya atılan bu paradoks, sınırların belirsizliği ve "tahıl tarlası" sorunu olarak da bilinir.

**Paradoks:**
1. Bir kum tanesi bir yığın değildir
2. Bir yığına bir kum tanesi eklemek, onu yığın yapmaz
3. Bu mantıkla, hiçbir sayıda kum tanesi bir yığın oluşturmaz

Ama biliyoruz ki bir noktada yığın oluşur!

**Diğer Örnekler:**

**Kel Adam:**
- Bir saç teli kaybetmek kelliğe neden olmaz
- Ama 100.000 telden 50.000'ini kaybederseniz kel olursunuz
- Tam olarak hangi telde kel oldunuz?

**Zenginlik:**
- 1 lira eklemek sizi zengin yapmaz
- Ama bir noktada zengin olursunuz

**Sigara:**
- Bir sigara içmek sağlığınızı bozmaz
- Ama bir noktada hastalanırsınız

**Felsefi Tartışmalar:**

**1. Bulanık Mantık (Zadeh):**
Kesin sınırlar yerine üyelik dereceleri. Bir şey %70 yığın olabilir.

**2. Süpervalansiyonizm:**
"Yığın" kavramı belirsizdir, ama her durum için kesin bir cevap vardır (sadece bilmeyiz).

**3. Nihilizm:**
"Yığın" gibi kavramlar gerçekten anlamlı değildir.

**4. Epistemik Görüş:**
Bir kesme noktası vardır, sadece bilmeyiz.

**Günlük Hayat Etkileri:**
- Hukuk: "Büyük" zarar ne zaman başlar?
- Tıp: "Tehlikeli" tansiyon nedir?
- Eğitim: "Başarılı" not nedir?`,
    origin: 'Antik Yunan',
    philosopher: 'Eubulides',
    year: 'MÖ 4. yy',
    category: 'logic',
    icon: 'Mountain',
    color: '#d946ef'
  },
  {
    id: 'buridan',
    title: 'Buridan\'ın Eşeği',
    subtitle: 'Kararsızlık Paradoksu',
    description: 'İki eşit seçenek arasında kalan eşek, açlıktan ölür mü?',
    fullExplanation: `Orta Çağ filozofu Jean Buridan tarafından tartışılan bu paradoks, özgür irade ve karar verme üzerine düşündürür.

**Hikaye:**
Aç ve susuz bir eşek, tam arasında eşit uzaklıkta su ve saman bulunmaktadır. Eşek hangisine önce gideceğine karar veremez ve kararsızlıktan ölür.

**Filozofik Sorular:**
1. Mantık tamamen belirleyiciyse, eşek hiçbir zaman karar veremez mi?
2. Özgür irade varsa, eşek neden karar veremiyor?
3. Rastgele seçim yapmak akıllıca mıdır?

**Aristoteles'in Versiyonu:**
Aç bir köpek, iki eşit kemik arasında kaldığında karar veremez ve açlıktan ölür.

**Eleştiriler:**

**1. Biyolojik Eleştiri:**
Gerçek hayvanlar bu durumda rastgele bir seçim yapar veya içgüdüsel olarak hareket eder.

**2. Fiziksel Eleştiri:**
Kuantum belirsizliği, tam simetriyi imkansız kılar.

**3. Pragmatik Eleştiri:**
"En kötü karar, kararsızlıktan iyidir."

**Felsefi Tartışmalar:**

**Determinizm vs Özgür İrade:**
Eğer evren deterministse, eşekin kararı önceden belirlenmiştir. Eğer özgür irade varsa, eşek rastgele seçebilir.

**Akhilleus ve Kaplumbağa ile Bağlantı:**
Zeno'nun paradoksları gibi, bu da sonsuz bölünme sorununu gösterir: "Önce suya mı gitmeliyim, önce saman mı?" sorusu sonsuza kadar tekrarlanabilir.

**Günlük Hayat:**
- Kariyer seçimleri
- Satın alma kararları
- İlişki kararları

**Anadolu Atasözü:**
"Eşeği bağlamazsan yonca bahçesinde bile aç kalır."`,
    origin: 'Fransa',
    philosopher: 'Jean Buridan',
    year: '14. yüzyıl',
    category: 'ethics',
    icon: 'Scale',
    color: '#84cc16'
  },
  {
    id: 'monty-hall',
    title: 'Monty Hall Problemi',
    subtitle: 'Olasılık Paradoksu',
    description: 'Kapı değiştirmek kazanma şansınızı artırır mı?',
    fullExplanation: `1975'te Steve Selvin tarafından ortaya atılan ve 1990'da Marilyn vos Savant'ın çözümüyle ünlenen bu olasılık bulmacası, sezgisel düşünceyi yener.

**Oyun Kuralları:**
1. Üç kapı var: birinin arkasında araba, diğer ikisinin arkasında keçi
2. Siz bir kapı seçersiniz (henüz açılmaz)
3. Sunucu (Monty Hall), diğer kapılardan birini açar ve keçi gösterir
4. Size sorulur: Seçiminizde mi kalırsınız, diğer kapıya mı geçersiniz?

**Sezgisel Yanıt:**
"İki kapı kaldı, biri araba biri keçi. %50-50, değiştirmenin farkı yok."

**DOĞRU CEVAP:**
**Değiştirin!** Değiştirmek kazanma olasılığınızı %33'ten %66'ya çıkarır.

**Neden?**

**Başlangıç Seçimi:**
- İlk seçiminizin %33 olasılıkla doğru olduğunu varsayalım
- Diğer iki kapının %66 olasılıkla arbayı içerdiğini varsayalım

**Sunucu Hamlesi:**
Sunucu her zaman keçi gösterecek şekilde bir kapı açar. Bu, %66 olasılığı tek bir kapıya konsantre eder.

**52 Kart Analojisi:**
- 52 karttan birini seçin
- Sunucu diğer 50 kartı açar (as papazı göstermez)
- Seçtiğiniz kartta mı as papaz, kalan tek kartta mı?

**Matematiksel Kanıt:**
Bayes Teoremi ile:

P(Araba|Değiştir) = P(Değiştir|Araba) × P(Araba) / P(Değiştir)
= 1 × (2/3) / 1 = 2/3

**Tarih:**
Marilyn vos Savant'ın doğru cevabı, 10.000'den fazla mektup aldı - bunların çoğu doktora sahibi matematikçilerden!

**Gerçek Hayat Uygulamaları:**
- Tıbbi teşhis
- Finansal kararlar
- Veri bilimi`,
    origin: 'ABD',
    philosopher: 'Steve Selvin',
    year: '1975',
    category: 'probability',
    icon: 'DoorOpen',
    color: '#f97316'
  },
  {
    id: 'godel',
    title: 'Gödel\'in Eksiklik Teoremi',
    subtitle: 'Matematiğin Sınırları',
    description: 'Yeterince güçlü her sistem, kanıtlanamayan doğrular içerir',
    fullExplanation: `1931'de Kurt Gödel tarafından kanıtlanan bu teorem, matematiğin ve mantığın temellerini değiştirmiştir.

**Teoremin İfadesi:**

**Birinci Eksiklik Teoremi:**
Yeterince güçlü ve tutarlı herhangi bir matematiksel sistemde, sistemin aksiyomları kullanılarak kanıtlanamayan ama doğru olan önermeler vardır.

**İkinci Eksiklik Teoremi:**
Böyle bir sistem, kendi tutarlılığını kendi içinden kanıtlayamaz.

**Tarihsel Bağlam:**
1900'lerde David Hilbert, tüm matematiği eksiksiz ve tutarlı bir şekilde temellendirme hayali kuruyordu. Gödel bu hayali sona erdirdi.

**Gödel Cümlesi:**
"Bu cümle kanıtlanamaz."

- Eğer kanıtlanabilirse, yanlıştır (ama kanıtlanabilen şey doğru olmalı)
- Eğer doğruysa, kanıtlanamaz!

**Yalancı Paradoksu ile Bağlantı:**
Gödel, Russell'ın paradoksundan esinlenerek bu cümleyi oluşturdu. Ama burada "doğru" yerine "kanıtlanabilir" kullanılıyor.

**Gödel Numaralandırması:**
Gödel'in çılgın fikri: Her matematiksel ifadeyi bir sayıya dönüştürmek. Böylece matematik, kendi hakkında konuşabilir hale gelir.

**Sonuçları:**

**Matematik:**
- "Her şeyi kanıtlayabilecek" bir sistem kurmak imkansız
- Bazı problemler çözülemez (örneğin: Durdurma Problemi)

**Bilgisayar Bilimi:**
- Hesaplanamaz problemler var
- Yapay zekanın sınırları

**Felsefe:**
- İnsan aklının sınırları
- Platoncu formların varlığı
- Tanrı'nın varlığı üzerine tartışmalar

**Hofstadter'ın Yorumu:**
"Gödel, Escher, Bach" kitabında Douglas Hofstadter, bu teoremin zihin ve bilinç hakkında ne söylediğini inceler.`,
    origin: 'Avusturya',
    philosopher: 'Kurt Gödel',
    year: '1931',
    category: 'logic',
    icon: 'Brain',
    color: '#6366f1'
  }
];

export const categories = [
  { id: 'all', name: 'Tümü', color: '#6366f1' },
  { id: 'logic', name: 'Mantık', color: '#8b5cf6' },
  { id: 'physics', name: 'Fizik', color: '#10b981' },
  { id: 'time', name: 'Zaman', color: '#ef4444' },
  { id: 'identity', name: 'Kimlik', color: '#06b6d4' },
  { id: 'probability', name: 'Olasılık', color: '#f97316' },
  { id: 'ethics', name: 'Etik/Diğer', color: '#84cc16' }
];
