# BLOODFANG — Resmî Web Sitesi

Joygame / Wolfteam portal yapısından ilham alan, koyu askeri-biyoteknoloji atmosferine sahip
tamamen statik ve responsive bir oyun portalı. Tüm görseller yerel SVG olarak üretildi; hiçbir
harici görsel bağımlılığı ya da kırık bağlantı yoktur.

## Öne çıkanlar

- **Tek config noktası:** Sürüm, indirme adresi, oyuncu sayısı, sosyal medya ve yasal linkler
  `assets/js/config/site.js` dosyasından yönetilir.
- **Modüler JS:** Veri katmanı (`assets/js/data/`) ve bileşenler (`assets/js/components/`) ayrıştırılmıştır.
- **Animasyonlar:** Scroll reveal, hero parallax + fare ışığı, kayan sekme göstergeleri, hover kenar
  parlaması, sayaç animasyonu ve modal geçişleri (180–300 ms).
- **Erişilebilirlik:** Klavye ile sekme kullanımı, `aria-*` nitelikleri, focus trap, `prefers-reduced-motion`.
- **Bağımlılıksız:** Build adımı yok. Doğrudan statik dosya olarak yayınlanabilir.

## Yerelde çalıştırma

ES modülleri kullanıldığı için dosyayı çift tıklayarak açmak yerine basit bir sunucu kullanın:

```bash
# Python ile
python -m http.server 4173

# veya Node ile
npx serve .
```

Ardından `http://localhost:4173` adresini açın.

## Yapılandırma

Tüm site tek dosyadan yönetilir:

```
assets/js/config/site.js
```

| Alan | Açıklama |
| --- | --- |
| `game` | Oyun adı, sezon, yayıncı, platformlar |
| `release` | Sürüm, yapı numarası, boyut, tarih, SHA-256 |
| `download.url` | **İndirme bağlantısı.** Boş bırakılırsa site kırık link vermez; bilgilendirme gösterilir. |
| `download.fileName` | Kurulum dosyası adı |
| `server` | Sunucu durumu, oyuncu sayısı, ping |
| `stats` | Hero alanındaki sayaçlar |
| `socials` | Footer sosyal medya bağlantıları (`#` ise "yakında" bildirimi) |

İndirme adresini eklemek için:

```js
download: {
  url: 'https://cdn.ornek.com/BloodFang_Setup_1.4.2.exe',
  fileName: 'BloodFang_Setup_1.4.2.exe',
  ...
}
```

## Vercel'e yayınlama

1. Kodu GitHub'a gönderin (bu depo).
2. [vercel.com/new](https://vercel.com/new) üzerinden depoyu içe aktarın.
3. Framework Preset: **Other** — Build Command ve Output Directory **boş** kalsın.
4. **Deploy**'a basın. `vercel.json` önbellek ve güvenlik başlıklarını otomatik uygular.

CLI ile:

```bash
npm i -g vercel
vercel --prod
```

## İçerik güncelleme

- Haberler: `assets/js/data/news.js`
- Kurtlar: `assets/js/data/wolves.js`
- Silahlar: `assets/js/data/weapons.js`
- Haritalar ve modlar: `assets/js/data/maps.js`

> Not: Hesap formları ve indirme butonu, backend/gerçek kurulum dosyası bağlanana kadar
> istemci tarafında demo davranışı gösterir. Canlıya alırken `download.url` ve kimlik
> doğrulama servisinizi bağlayın.
