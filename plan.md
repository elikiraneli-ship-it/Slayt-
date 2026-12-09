# 9-B Müzik Öğrenme Uygulaması

MEB 9. sınıf müzik programındaki üç temayı (Müzik Dili, Müzik Kültürü, Müziksel Tasarım) telefonda
çalışılabilir hâle getiren Expo uygulaması. Sınıf sunumundaki içerikle aynı kaynaktan beslenir.

## Yapı

- `lib/muzik-data.ts` — üniteler, konu başlıkları, özetler, analiz soruları, dinleme eserleri ve sınav soruları.
- `app/(tabs)/index.tsx` — 9-B karşılaması, ünite bölümleri ve konu listesi.
- `app/(tabs)/dinleme.tsx` — dinleme kitaplığı ve dinleme notu şablonu.
- `app/(tabs)/sinav.tsx` — 8 soruluk mini sınav, anında geri bildirim, skor ve cevap anahtarı.
- `app/konu/[id].tsx` — konu özeti, öne çıkan noktalar, analiz sorusu, dinleme bağlantıları, önceki/sonraki konu.
- `theme.config.js` — Anadolu Ses Atlası paleti: kil, gök mavisi, sıcak nötrler.

## Tasarım

Kil tonlu ana renk (#A9512F) Anadolu çömlek geleneğini, gök mavisi (#2F6F8F) açık havayı ve
sahne ışığını taşır. Zemin kırık beyaz, kartlar kum tonunda. Tipografi sistem fontu, başlıklar
kalın ve sıkı satır aralıklı; gövde 15–16 px ile telefonda tek elle okunacak ölçüde.

## Çalışma akışı

Metro 8081, API 3000 portlarında platform tarafından çalıştırılır. `pnpm check` TypeScript
denetimi için kullanılır. Android APK derlemesi kullanıcının Dashboard işlemidir.
