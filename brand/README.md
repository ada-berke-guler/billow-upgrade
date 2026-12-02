# Billow logo kullanım kılavuzu

## Fikir
Harfleri tek tek çizilmiş, tek çizgi kalınlığında bir "billow" yazısı. `w` iki dalga çukurundan oluşuyor (billow = kabaran
dalga). `i`'nin noktası mercan renginde: uygulamadaki takvimin ödeme noktası. Küçük boyutlar için işaret, yazıdaki
`b` ile o mercan noktadır.

## Dosyalar
| Dosya | Ne zaman |
|---|---|
| `billow-wordmark.svg` | Ana logo: yazı + mercan nokta, açık zemin |
| `billow-wordmark-white.svg` | Koyu zemin (tek renk beyaz) |
| `billow-wordmark-black.svg` | Tek renk baskı |
| `billow-wordmark-mono-e06b4f.svg` | Tek renk mercan |
| `billow-symbol.svg` | İşaret: `b` + mercan nokta (avatar, ikon) |
| `billow-symbol-white.svg` / `-black.svg` / `-mono-e06b4f.svg` | İşaretin tek renkli sürümleri |
| `billow-symbol-square.svg` | Kenar boşluklu kare (sosyal medya profil resmi) |
| `billow-symbol-app-icon.svg` | Kağıt renkli karo üzerinde uygulama ikonu |
| `favicon.svg` / `favicon.ico` / `favicon-*.png` | Tarayıcı sekmesi; `favicon.svg` koyu tarayıcı temasında açık renge döner |
| `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png` | PWA / ana ekran ikonları (kopyaları `../icons/` içinde) |
| `billow-wordmark-on-dark.svg` / `billow-symbol-on-dark.svg` | Koyu zemin, renkli (açık harf + mercan nokta) |
| `presentation.html` / `presentation-slides/` | Sunum panosu ve slayt PNG'leri (örnek ortamlar) |
| `og-image-source.html` | `../icons/og-image.png` paylaşım görselinin kaynağı |

## Renkler
| | HEX | RGB | Kullanım |
|---|---|---|---|
| Mürekkep | `#1c1a17` | 28 26 23 | Harfler |
| Mercan | `#e06b4f` | 224 107 79 | Sadece ödeme noktası |
| Kağıt | `#f6f5f2` | 246 245 242 | Zemin, ikon karosu |
| Koyu mod mürekkep | `#edebe7` | 237 235 231 | Koyu zeminde harfler |
| Koyu mod mercan | `#e8856d` | 232 133 109 | Koyu zeminde nokta |

Mercan nokta logonun tek renkli öğesidir; harfleri mercana boyama (tek renk mercan sürümü hariç).

## Boşluk ve boyut
- **Serbest alan:** logonun her yanında en az bir `o` harfinin çapı kadar boşluk (yazı yüksekliğinin ~%47'si).
- **En küçük boyut:** yazı logosu 80 px genişlik; işaret 16 px. 16 px'in altında işaret kullanma.

## Yapma
- Yazıyı bir yazı tipiyle yeniden yazma; harfler çizilmiş şekiller, yazı tipi yok.
- Esnetme, döndürme, gölge, gradyan, dış çizgi ekleme.
- Noktayı başka renge boyama ya da kaldırma (tek renk sürümleri hariç).
- Mercan noktayı mercan zemine koyma; orada tek renk beyaz sürümü kullan.

## Teknik notlar
- Tüm ana dosyalar dolu şekil (path); `<text>`, raster, filtre yok. Yazı tipi lisansı gerekmiyor.
- Benzer bir logonun tescilli olmadığı garanti değildir; kullanmadan önce marka araştırması yaptırılması önerilir.
- Logo, `kaankiziltug/logo-design-skill` sürecine göre tasarlandı ve test edildi
  (SVG denetimi, 16/32/64 px testi, istenmeyen okuma kontrolü).
