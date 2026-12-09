import * as WebBrowser from "expo-web-browser";
import { Linking, TouchableOpacity, ScrollView, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { listeningWorks } from "@/lib/muzik-data";

async function openWork(url: string) {
  try {
    await WebBrowser.openBrowserAsync(url);
  } catch {
    await Linking.openURL(url);
  }
}

export default function ListeningScreen() {
  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4">
          <Text className="text-xs font-semibold uppercase tracking-widest text-sky">Dinleme kitaplığı</Text>
          <Text className="mt-2 text-[30px] font-bold leading-tight text-foreground">
            Kulak ver,{"\n"}sonra çözümle
          </Text>
          <Text className="mt-2 text-sm leading-relaxed text-muted">
            Her kaydı dinlerken çalgıları, ritmi ve dokuyu ayrı ayrı not et. Kayıtlar yeni sekmede açılır.
          </Text>

          <View className="mt-5 gap-3">
            {listeningWorks.map((work, index) => (
              <TouchableOpacity
                key={work.id}
                className="rounded-2xl border border-border bg-surface p-4 active:opacity-70"
                onPress={() => openWork(work.url)}
              >
                <View className="flex-row items-center gap-3">
                  <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primary">
                    <Text className="text-base font-bold text-background">{index + 1}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">{work.title}</Text>
                    <Text className="text-xs text-muted">{work.composer}</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={18} color="#6E6157" />
                </View>
                <Text className="mt-3 text-sm leading-relaxed text-muted">{work.note}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View className="mt-6 rounded-2xl border border-border p-4">
            <Text className="text-sm font-semibold text-foreground">Dinleme notu şablonu</Text>
            <Text className="mt-2 text-sm leading-relaxed text-muted">
              1. Çalgılar: {"\n"}2. Tempo ve ritim: {"\n"}3. Doku (tek sesli / çok sesli): {"\n"}4. Duygu ve
              çağrışım: {"\n"}5. Aklımda kalan ezgi:
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
