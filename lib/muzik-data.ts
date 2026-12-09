export type ListeningWork = {
  id: string;
  title: string;
  composer: string;
  note: string;
  url: string;
};

export type Topic = {
  id: string;
  unitId: string;
  title: string;
  summary: string;
  analysis: string;
  keyPoints: string[];
  listeningIds: string[];
};

export type Unit = {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  goal: string;
};

export const units: Unit[] = [
  {
    id: "muzik-dili",
    order: "1",
    title: "Müzik Dili",
    subtitle: "Ses, süre, ritim, nota ve ezgi",
    goal: "Müziğin yapı taşlarını duyup adlandırabilmek.",
  },
  {
    id: "muzik-kulturu",
    order: "2",
    title: "Müzik Kültürü",
    subtitle: "Tarih, gelenekler ve yaşadığımız çevre",
    goal: "Müziği kültürüyle ve tarihiyle birlikte yorumlamak.",
  },
  {
    id: "muziksel-tasarim",
    order: "3",
    title: "Müziksel Tasarım",
    subtitle: "Ritim eşliği ve türkü hikâyeleri",
    goal: "Dinlediğini ritimle ve anlatıyla yeniden üretmek.",
  },
];

export const topics: Topic[] = [
  {
    id: "ses-ve-ozellikleri",
    unitId: "muzik-dili",
    title: "Ses ve özellikleri",
    summary:
      "Ses; yükseklik, süre, gürlük ve tını olmak üzere dört temel özellikle tanımlanır. Bu özellikler bir eserin duyuluşunu belirler.",
    analysis:
      "Aynı ezgiyi farklı bir çalgıyla duyduğunda hangi özellik değişir, hangisi aynı kalır?",
    keyPoints: [
      "Yükseklik: sesin inceliği ve kalınlığı.",
      "Süre: sesin ne kadar devam ettiği.",
      "Gürlük: sesin hafif ya da güçlü olması.",
      "Tını: sesi tanıtan renk, çalgıyı ayırt ettiren özellik.",
    ],
    listeningIds: ["kizilciklar"],
  },
  {
    id: "sure-ve-ritim",
    unitId: "muzik-dili",
    title: "Süre, ritim ve iki vuruşlu ölçüler",
    summary:
      "Ritim, sürelerin düzenli tekrarıyla oluşur. İki vuruşlu ölçülerde vuruşlar eşit ya da aksak gruplara ayrılabilir; aksaklık türkülerde belirgin duyulur.",
    analysis:
      "Dinlediğin türküde vuruşlar eşit mi, yoksa uzun-kısa gruplara mı ayrılıyor? Nereden anlıyorsun?",
    keyPoints: [
      "Ölçü, vuruşların düzenli gruplandığı birimdir.",
      "İki vuruşlu ölçüde ilk vuruş genellikle daha güçlüdür.",
      "Aksak ölçüde alt gruplar eşit değildir.",
      "Metronom, tempoyu sabit tutmak için kullanılır.",
    ],
    listeningIds: ["kizilciklar"],
  },
  {
    id: "nota-ve-ses-yuksekligi",
    unitId: "muzik-dili",
    title: "Nota yazımı ve ses yüksekliği",
    summary:
      "Porte üzerindeki nota işaretleri sesin yüksekliğini ve süresini gösterir. Nota süreleri, suslar ve ölçü çizgileri eserin okunmasını sağlar.",
    analysis:
      "Bir notanın portedeki yeri değiştiğinde sesin hangi özelliği değişir? Süresi değişirse ne olur?",
    keyPoints: [
      "Porte beş çizgiden oluşur, notalar çizgi ve aralıklara yazılır.",
      "Sol anahtarı ince sesleri okumayı sağlar.",
      "Nota süresi uzunluk bildirir; sus ise sessizliği.",
      "Ölçü çizgisi ölçüleri ayırır, çift çizgi eseri bitirir.",
    ],
    listeningIds: ["nehir-kar"],
  },
  {
    id: "melodi-ve-ezgi",
    unitId: "muzik-dili",
    title: "Melodi, ezgi ve tonal yapı",
    summary:
      "Melodi, art arda gelen seslerin oluşturduğu çizgidir. Majör diziler daha açık, minör diziler daha koyu bir duygu verir; eserin tonal merkezi bu yapıyı belirler.",
    analysis:
      "Dinlediğin eserin majör mü minör mü olduğunu hangi ipuçlarından anlarsın? Ezgi nerede doruk noktasına çıkıyor?",
    keyPoints: [
      "Ezgi, melodinin ritim ve sözle birlikte kurduğu bütündür.",
      "Majör ve minör diziler aralık düzeniyle ayrılır.",
      "Tonal merkez, eserin döndüğü ana sestir.",
      "Ezgi cümleleri genellikle soru-cevap gibi ilerler.",
    ],
    listeningIds: ["mozart-40", "nehir-kar"],
  },
  {
    id: "muzigin-tarihsel-gelisimi",
    unitId: "muzik-kulturu",
    title: "Müziğin tarihsel gelişimi",
    summary:
      "Müzik, ilk çağların ritüellerinden Antik Yunan ve Roma'ya uzanan bir süreçte toplumla birlikte değişti. Çalgılar, yazı ve kuram bu süreçte gelişti.",
    analysis:
      "Bir toplumun müziği, yaşam biçimi hakkında neler söyler? Bir örnekle açıkla.",
    keyPoints: [
      "İlk çağlarda müzik, tören ve inançla iç içeydi.",
      "Antik Yunan'da müzik, matematik ve felsefeyle ilişkilendirildi.",
      "Çalgılar zamanla çeşitlendi ve topluluk müziği gelişti.",
      "Yazıya geçiş, eserlerin kuşaktan kuşağa aktarılmasını sağladı.",
    ],
    listeningIds: [],
  },
  {
    id: "turk-muzigi",
    unitId: "muzik-kulturu",
    title: "Türk halk ve sanat müziği",
    summary:
      "Türk halk müziği yörelerin yaşantısını, dilini ve çalgılarını yansıtır. Türk sanat müziği ise makam, usul ve güfte birlikteliğiyle kurulur.",
    analysis:
      "Dinlediğin iki eserde çalgı, ritim ve söyleyiş bakımından hangi farkları duydun?",
    keyPoints: [
      "Türkü, uzun hava ve bozlak halk müziğinin başlıca formlarıdır.",
      "Bağlama, halk müziğinin yaygın çalgısıdır.",
      "Sanat müziğinde makam ve usul eserin iskeletini kurar.",
      "Söyleyiş biçimi, eserin yöresini ve duygusunu taşır.",
    ],
    listeningIds: ["kizilciklar", "nehir-kar"],
  },
  {
    id: "bati-muzigi",
    unitId: "muzik-kulturu",
    title: "Batı müziği dönemleri",
    summary:
      "Batı müziği Orta Çağ'dan günümüze dönemlere ayrılır. Senfoni orkestrası, oda müziği, opera ve koro bu geleneğin başlıca topluluklarıdır.",
    analysis:
      "Dinlediğin kayıtta doku nerede değişiyor? Hangi çalgı grubu öne çıkıyor?",
    keyPoints: [
      "Dönemler; çokseslilik, biçim ve çalgı kullanımıyla ayrılır.",
      "Senfoni orkestrası yaylı, üflemeli ve vurmalı grupları birleştirir.",
      "Oda müziğinde küçük topluluk öne çıkar.",
      "Koro ve opera, müziği söz ve sahneyle buluşturur.",
    ],
    listeningIds: ["mozart-40", "bach-brandenburg"],
  },
  {
    id: "ataturk-ve-muzik",
    unitId: "muzik-kulturu",
    title: "Atatürk ve müzik",
    summary:
      "Atatürk, güzel sanatlar içinde müziğe ayrı bir yer verdi ve müziğin toplum yaşamındaki işlevini vurguladı. Marşlar, şarkılar ve türküler ortak bir repertuvar kurdu.",
    analysis:
      "Bir marşın toplulukta ortak duygu oluşturmasına hangi müzik özellikleri katkı verir?",
    keyPoints: [
      "Müzik eğitimi, çağdaşlaşmanın parçası olarak görüldü.",
      "Marşlar birlikte söylenir, güçlü vuruşlarla ilerler.",
      "Şarkı söz ve ezgiyle anlatım kurar.",
      "Türküler yöre ve yaşantı izlerini taşır.",
    ],
    listeningIds: ["istiklal-marsi"],
  },
  {
    id: "sehirde-muzik",
    unitId: "muzik-kulturu",
    title: "Yaşadığım şehirde müzik etkinlikleri",
    summary:
      "Konser, festival, söyleşi ve atölyeler şehrin müzik yaşamını oluşturur. Etkinlikleri gözlemleyip sınıflandırmak, kültürel çeşitliliği görünür kılar.",
    analysis:
      "Şehrindeki etkinlikleri kimler düzenliyor? Hangi müzik türleri daha görünür, neden?",
    keyPoints: [
      "Amaç belirle: hangi etkinlikleri araştıracağını seç.",
      "Veri topla: ilan, program ve gözlem notları.",
      "Sınıflandır: tür, yer, tarih ve topluluk bilgisi.",
      "Paylaş: bir etkinliği sınıfa kısa sunumla tanıt.",
    ],
    listeningIds: [],
  },
  {
    id: "ritim-esligi",
    unitId: "muziksel-tasarim",
    title: "İki vuruşlu ölçülerde ritim eşliği",
    summary:
      "Bir esere ritim eşliği kurmak için önce ölçüyü ve vuruşları belirlemek gerekir. El çırpma, masa vuruşu veya çalgı ile kalıp oluşturulur ve eserle uyumu kontrol edilir.",
    analysis:
      "Hazırladığın eşliğin vuruşları eserin ölçüsüyle uyuşuyor mu? Nerede kayıyor?",
    keyPoints: [
      "Dinle ve ölçüyü belirle.",
      "Basit bir kalıp seç: güçlü ve zayıf vuruşlar.",
      "El çırpma, masa vuruşu ya da çalgıyla uygula.",
      "Eserle birlikte çal, uyumu kontrol et ve düzelt.",
    ],
    listeningIds: ["kizilciklar"],
  },
  {
    id: "turku-hikayeleri",
    unitId: "muziksel-tasarim",
    title: "Türkülerin yaşanmış hikâyeleri",
    summary:
      "Türkü sözleri bir olay, kişi, yer ya da yaşantıdan izler taşır. Hikâyeyi araştırmak, bağlamı koruyarak yorumlamayı ve canlandırmayı sağlar.",
    analysis:
      "Hikâyenin hangi kısmı kaynakta doğrulanıyor, hangi kısmı senin yorumun?",
    keyPoints: [
      "Sözleri ve yöre bilgisini oku.",
      "Bilinen bilgiyle yorumu birbirinden ayır.",
      "Olayı bağlamından koparmadan anlat.",
      "Grupça kısa ve saygılı bir gösteri hazırla.",
    ],
    listeningIds: ["kizilciklar"],
  },
];

