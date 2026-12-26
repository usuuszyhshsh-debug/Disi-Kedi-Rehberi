# Dişi Kedi Rehberi

Dişi kedilerin sağlığı, davranışı, bakımı ve üreme sağlığı için Türkçe Android uygulaması.

## İlk MVP

- Kullanıcının belirtiyi kendi cümlesiyle girmesi
- Çevrimdışı başlangıç belirti eşleştirmesi
- Aşırı miyavlama, idrar değişiklikleri, üreme yolu akıntısı, iştahsızlık ve kusma için başlangıç bilgi kayıtları
- Acil belirti kontrolü
- Olası nedenleri ve ayırıcı soruları gösterme

## Güvenlik

Bu uygulama veteriner hekim değildir ve teşhis koymaz. Acil uyarı işaretlerinde veteriner hizmetine başvurulmasını söyler. İnsan ilacı, ilaç dozu veya evde riskli müdahale önermez. Başlangıç veri kümesi sınırlıdır; klinik kullanım için veteriner hekim incelemesi ve kaynak bazında doğrulama gerekir.

## Teknoloji

- Expo SDK 58 (kararlı sürüm)
- React Native 0.88
- TypeScript
- İlk sürümde sunucu/API anahtarı gerekmez.

## Geliştirme

```bash
npm install
npx expo start
```

Tür kontrolü:

```bash
npm run typecheck
```

Android yerel proje:

```bash
npx expo prebuild --platform android
npx expo run:android
```

## Sonraki geliştirme aşamaları

1. Kaynak kayıtları ve kanıt düzeyi içeren yapılandırılmış bilgi tabanı
2. Belirtiye göre soru akışları ve aciliyet kurallarının veteriner incelemesi
3. Kedi profili ve sağlık geçmişi
4. Aşı, parazit ve bakım hatırlatmaları
5. Kaynak gösteren araştırma yanıtları
6. İsteğe bağlı çevrimiçi bilgi güncellemesi

Yalnızca dişi kediler kapsam içindedir.
