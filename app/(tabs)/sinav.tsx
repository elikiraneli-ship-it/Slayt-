import { useMemo, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { quizQuestions } from "@/lib/muzik-data";

const LETTERS = ["A", "B", "C", "D"];

export default function QuizScreen() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[step];
  const total = quizQuestions.length;
  const progress = useMemo(() => (finished ? 1 : step / total), [finished, step, total]);

  function choose(index: number) {
    if (selected !== null) return;
    setSelected(index);
    if (index === question.answerIndex) {
      setScore((current) => current + 1);
    }
  }

  function nextQuestion() {
    if (step + 1 >= total) {
      setFinished(true);
      return;
    }
    setStep((current) => current + 1);
    setSelected(null);
  }

  function restart() {
    setStep(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const ratio = score / total;
    const message =
      ratio >= 0.85
        ? "Temaları iyi kavradın. Dinleme notlarını da tamamlayabilirsin."
        : ratio >= 0.5
          ? "Temeller yerinde. Yanlış yaptığın konuların özetini tekrar oku."
          : "Konu özetlerine dönüp dinleme örneklerini yeniden çalışmak iyi olur.";

    return (
      <ScreenContainer>
        <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
          <View className="flex-1 px-5 pt-6">
            <Text className="text-xs font-semibold uppercase tracking-widest text-sky">Sonuç</Text>
            <Text className="mt-3 text-[30px] font-bold leading-tight text-foreground">
              {score} / {total} doğru
            </Text>
            <Text className="mt-2 text-base leading-relaxed text-muted">{message}</Text>

            <View className="mt-6 rounded-3xl bg-primary p-5">
              <Text className="text-sm text-background/80">Başarı oranı</Text>
              <Text className="mt-1 text-4xl font-bold text-background">{Math.round(ratio * 100)}%</Text>
            </View>

            <Text className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">Cevap anahtarı</Text>
            <View className="mt-2 gap-2">
              {quizQuestions.map((item, index) => (
                <View key={item.id} className="rounded-2xl border border-border bg-surface p-3">
                  <Text className="text-xs font-semibold text-primary">{item.unit}</Text>
                  <Text className="mt-1 text-sm text-foreground">{item.question}</Text>
                  <Text className="mt-1 text-xs text-muted">
                    Doğru cevap: {LETTERS[item.answerIndex]} · {item.options[item.answerIndex]}
                  </Text>
                  <Text className="mt-1 text-xs text-muted">{item.explanation}</Text>
                  <Text className="mt-1 text-xs text-muted">Soru {index + 1}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              className="mt-6 flex-row items-center justify-center gap-2 rounded-full bg-primary py-3"
              onPress={restart}
            >
              <IconSymbol name="arrow.counterclockwise" size={18} color="#FBF6EF" />
              <Text className="font-semibold text-background">Yeniden çöz</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-semibold uppercase tracking-widest text-sky">Mini sınav</Text>
            <Text className="text-xs font-semibold text-muted">
              {step + 1} / {total}
            </Text>
          </View>

          <View className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface">
            <View className="h-full rounded-full bg-primary" style={{ width: `${Math.round(progress * 100)}%` }} />
          </View>

          <Text className="mt-5 text-xs font-semibold uppercase tracking-wider text-primary">{question.unit}</Text>
          <Text className="mt-2 text-[24px] font-bold leading-snug text-foreground">{question.question}</Text>

          <View className="mt-5 gap-3">
            {question.options.map((option, index) => {
              const isCorrect = index === question.answerIndex;
              const isChosen = index === selected;
              const revealed = selected !== null;
              const background = revealed && isCorrect ? "#3F7D4E" : revealed && isChosen ? "#B03A2E" : "#F3E9DC";
              const textColor = revealed && (isCorrect || isChosen) ? "#FFFFFF" : "#241D17";

              return (
                <TouchableOpacity
                  key={option}
                  className="flex-row items-center gap-3 rounded-2xl border border-border px-4 py-3"
                  style={{ backgroundColor: background }}
                  onPress={() => choose(index)}
                >
                  <View className="h-8 w-8 items-center justify-center rounded-full border border-border bg-background">
                    <Text className="text-xs font-bold text-foreground">{LETTERS[index]}</Text>
                  </View>
                  <Text className="flex-1 text-[15px] font-medium" style={{ color: textColor }}>
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {selected !== null ? (
            <View className="mt-5 rounded-2xl border border-border p-4">
              <Text className="text-sm font-semibold text-foreground">
                {selected === question.answerIndex ? "Doğru cevap" : "Doğru cevap işaretlendi"}
              </Text>
              <Text className="mt-1 text-sm leading-relaxed text-muted">{question.explanation}</Text>
              <TouchableOpacity className="mt-4 rounded-full bg-primary py-3" onPress={nextQuestion}>
                <Text className="text-center font-semibold text-background">
                  {step + 1 >= total ? "Sonucu gör" : "Sonraki soru"}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text className="mt-5 text-sm text-muted">Bir seçenek seç, açıklama hemen görünecek.</Text>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
