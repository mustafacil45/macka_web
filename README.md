# MACKA Partners Web Sitesi

Backendsiz, statik export ile yayınlanan kurumsal avukatlık bürosu sitesi.

## Geliştirme

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## Üretim derlemesi

```bash
npm run build
```

Çıktı `out/` klasöründedir; herhangi bir statik hosting servisine yüklenebilir.

## Görseller ve logo

- **Logo:** `public/images/logo.svg` (veya `.png`) ekleyip `src/components/Logo.tsx` içinde güncelleyin.
- **Anasayfa arka plan:** `public/images/hero.jpg` dosyasını kendi fotoğrafınızla değiştirin (şu an örnek ofis görseli kullanılıyor).
- **Hizmet fotoğrafları:** `src/lib/data/services.ts` içindeki `image` alanlarını güncelleyin.
- **Ekip fotoğrafları:** `src/lib/data/team.ts` içindeki `photo` alanlarını güncelleyin.

## Ortam değişkenleri

| Değişken | Açıklama |
|----------|----------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (ör. `https://www.macka.av.tr`) |

## LinkedIn

Şirket LinkedIn URL'si `src/lib/site.ts` dosyasındaki `linkedIn` alanından düzenlenir.
