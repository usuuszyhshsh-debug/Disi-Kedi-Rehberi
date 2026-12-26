import {
  emergencyKeywords,
  emergencyMessage,
  symptomKnowledge,
  type SymptomKnowledge,
  type Urgency,
} from "../data/femaleCatKnowledge";

export type SymptomAnalysis = {
  matched: SymptomKnowledge | null;
  urgency: Urgency;
  heading: string;
  message: string;
  possibleCauses: string[];
  questions: string[];
  isEmergency: boolean;
};

function normalizeTurkish(value: string): string {
  return value
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function analyzeSymptom(input: string): SymptomAnalysis {
  const normalized = normalizeTurkish(input);

  const emergencyMatch = emergencyKeywords.some((keyword) =>
    normalized.includes(normalizeTurkish(keyword)),
  );

  if (emergencyMatch) {
    return {
      matched: null,
      urgency: "emergency",
      heading: "Acil değerlendirme gerekiyor",
      message: emergencyMessage,
      possibleCauses: [],
      questions: [],
      isEmergency: true,
    };
  }

  const ranked = symptomKnowledge
    .map((item) => ({
      item,
      score: item.keywords.reduce(
        (score, keyword) =>
          normalized.includes(normalizeTurkish(keyword)) ? score + 1 : score,
        0,
      ),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const matched = ranked[0]?.item ?? null;

  if (!matched) {
    return {
      matched: null,
      urgency: "routine",
      heading: "Belirtiyi biraz daha açıklayın",
      message:
        "Bu ifadeyi mevcut başlangıç bilgi tabanındaki belirtilerle güvenilir biçimde eşleştiremedim. Belirtinin ne zaman başladığını, ne sıklıkta olduğunu ve kedinizin genel durumunu yazın. Ani kötüleşme veya acil uyarı işaretleri varsa yanıt beklemeden veteriner desteği alın.",
      possibleCauses: [],
      questions: [
        "Kediniz kaç yaşında?",
        "Kısırlaştırıldı mı?",
        "Belirti ne zaman başladı?",
        "İştahı, su içmesi ve tuvaleti normal mi?",
        "Başka hangi değişiklikleri fark ettiniz?",
      ],
      isEmergency: false,
    };
  }

  const headings: Record<Urgency, string> = {
    emergency: "Acil değerlendirme gerekiyor",
    same_day: "Veterinerle gecikmeden görüşün",
    routine: "Olası nedenleri birlikte değerlendirelim",
  };

  return {
    matched,
    urgency: matched.urgency,
    heading: headings[matched.urgency],
    message: matched.note,
    possibleCauses: matched.possibleCauses,
    questions: matched.questions,
    isEmergency: false,
  };
}
