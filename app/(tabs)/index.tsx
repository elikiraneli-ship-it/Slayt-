import { Link } from "expo-router";
import { TouchableOpacity, ScrollView, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getTopicsByUnit, listeningWorks, topics, units } from "@/lib/muzik-data";

export default function HomeScreen() {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-semibold uppercase tracking-widest text-sky">9-B · Müzik dersi</Text>
            <View className="rounded-full bg-surface px-3 py-1">
              <Text className="text-xs font-semibold text-muted">MEB 9. sınıf</Text>
            </View>
          </View>

          <Text className="mt-3 text-[34px] font-bold leading-tight text-foreground">
            9-B sınıfına{"\n"}hoş geldiniz
          </Text>
          <Text className="mt-2 text-base text-muted">Ali Hoca · Müziğin temel öğeleri</Text>

          <View className="mt-5 rounded-3xl bg-primary p-5">
            <Text className="text-sm font-semibold text-background/80">Bu dönem birlikte</Text>
            <Text className="mt-1 text-2xl font-bold text-background">3 temayı dinleyerek öğreneceğiz</Text>
            <View className="mt-4 flex-row gap-4">
              <View className="flex-1">
                <Text className="text-2xl font-bold text-background">{topics.length}</Text>
                <Text className="text-xs text-background/80">konu başlığı</Text>
              </View>
              <View className="flex-1">
                <Text className="text-2xl font-bold text-background">{listeningWorks.length}</Text>
                <Text className="text-xs text-background/80">dinleme eseri</Text>
              </View>
              <View className="flex-1">
                <Text className="text-2xl font-bold text-background">8</Text>
                <Text className="text-xs text-background/80">sınav sorusu</Text>
              </View>
            </View>
          </View>

          {units.map((unit) => {
            const unitTopics = getTopicsByUnit(unit.id);
            return (
              <View key={unit.id} className="mt-7">
                <View className="flex-row items-center gap-3">
                  <View className="h-9 w-9 items-center justify-center rounded-full border border-border bg-surface">
                    <Text className="text-sm font-bold text-primary">{unit.order}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-foreground">{unit.title}</Text>
                    <Text className="text-xs text-muted">{unit.subtitle}</Text>
                  </View>
                </View>

                <Text className="mt-2 text-sm leading-relaxed text-muted">{unit.goal}</Text>

                <View className="mt-3 overflow-hidden rounded-2xl border border-border bg-surface">
                  {unitTopics.map((topic, index) => (
                    <Link key={topic.id} href={`/konu/${topic.id}`} asChild>
                      <TouchableOpacity
                        className="flex-row items-center gap-3 px-4 py-3 active:opacity-70"
                        style={index > 0 ? { borderTopWidth: 1, borderTopColor: "#E4D6C4" } : undefined}
                      >
                        <View className="flex-1">
                          <Text className="text-[15px] font-semibold text-foreground">{topic.title}</Text>
                          <Text className="mt-0.5 text-xs text-muted" numberOfLines={1}>
                            Özet · analiz sorusu · dinleme
                          </Text>
                        </View>
                        <IconSymbol name="chevron.right" size={20} color="#6E6157" />
                      </TouchableOpacity>
                    </Link>
                  ))}
                </View>
              </View>
            );
          })}

          <View className="mt-7 rounded-2xl border border-border p-4">
            <View className="flex-row items-center gap-2">
              <IconSymbol name="sparkles" size={18} color="#2F6F8F" />
              <Text className="text-sm font-semibold text-foreground">Nasıl çalışmalısın?</Text>
            </View>
            <Text className="mt-2 text-sm leading-relaxed text-muted">
              Önce konu özetini oku, sonra analiz sorusunu kendi cümlelerinle yanıtla. En son dinleme
              kaydını açıp duyduklarını özetle karşılaştır.
            </Text>
          </View>

          <Text className="mt-6 text-center text-xs text-muted">
            İçerik, MEB 9. sınıf müzik öğretim programı temel alınarak hazırlandı.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