export const listeningWorks: ListeningWork[] = [
  {
    id: "istiklal-marsi",
    title: "İstiklal Marşı",
    composer: "Mehmet Âkif Ersoy · Osman Zeki Üngör",
    note: "Marş türü, birlikte söyleyiş ve güçlü vuruşlar.",
    url: "https://www.youtube.com/watch?v=Y75Km7dlt94",
  },
  {
    id: "kizilciklar",
    title: "Kızılcıklar Oldu Mu",
    composer: "Keşan yöresi · türkü",
    note: "İki vuruşlu aksak ölçü ve ritim eşliği çalışması.",
    url: "https://www.youtube.com/watch?v=5RHmmVWJgXA",
  },
  {
    id: "nehir-kar",
    title: "Neva Kâr",
    composer: "Itrî",
    note: "Türk sanat müziğinde makam ve usul yapısı.",
    url: "https://www.youtube.com/watch?v=H0w-GNXCKCc",
  },
  {
    id: "mozart-40",
    title: "40. Senfoni",
    composer: "W. A. Mozart",
    note: "Minör tonallik, doku ve orkestra grupları.",
    url: "https://www.youtube.com/watch?v=0sGqkMU-mGQ",
  },
  {
    id: "bach-brandenburg",
    title: "3. Brandenburg Konçertosu",
    composer: "J. S. Bach",
    note: "Çokseslilik ve oda müziği dokusu.",
    url: "https://www.youtube.com/watch?v=qr0f6t2UbOo",
  },
];

