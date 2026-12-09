import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { Linking, TouchableOpacity, ScrollView, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getTopic, getUnit, getWork, topics } from "@/lib/muzik-data";

async function openWork(url: string) {
  try {
    await WebBrowser.openBrowserAsync(url);
  } catch {
    await Linking.openURL(url);
  }
}

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const topic = getTopic(id ?? "");
  const unit = topic ? getUnit(topic.unitId) : undefined;

  if (!topic) {
    return (
      <ScreenContainer>
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-lg font-semibold text-foreground">Konu bulunamadı</Text>
          <TouchableOpacity className="mt-4 rounded-full bg-primary px-5 py-2" onPress={() => router.back()}>
            <Text className="font-semibold text-background">Geri dön</Text>
          </TouchableOpacity>
        </View>
      </ScreenContainer>
    );
  }

  const works = topic.listeningIds.map((workId) => getWork(workId)).filter((work) => work !== undefined);
  const index = topics.findIndex((item) => item.id === topic.id);
  const previous = index > 0 ? topics[index - 1] : undefined;
  const next = index >= 0 && index < topics.length - 1 ? topics[index + 1] : undefined;

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between px-5 pt-3">
          <TouchableOpacity
            className="h-10 w-10 items-center justify-center rounded-full border border-border"
            onPress={() => router.back()}
          >
            <IconSymbol name="chevron.left" size={20} color="#241D17" />
          </TouchableOpacity>
          <Text className="text-xs font-semibold uppercase tracking-widest text-sky">
            {unit ? `${unit.order} · ${unit.title}` : "Konu"}
          </Text>
        </View>

        <View className="px-5 pt-4">
          <Text className="text-[28px] font-bold leading-tight text-foreground">{topic.title}</Text>

          <View className="mt-4 rounded-2xl border border-border bg-surface p-4">
            <Text className="text-xs font-semibold uppercase tracking-wider text-primary">Özet</Text>
            <Text className="mt-2 text-[15px] leading-relaxed text-foreground">{topic.summary}</Text>
          </View>

          <Text className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted">Öne çıkan noktalar</Text>
          <View className="mt-2 gap-2">
            {topic.keyPoints.map((point) => (
              <View key={point} className="flex-row gap-2">
                <View className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary" />
                <Text className="flex-1 text-[15px] leading-relaxed text-foreground">{point}</Text>
              </View>
            ))}
          </View>

          <View className="mt-6 rounded-2xl border border-sky p-4">
            <Text className="text-xs font-semibold uppercase tracking-wider text-sky">Analiz sorusu</Text>
            <Text className="mt-2 text-[15px] leading-relaxed text-foreground">{topic.analysis}</Text>
            <Text className="mt-3 text-xs text-muted">
              Cevabını defterine yaz, sonra sınıfta paylaş.
            </Text>
          </View>

          {works.length > 0 ? (
            <View className="mt-6">
              <Text className="text-sm font-semibold uppercase tracking-wider text-muted">Dinleme örnekleri</Text>
              <View className="mt-2 gap-3">
                {works.map((work) => (
                  <TouchableOpacity
                    key={work.id}
                    className="flex-row items-center gap-3 rounded-2xl border border-border bg-surface p-4 active:opacity-70"
                    onPress={() => openWork(work.url)}
                  >
                    <View className="h-11 w-11 items-center justify-center rounded-full bg-primary">
                      <IconSymbol name="music.note" size={20} color="#FBF6EF" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-[15px] font-semibold text-foreground">{work.title}</Text>
                      <Text className="text-xs text-muted">{work.composer}</Text>
                      <Text className="mt-1 text-xs text-muted">{work.note}</Text>
                    </View>
                    <IconSymbol name="chevron.right" size={18} color="#6E6157" />
                  </TouchableOpacity>
                ))}
              </View>
              <Text className="mt-2 text-xs text-muted">
                Bağlantılar YouTube’da açılır; internet bağlantısı gerekir.
              </Text>
            </View>
          ) : null}

          <View className="mt-7 flex-row gap-3">
            {previous ? (
              <TouchableOpacity
                className="flex-1 rounded-2xl border border-border p-3 active:opacity-70"
                onPress={() => router.replace(`/konu/${previous.id}`)}
              >
                <Text className="text-[11px] uppercase tracking-wider text-muted">Önceki</Text>
                <Text className="mt-1 text-sm font-semibold text-foreground" numberOfLines={2}>
                  {previous.title}
                </Text>
              </TouchableOpacity>
            ) : null}
            {next ? (
              <TouchableOpacity
                className="flex-1 rounded-2xl border border-border p-3 active:opacity-70"
                onPress={() => router.replace(`/konu/${next.id}`)}
              >
                <Text className="text-[11px] uppercase tracking-wider text-muted">Sonraki</Text>
                <Text className="mt-1 text-sm font-semibold text-foreground" numberOfLines={2}>
                  {next.title}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
