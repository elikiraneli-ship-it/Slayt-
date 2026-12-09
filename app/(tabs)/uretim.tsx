import * as DocumentPicker from "expo-document-picker";
import { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

type Workspace = "files" | "slides" | "site";
type UploadedFile = {
  id: string;
  name: string;
  size?: number;
  mimeType?: string;
  uri: string;
};
type Slide = { id: string; title: string; body: string; accent: string };

const FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "image/jpeg",
  "image/png",
];

const starterSlides: Slide[] = [
  { id: "1", title: "Projenize hoş geldiniz", body: "Dosyalarınızı yükleyin ve anlatınızı birlikte tasarlayın.", accent: "#2F6F8F" },
  { id: "2", title: "İçeriği sadeleştirin", body: "Başlık, metin ve görselleri seçerek düzenleyin.", accent: "#A9512F" },
  { id: "3", title: "Yayınlamaya hazırlayın", body: "Slaytlarınızı tıklanabilir bir web sayfasına dönüştürün.", accent: "#7C5A9E" },
];

function formatSize(size?: number) {
  if (!size) return "Boyut bilgisi yok";
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UretimScreen() {
  const colors = useColors();
  const [workspace, setWorkspace] = useState<Workspace>("files");
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [slides, setSlides] = useState<Slide[]>(starterSlides);
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [siteName, setSiteName] = useState("Benim sunum sitem");
  const [siteDescription, setSiteDescription] = useState("Ders, portfolyo veya etkinlik içeriklerinizi paylaşın.");
  const [published, setPublished] = useState(false);

  const currentSlide = slides[selectedSlide] ?? slides[0];
  const fileSummary = useMemo(() => {
    const images = files.filter((file) => file.mimeType?.startsWith("image/")).length;
    return `${files.length} dosya · ${images} görsel`;
  }, [files]);

  async function pickFiles() {
    const result = await DocumentPicker.getDocumentAsync({
      type: FILE_TYPES,
      multiple: true,
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;
    const selected = result.assets.map((asset, index) => ({
      id: `${asset.name}-${asset.size ?? index}-${Date.now()}`,
      name: asset.name,
      size: asset.size,
      mimeType: asset.mimeType,
      uri: asset.uri,
    }));
    setFiles((previous) => [...selected, ...previous]);
    setWorkspace("files");
  }

  function updateSlide(field: "title" | "body", value: string) {
    setSlides((previous) => previous.map((slide, index) => (index === selectedSlide ? { ...slide, [field]: value } : slide)));
  }

  function addSlide() {
    const next: Slide = {
      id: `${Date.now()}`,
      title: `Yeni slayt ${slides.length + 1}`,
      body: "Bu slayt için kısa bir açıklama yazın.",
      accent: ["#2F6F8F", "#A9512F", "#7C5A9E", "#3F8064"][slides.length % 4],
    };
    setSlides((previous) => [...previous, next]);
    setSelectedSlide(slides.length);
    setWorkspace("slides");
  }

  function deleteSlide() {
    if (slides.length === 1) {
      Alert.alert("Son slayt", "Çalışma alanında en az bir slayt kalmalı.");
      return;
    }
    setSlides((previous) => previous.filter((_, index) => index !== selectedSlide));
    setSelectedSlide(Math.max(0, selectedSlide - 1));
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.eyebrow, { color: colors.tint }]}>SLAYT ÇALIŞMA ALANI</Text>
            <Text style={[styles.title, { color: colors.text }]}>Fikrini yükle, düzenle, yayınla.</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>Sunum ve web sitesi hazırlamak için ihtiyacınız olan araçlar tek yerde.</Text>
          </View>
          <View style={[styles.statusDot, { backgroundColor: published ? "#3F8064" : colors.border }]} />
        </View>

        <View style={[styles.tabs, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {([
            ["files", "Dosyalar"],
            ["slides", "Slayt düzenle"],
            ["site", "Site oluştur"],
          ] as [Workspace, string][]).map(([key, label]) => (
            <Pressable key={key} onPress={() => setWorkspace(key)} style={[styles.tab, workspace === key && { backgroundColor: colors.primary }]}>
              <Text style={[styles.tabText, { color: workspace === key ? colors.background : colors.muted }]}>{label}</Text>
            </Pressable>
          ))}
        </View>

        {workspace === "files" && (
          <>
            <Pressable onPress={pickFiles} style={[styles.uploadCard, { borderColor: colors.tint, backgroundColor: colors.surface }]}>
              <View style={[styles.uploadIcon, { backgroundColor: colors.tint }]}><Text style={styles.uploadIconText}>↑</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cardTitle, { color: colors.text }]}>Dosya yükle</Text>
                <Text style={[styles.cardHint, { color: colors.muted }]}>PPTX, PPSX, Word, PDF, JPEG veya PNG seçin</Text>
              </View>
              <Text style={[styles.actionText, { color: colors.tint }]}>Seç</Text>
            </Pressable>

            <View style={styles.sectionHeading}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Yüklenenler</Text>
              <Text style={[styles.countText, { color: colors.muted }]}>{fileSummary}</Text>
            </View>
            {files.length === 0 ? (
              <View style={[styles.empty, { borderColor: colors.border }]}>
                <Text style={[styles.emptyTitle, { color: colors.text }]}>Henüz dosya yok</Text>
                <Text style={[styles.cardHint, { color: colors.muted }]}>Yüklediğiniz dosyalar burada listelenir; bir dosyayı slayt düzenleyicisine dönüştürebilirsiniz.</Text>
              </View>
            ) : files.map((file) => (
              <View key={file.id} style={[styles.fileRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.fileBadge, { backgroundColor: colors.primary }]}><Text style={styles.fileBadgeText}>{file.name.split(".").pop()?.toUpperCase().slice(0, 4)}</Text></View>
                <View style={{ flex: 1 }}><Text numberOfLines={1} style={[styles.fileName, { color: colors.text }]}>{file.name}</Text><Text style={[styles.cardHint, { color: colors.muted }]}>{formatSize(file.size)}</Text></View>
                <Pressable onPress={() => setWorkspace("slides")}><Text style={[styles.actionText, { color: colors.tint }]}>Aç</Text></Pressable>
              </View>
            ))}

            <View style={[styles.tip, { backgroundColor: colors.primary }]}>
              <Text style={styles.tipTitle}>Sonraki adım</Text>
              <Text style={styles.tipText}>Dosyalarınızı yükledikten sonra “Slayt düzenle” sekmesinden slaytları tıklayarak seçebilir ve metinlerini değiştirebilirsiniz.</Text>
            </View>
          </>
        )}

        {workspace === "slides" && (
          <>
            <View style={styles.sectionHeading}><Text style={[styles.sectionTitle, { color: colors.text }]}>Tıklanabilir slaytlar</Text><Pressable onPress={addSlide}><Text style={[styles.actionText, { color: colors.tint }]}>+ Slayt ekle</Text></Pressable></View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 14 }}>
              {slides.map((slide, index) => (
                <Pressable key={slide.id} onPress={() => setSelectedSlide(index)} style={[styles.thumbnail, { borderColor: index === selectedSlide ? colors.tint : colors.border, backgroundColor: colors.surface }]}>
                  <View style={[styles.thumbAccent, { backgroundColor: slide.accent }]} /><Text numberOfLines={2} style={[styles.thumbTitle, { color: colors.text }]}>{slide.title}</Text><Text style={[styles.thumbNumber, { color: colors.muted }]}>{index + 1}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <View style={[styles.stage, { backgroundColor: currentSlide.accent }]}>
              <Text style={styles.stageKicker}>SLAYT {selectedSlide + 1}</Text>
              <Text style={styles.stageTitle}>{currentSlide.title}</Text>
              <Text style={styles.stageBody}>{currentSlide.body}</Text>
              <View style={styles.stageButton}><Text style={styles.stageButtonText}>Tıklanabilir içerik</Text></View>
            </View>
            <View style={[styles.editorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.sectionHeading}><Text style={[styles.sectionTitle, { color: colors.text }]}>Seçili slaytı düzenle</Text><Pressable onPress={deleteSlide}><Text style={[styles.actionText, { color: "#B3483F" }]}>Sil</Text></Pressable></View>
              <Text style={[styles.inputLabel, { color: colors.muted }]}>Başlık</Text>
              <TextInput value={currentSlide.title} onChangeText={(value) => updateSlide("title", value)} style={[styles.input, { color: colors.text, borderColor: colors.border }]} placeholder="Slayt başlığı" placeholderTextColor={colors.muted} />
              <Text style={[styles.inputLabel, { color: colors.muted }]}>Açıklama</Text>
              <TextInput value={currentSlide.body} onChangeText={(value) => updateSlide("body", value)} multiline style={[styles.input, styles.multiline, { color: colors.text, borderColor: colors.border }]} placeholder="Slayt metni" placeholderTextColor={colors.muted} />
            </View>
          </>
        )}

        {workspace === "site" && (
          <>
            <View style={[styles.siteHero, { backgroundColor: colors.primary }]}><Text style={styles.siteKicker}>WEB SİTESİ OLUŞTURUCU</Text><Text style={styles.siteTitle}>{siteName || "Yeni web sitesi"}</Text><Text style={styles.siteDescription}>{siteDescription}</Text></View>
            <View style={[styles.editorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Site ayarları</Text>
              <Text style={[styles.inputLabel, { color: colors.muted }]}>Site adı</Text>
              <TextInput value={siteName} onChangeText={setSiteName} style={[styles.input, { color: colors.text, borderColor: colors.border }]} />
              <Text style={[styles.inputLabel, { color: colors.muted }]}>Kısa açıklama</Text>
              <TextInput value={siteDescription} onChangeText={setSiteDescription} multiline style={[styles.input, styles.multiline, { color: colors.text, borderColor: colors.border }]} />
              <Text style={[styles.inputLabel, { color: colors.muted }]}>Hazır bölümler</Text>
              {['Giriş / kapak', 'Slayt galerisi', 'Hakkında', 'İletişim formu'].map((item, index) => <View key={item} style={styles.checkRow}><View style={[styles.check, { backgroundColor: index < 2 ? colors.tint : colors.background, borderColor: colors.tint }]}><Text style={styles.checkText}>{index < 2 ? "✓" : "+"}</Text></View><Text style={[styles.checkLabel, { color: colors.text }]}>{item}</Text></View>)}
            </View>
            <Pressable onPress={() => setPublished(!published)} style={[styles.publishButton, { backgroundColor: published ? "#3F8064" : colors.tint }]}><Text style={styles.publishText}>{published ? "Taslak yayında" : "Site önizlemesini hazırla"}</Text></Pressable>
          </>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 42 },
  headerRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 18 },
  eyebrow: { fontSize: 11, fontWeight: "800", letterSpacing: 1.2 },
  title: { fontSize: 29, lineHeight: 34, fontWeight: "800", marginTop: 6 },
  subtitle: { fontSize: 14, lineHeight: 20, marginTop: 8, maxWidth: 540 },
  statusDot: { width: 12, height: 12, borderRadius: 6, marginTop: 6 },
  tabs: { flexDirection: "row", padding: 4, borderWidth: 1, borderRadius: 14, marginBottom: 22 },
  tab: { flex: 1, paddingVertical: 11, borderRadius: 10, alignItems: "center" },
  tabText: { fontSize: 12, fontWeight: "700" },
  uploadCard: { flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1.5, borderStyle: "dashed", borderRadius: 18, padding: 16 },
  uploadIcon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  uploadIconText: { color: "#fff", fontSize: 25, fontWeight: "400" },
  cardTitle: { fontSize: 16, fontWeight: "800" },
  cardHint: { fontSize: 12, lineHeight: 17, marginTop: 3 },
  actionText: { fontSize: 13, fontWeight: "800" },
  sectionHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 24, marginBottom: 10 },
  sectionTitle: { fontSize: 17, fontWeight: "800" },
  countText: { fontSize: 12 },
  empty: { borderWidth: 1, borderRadius: 16, padding: 20 },
  emptyTitle: { fontSize: 15, fontWeight: "700" },
  fileRow: { flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1, borderRadius: 15, padding: 12, marginBottom: 9 },
  fileBadge: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  fileBadgeText: { color: "#fff", fontSize: 10, fontWeight: "900" },
  fileName: { fontSize: 14, fontWeight: "700" },
  tip: { borderRadius: 18, padding: 17, marginTop: 20 },
  tipTitle: { color: "#fff", fontSize: 14, fontWeight: "800" },
  tipText: { color: "rgba(255,255,255,.82)", fontSize: 13, lineHeight: 19, marginTop: 5 },
  thumbnail: { width: 136, height: 88, borderWidth: 2, borderRadius: 14, padding: 10, overflow: "hidden" },
  thumbAccent: { width: 28, height: 5, borderRadius: 3, marginBottom: 10 },
  thumbTitle: { fontSize: 12, fontWeight: "800", lineHeight: 16 },
  thumbNumber: { position: "absolute", right: 9, bottom: 7, fontSize: 11 },
  stage: { minHeight: 260, borderRadius: 22, padding: 24, justifyContent: "center", marginBottom: 16 },
  stageKicker: { color: "rgba(255,255,255,.72)", fontSize: 11, fontWeight: "900", letterSpacing: 1 },
  stageTitle: { color: "#fff", fontSize: 30, lineHeight: 34, fontWeight: "900", marginTop: 12, maxWidth: 500 },
  stageBody: { color: "rgba(255,255,255,.84)", fontSize: 15, lineHeight: 22, marginTop: 12, maxWidth: 500 },
  stageButton: { alignSelf: "flex-start", backgroundColor: "rgba(255,255,255,.18)", borderRadius: 99, paddingHorizontal: 14, paddingVertical: 9, marginTop: 24 },
  stageButtonText: { color: "#fff", fontSize: 12, fontWeight: "800" },
  editorCard: { borderWidth: 1, borderRadius: 18, padding: 16, marginBottom: 16 },
  inputLabel: { fontSize: 11, fontWeight: "800", marginTop: 13, marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 11, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, backgroundColor: "rgba(255,255,255,.25)" },
  multiline: { minHeight: 76, textAlignVertical: "top" },
  siteHero: { borderRadius: 22, padding: 22, marginBottom: 16 },
  siteKicker: { color: "rgba(255,255,255,.72)", fontSize: 11, fontWeight: "900", letterSpacing: 1 },
  siteTitle: { color: "#fff", fontSize: 30, fontWeight: "900", marginTop: 12 },
  siteDescription: { color: "rgba(255,255,255,.84)", fontSize: 14, lineHeight: 20, marginTop: 8 },
  checkRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12 },
  check: { width: 26, height: 26, borderRadius: 8, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  checkText: { color: "#fff", fontWeight: "900" },
  checkLabel: { fontSize: 14, fontWeight: "600" },
  publishButton: { alignItems: "center", borderRadius: 14, paddingVertical: 14, marginTop: 4 },
  publishText: { color: "#fff", fontSize: 14, fontWeight: "900" },
});
