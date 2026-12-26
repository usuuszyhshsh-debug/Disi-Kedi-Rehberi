export type Urgency = "emergency" | "same_day" | "routine";

export type SymptomKnowledge = {
  id: string;
  title: string;
  keywords: string[];
  possibleCauses: string[];
  questions: string[];
  urgency: Urgency;
  note: string;
};

export const emergencyKeywords = [
  "nefes alamiyor",
  "nefes almakta zorlaniyor",
  "nefes darligi",
  "bayildi",
  "bilinc kaybi",
  "nobet",
  "siddetli kanama",
  "durmayan kanama",
  "idrar yapamiyor",
  "hic idrar yapamiyor",
  "zehir yedi",
  "zehirlenme",
  "cok siddetli agri",
  "dogumda sikisma",
];

export const symptomKnowledge: SymptomKnowledge[] = [
  {
    id: "excessive-vocalization",
    title: "Aşırı miyavlama",
    keywords: ["cok miyavliyor", "surekli miyavliyor", "asiri miyavlama", "gece miyavliyor", "bagiriyor", "surekli ses cikariyor"],
    possibleCauses: [
      "Kısırlaştırılmamış kedide kızgınlık dönemi",
      "İlgi, oyun, yiyecek veya çevresel ihtiyaç",
      "Evdeki değişikliklere bağlı stres veya huzursuzluk",
      "Ağrı ya da başka bir sağlık sorunu",
      "İdrar yolu rahatsızlığı; özellikle tuvalet davranışı da değiştiyse",
      "İleri yaştaki kedilerde tiroid, tansiyon, duyusal veya bilişsel değişiklikler",
    ],
    questions: [
      "Kediniz kaç yaşında?",
      "Kısırlaştırıldı mı?",
      "Miyavlama ne zaman başladı; aniden mi arttı?",
      "Gece mi, gündüz mü, yoksa belirli bir durumda mı miyavlıyor?",
      "Yerde yuvarlanma, sürtünme ve kuyruğu yana çekme gibi kızgınlık belirtileri var mı?",
      "İştahı, su içmesi ve tuvalet alışkanlığı değişti mi?",
      "Hareket ederken veya dokunulduğunda ağrı belirtisi gösteriyor mu?",
    ],
    urgency: "routine",
    note: "Miyavlama tek başına tanı koydurmaz. Yeni başlayan belirgin seslenme artışı, özellikle başka davranış veya sağlık değişiklikleriyle birlikteyse veteriner değerlendirmesi gerektirir.",
  },
  {
    id: "urinary-changes",
    title: "İdrar ve kum kabı değişiklikleri",
    keywords: ["sik idrara cikiyor", "kum kabina sik gidiyor", "idrarinda kan var", "idrar yaparken zorlaniyor", "kum kabinda miyavliyor", "az idrar yapiyor"],
    possibleCauses: [
      "Alt idrar yolu hastalığı veya mesane iltihabı",
      "İdrar yolu enfeksiyonu",
      "Mesane taşı veya kristaller",
      "Stresle ilişkili idrar yolu belirtileri",
    ],
    questions: [
      "İdrar çıkarabiliyor mu, yoksa ıkınıp hiç çıkaramıyor mu?",
      "İdrar miktarı veya rengi değişti mi?",
      "Kum kabına normalden sık gidiyor mu?",
      "İştah, enerji veya su tüketimi değişti mi?",
    ],
    urgency: "same_day",
    note: "Ikınma, sık tuvalete gitme veya kanlı idrar gecikmeden veteriner değerlendirmesi gerektirir. Hiç idrar çıkaramama acildir.",
  },
  {
    id: "reproductive-discharge",
    title: "Vajinal akıntı veya üreme sistemi belirtisi",
    keywords: ["vajinal akinti", "vulvadan akinti", "kotu kokulu akinti", "rahim iltihabi", "karni sis", "kisirlastirilmamis akinti"],
    possibleCauses: [
      "Rahim veya üreme yolu enfeksiyonu",
      "Kısırlaştırılmamış kedide pyometra (rahim iltihabı)",
      "Gebelik veya doğum sonrası komplikasyon",
    ],
    questions: [
      "Kediniz kısırlaştırıldı mı?",
      "Yakın zamanda kızgınlık, çiftleşme, gebelik veya doğum oldu mu?",
      "Akıntının rengi veya kokusu değişti mi?",
      "Halsizlik, kusma, iştahsızlık veya aşırı su içme var mı?",
    ],
    urgency: "same_day",
    note: "Kısırlaştırılmamış kedide akıntı, halsizlik, kusma veya karın büyümesi pyometra gibi ciddi durumlarla ilişkili olabilir. Aynı gün veterinerle görüşün; belirgin kötüleşmede acile gidin. Akıntı olmaması pyometrayı dışlamaz.",
  },
  {
    id: "appetite-loss",
    title: "İştah azalması veya yemeyi reddetme",
    keywords: ["istahi yok", "yemek yemiyor", "mama yemiyor", "yemeyi reddediyor", "az yiyor"],
    possibleCauses: [
      "Ağız veya diş ağrısı",
      "Bulantı veya sindirim sistemi sorunu",
      "Enfeksiyon, ağrı veya başka sistemik hastalık",
      "Stres veya çevresel değişiklik",
    ],
    questions: [
      "En son ne zaman normal miktarda yemek yedi?",
      "Su içiyor mu?",
      "Kusma, ishal, salya veya ağız kokusu var mı?",
      "Halsiz mi veya saklanıyor mu?",
    ],
    urgency: "same_day",
    note: "Özellikle yavru, yaşlı veya başka hastalığı olan kedilerde iştahsızlığı bekletmeyin. Yemeyi reddetme sürüyorsa veterinerle aynı gün görüşün.",
  },
  {
    id: "vomiting",
    title: "Kusma",
    keywords: ["kusuyor", "kustu", "surekli kusma", "kusma"],
    possibleCauses: [
      "Beslenme değişikliği veya mide-bağırsak rahatsızlığı",
      "Tüy yumağı",
      "Parazit veya enfeksiyon",
      "Yabancı cisim veya toksik madde maruziyeti",
      "Böbrek, karaciğer veya başka sistemik hastalık",
    ],
    questions: [
      "Kaç kez kustu ve ne zamandır sürüyor?",
      "Su tutabiliyor mu?",
      "İştahı ve enerjisi nasıl?",
      "İshal, karın ağrısı veya yabancı madde/bitki/ilaç erişimi olabilir mi?",
    ],
    urgency: "same_day",
    note: "Tekrarlayan kusma, su tutamama, kan, belirgin halsizlik veya zehirlenme şüphesi acil veteriner değerlendirmesi gerektirir.",
  },
];

export const emergencyMessage =
  "Acil uyarı: Anlattığınız belirti acil bir durumla ilişkili olabilir. Uygulama tanı koyamaz. Şimdi en yakın açık veteriner kliniğiyle veya acil veteriner hizmetiyle iletişime geçin. Evde ilaç vermeyin ve kusturmaya çalışmayın.";