export type QuizQuestion = {
  id: string;
  unit: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    unit: "Müzik Dili",
    question: "İki vuruşlu aksak ölçüyü hangi özellik ayırt eder?",
    options: ["Eşit olmayan alt gruplar", "Her zaman aynı tempo", "Sadece sözlü olması"],
    answerIndex: 0,
    explanation: "Aksak ölçüde vuruşlar uzun-kısa gibi eşit olmayan gruplara ayrılır.",
  },
  {
    id: "q2",
    unit: "Müzik Dili",
    question: "Nota süresi neyi bildirir?",
    options: ["Çalgının adını", "Sesin uzunluğunu", "Eserin bestecisini"],
    answerIndex: 1,
    explanation: "Nota süresi, sesin ne kadar devam ettiğini gösterir; sus ise sessizliği.",
  },
  {
    id: "q3",
    unit: "Müzik Dili",
    question: "Majör ve minör yapıyı ne belirler?",
    options: ["Dizinin aralık düzeni", "Salonun büyüklüğü", "Dinleyici sayısı"],
    answerIndex: 0,
    explanation: "Majör ve minör diziler aralıkların sıralanışıyla ayrılır.",
  },
  {
    id: "q4",
    unit: "Müzik Kültürü",
    question: "Bir eseri çözümlerken hangi öğelere birlikte kulak verilir?",
    options: ["Yalnızca ses yüksekliği", "Çalgı, ritim ve doku", "Sadece sözler"],
    answerIndex: 1,
    explanation: "Çözümleme; çalgı, ritim, doku ve söyleyişin birlikte dinlenmesiyle yapılır.",
  },
  {
    id: "q5",
    unit: "Müzik Kültürü",
    question: "Şehirdeki bir müzik etkinliğini gözlemlerken ne kaydedilir?",
    options: ["Tür, yer ve tarih", "Sadece bilet rengi", "Yalnızca etkinliğin adı"],
    answerIndex: 0,
    explanation: "Etkinliğin türü, yeri, tarihi ve topluluğu gözlem notunun temelidir.",
  },
  {
    id: "q6",
    unit: "Müziksel Tasarım",
    question: "Ritim eşliği esere nasıl uyarlanır?",
    options: ["Rastgele hızlanarak", "Ölçü ve vuruşlara göre", "Yalnızca en yüksek sesle"],
    answerIndex: 1,
    explanation: "Eşlik, eserin ölçüsüne ve vuruş düzenine göre kurulur; sonra uyum kontrol edilir.",
  },
  {
    id: "q7",
    unit: "Müzik Kültürü",
    question: "Türk halk müziği ile sanat müziğini ayıran temel özellik hangisidir?",
    options: ["Halk müziğinin yöre ve sözlü geleneğe dayanması", "Sanat müziğinin çalgısız olması", "Halk müziğinin notayla yazılmaması"],
    answerIndex: 0,
    explanation: "Halk müziği yöre, söz ve sözlü gelenekle; sanat müziği makam, usul ve güfteyle tanımlanır.",
  },
  {
    id: "q8",
    unit: "Müziksel Tasarım",
    question: "Türkü hikâyesini canlandırırken ne korunur?",
    options: ["Hikâyenin bağlamı", "Kaynaksız ayrıntılar", "Yalnızca ezginin hızı"],
    answerIndex: 0,
    explanation: "Canlandırma, türkünün bağlamına ve doğrulanabilir bilgisine bağlı kalmalıdır.",
  },
];

export function getTopic(id: string): Topic | undefined {
  return topics.find((topic) => topic.id === id);
}

export function getTopicsByUnit(unitId: string): Topic[] {
  return topics.filter((topic) => topic.unitId === unitId);
}

export function getWork(id: string): ListeningWork | undefined {
  return listeningWorks.find((work) => work.id === id);
}

export function getUnit(id: string): Unit | undefined {
  return units.find((unit) => unit.id === id);
}
