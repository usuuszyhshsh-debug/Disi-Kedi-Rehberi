import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { analyzeSymptom, type SymptomAnalysis } from "./src/core/analyzeSymptom";

const SAMPLE = "Kedim çok miyavlıyor.";

export default function App() {
  const [symptom, setSymptom] = useState("");
  const [analysis, setAnalysis] = useState<SymptomAnalysis | null>(null);

  function handleAnalyze() {
    const trimmed = symptom.trim();
    if (!trimmed) {
      setAnalysis({
        matched: null,
        urgency: "routine",
        heading: "Önce bir belirti yazın",
        message: "Örneğin: Kedim geceleri çok miyavlıyor veya kum kabına sık gidiyor.",
        possibleCauses: [],
        questions: [],
        isEmergency: false,
      });
      return;
    }
    setAnalysis(analyzeSymptom(trimmed));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F7F2" />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.eyebrow}>DİŞİ KEDİLERE ÖZEL</Text>
          <Text style={styles.title}>Dişi Kedi Rehberi</Text>
          <Text style={styles.subtitle}>
            Belirtileri güvenilir veteriner bilgileriyle değerlendirmeye yardımcı olur.
          </Text>
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Önemli</Text>
          <Text style={styles.noticeText}>
            Bu uygulama veteriner muayenesinin veya tanının yerine geçmez. Acil belirtilerde uygulamadan yanıt beklemeyin.
          </Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>Kedinizde ne gözlemliyorsunuz?</Text>
          <Text style={styles.helper}>
            Belirtiyi kendi cümlelerinizle yazın. Örneğin: “Kedim son iki gecedir çok miyavlıyor.”
          </Text>
          <TextInput
            value={symptom}
            onChangeText={setSymptom}
            placeholder="Belirtiyi buraya yazın..."
            placeholderTextColor="#7B8178"
            multiline
            textAlignVertical="top"
            style={styles.input}
            accessibilityLabel="Kedinin belirtisini yazın"
          />
          <Pressable style={styles.primaryButton} onPress={handleAnalyze} accessibilityRole="button">
            <Text style={styles.primaryButtonText}>Belirtiyi değerlendir</Text>
          </Pressable>
          <Pressable
            style={styles.sampleButton}
            onPress={() => {
              setSymptom(SAMPLE);
              setAnalysis(analyzeSymptom(SAMPLE));
            }}
            accessibilityRole="button"
          >
            <Text style={styles.sampleButtonText}>Örnek: Çok miyavlıyor</Text>
          </Pressable>
        </View>

        {analysis ? (
          <View style={styles.resultPanel}>
            <View
              style={[
                styles.urgencyBar,
                analysis.urgency === "emergency"
                  ? styles.emergencyBar
                  : analysis.urgency === "same_day"
                    ? styles.sameDayBar
                    : styles.routineBar,
              ]}
            />
            <Text style={styles.resultEyebrow}>DEĞERLENDİRME</Text>
            <Text style={styles.resultTitle}>{analysis.heading}</Text>
            <Text style={styles.resultText}>{analysis.message}</Text>

            {analysis.possibleCauses.length > 0 ? (
              <>
                <Text style={styles.subheading}>Olası nedenler</Text>
                {analysis.possibleCauses.map((cause) => (
                  <Text key={cause} style={styles.listItem}>• {cause}</Text>
                ))}
              </>
            ) : null}

            {analysis.questions.length > 0 ? (
              <>
                <Text style={styles.subheading}>Ayırmamıza yardımcı olacak sorular</Text>
                {analysis.questions.map((question, index) => (
                  <Text key={question} style={styles.questionItem}>
                    {index + 1}. {question}
                  </Text>
                ))}
              </>
            ) : null}

            <Text style={styles.disclaimer}>
              Olası nedenler kesin tanı değildir. İlaç veya doz önerisi için bu uygulamayı kullanmayın.
            </Text>
          </View>
        ) : null}

        <Text style={styles.footer}>
          İlk sürüm • Çevrimdışı başlangıç bilgi tabanı • İçerik veteriner kaynaklarıyla genişletilecek
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F6F7F2" },
  container: { padding: 20, paddingBottom: 36, gap: 16 },
  header: { paddingTop: 18, gap: 7 },
  eyebrow: { color: "#52745E", fontSize: 11, fontWeight: "800", letterSpacing: 1.5 },
  title: { color: "#1F3026", fontSize: 30, fontWeight: "800" },
  subtitle: { color: "#58645B", fontSize: 15, lineHeight: 22 },
  notice: { backgroundColor: "#FFF5E7", borderColor: "#E8D6B7", borderWidth: 1, borderRadius: 14, padding: 14, gap: 5 },
  noticeTitle: { color: "#79551B", fontWeight: "800" },
  noticeText: { color: "#66553B", fontSize: 13, lineHeight: 19 },
  panel: { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 16, gap: 12, borderWidth: 1, borderColor: "#E5E9E1" },
  sectionTitle: { color: "#24382A", fontSize: 18, fontWeight: "800" },
  helper: { color: "#68736A", fontSize: 13, lineHeight: 19 },
  input: { minHeight: 112, borderWidth: 1, borderColor: "#D7DED5", backgroundColor: "#FBFCFA", borderRadius: 12, padding: 13, color: "#26372C", fontSize: 15 },
  primaryButton: { backgroundColor: "#426C52", borderRadius: 12, padding: 15, alignItems: "center" },
  primaryButtonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
  sampleButton: { padding: 11, alignItems: "center" },
  sampleButtonText: { color: "#426C52", fontWeight: "700", fontSize: 14 },
  resultPanel: { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 16, gap: 10, borderWidth: 1, borderColor: "#E5E9E1", overflow: "hidden" },
  urgencyBar: { height: 5, borderRadius: 4, marginHorizontal: -16, marginTop: -16, marginBottom: 7 },
  emergencyBar: { backgroundColor: "#B42318" },
  sameDayBar: { backgroundColor: "#C17A18" },
  routineBar: { backgroundColor: "#548363" },
  resultEyebrow: { color: "#758076", fontWeight: "800", fontSize: 10, letterSpacing: 1.2 },
  resultTitle: { color: "#24382A", fontWeight: "800", fontSize: 20 },
  resultText: { color: "#4E5C52", fontSize: 14, lineHeight: 21 },
  subheading: { color: "#2C4634", fontSize: 15, fontWeight: "800", marginTop: 7 },
  listItem: { color: "#4E5C52", fontSize: 14, lineHeight: 20 },
  questionItem: { color: "#4E5C52", fontSize: 14, lineHeight: 20 },
  disclaimer: { color: "#7B5A28", backgroundColor: "#FFF7E9", borderRadius: 10, padding: 11, fontSize: 12, lineHeight: 18, marginTop: 5 },
  footer: { color: "#7D857D", fontSize: 11, textAlign: "center", lineHeight: 17, marginTop: 3 },
});