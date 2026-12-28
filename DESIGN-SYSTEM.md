# Check-In Design System — v1.0

نظام التصميم اللي مبني عليه الموقع. كل قيمة فيه قابلة لإعادة الاستخدام في أي مشروع مطعم تاني: بدّل قيم التوكنز والمحتوى، واطلع موقع جديد في ساعات بدل أيام.

## 1) Design Tokens

كل التوكنز معرّفة مرة واحدة في `src/design/tokens.css` كـ CSS Custom Properties، ومطابقتها في `src/design/tokens.js` للاستخدام من JS. Tailwind نفسه مش فيه أي قيم ثابتة — كل سكيل (ألوان/خطوط/مسافات/ردياس/ظل) بيقرأ من التوكنز، فتغيير سطر واحد يقلب الموقع كله.

### الألوان

| Token | Value | الاستخدام |
|---|---|---|
| `--ci-cream` | `#FFF7EE` | خلفية الصفحة (الـ canvas) |
| `--ci-red-500` | `#D8161F` | حالة hover |
| `--ci-red-600` | `#B61115` | **اللون الأساسي** — أزرار وروابط فعالة |
| `--ci-red-700` | `#8A0B0F` | أشرطة ملونة (ticker) |
| `--ci-red-900` | `#6E0509` | خلفيات داكنة |
| `--ci-yellow-200` | `#FFF7B8` | تلوين خفيف (chips) |
| `--ci-yellow-400` | `#FFF123` | ستيكر وهوايلايت |
| `--ci-yellow-500` | `#EFD100` | نص فاتح على الأحمر |
| `--ci-ink` | `#1C1710` | النص الرئيسي |
| `--ci-ink-soft` | `#5C5348` | نص ثانوي |

الأحمر والأصفر متسحوبين من هوية المطعم الأصلية (البنر واللوجو).

### الخطوط (Type Scale — fluid)

| Token | الحجم | الاستخدام |
|---|---|---|
| `--ci-text-d1` | clamp(3.25rem, 9vw, 7.5rem) | عنوان الـ Hero |
| `--ci-text-d2` | clamp(2.5rem, 6vw, 4.5rem) | عناوين سكاشن |
| `--ci-text-d3` | clamp(1.75rem, 3.6vw, 2.75rem) | عناوين فرعية |
| `--ci-text-h1` / `h2` / `h3` | 2rem / 1.5rem / 1.125rem (fluid) | عناوين صغيرة |
| `--ci-text-b1` / `b2` / `cap` | 1.0625 / 0.9375 / 0.75rem | نصوص |

كلاسات Tailwind: `text-d1`, `text-d2`, `text-h1`, `text-b1`, `text-cap`...

- Display: **Baloo Bhaijaan 2** (عربي هندسي مرح)
- Body: **Rubik** (عربي + لاتيني)
- كل الأرقام بـ `font-feature-settings: "locl"` علشان تطلع أرقام عربية مشرقية (١٢٣).

### المسافات

سكيل 4px أساسي: `--ci-space-1` (4px) لحد `--ci-space-24` (96px). Sections بتستخدم `--ci-space-section` (clamp(4rem, 10vw, 8rem)).

### Radii & Shadows

- `--ci-radius-sm/md/lg/pill`: 8 / 16 / 28 / 9999px
- `--ci-shadow-card`: ظل ناعم للكروت
- `--ci-shadow-sticker`: ظل حاد مائل (offset ink) — هوية الستايل بتاع الستيكرز

## 2) Components

كلها في `src/components/`. معمولة composition-first وبتاخد كلاسات زيادة من برا.

| المكوّن | الوظيفة |
|---|---|
| `Button` | variants: `primary` (أحمر) / `yellow` (ستيكر) / `ghost` (حدود) / `dark`. sizes: sm/md/lg |
| `Badge` | ستيكر تاج ("الأكثر طلباً"، "جديد") — أصفر بظل حاد |
| `SectionHeading` | eyebrow + عنوان + وصف، محاذاة start/center |
| `PriceTag` | سعر بعملة ج.م، شكل pill |
| `Stat` | رقم كبير + ليبل (شريط الأرقام) |
| `Marquee` | شريط متحرك (ticker) |
| `Tabs` | تبويبات المنيو |
| `MenuItemCard` | كارت صنف: صورة + اسم + وصف + سعر + زر "أضف"، mode `row`/`grid` |
| `Reveal` / `Stagger` | غلاف motion (framer-motion) لدخول العناصر |
| `SearchField` | حقل بحث (أيقونة + input) بستايل التوكنز |
| `Tray*` (`TrayContext/TrayBar/TrayPanel`) | سلة الطلبات — لو فايربيز متوصل، "ابعت الطلب (تجريبي)" بيسجّل في Firestore `orders`، وغير كده زر "انسخ الطلب" |

### المحتوى والبيانات

- `src/data/menu.js` — الأصناف (`items`)، الأقسام (`categories`)، العروض (`offers.crunch` / `offers.saytara`)، الفروع (`branches`)، والنصوص. أسعار استرشادية.
- العروض بتكرّر تسمية عروض المطعم المنشورة (عروض القرمشة ١-٥ وعروض السيطرة ١-٧) بنفس الروح البصرية، بس كل الصور مولّدة خصيصاً للمشروع — مفيش أي صورة أو أرت من صفحتهم.
- المنيو بيتحمّل من Firestore (`menu` collection) لما فايربيز متظبط، والملف المحلي fallback دايماً.

## 3) الأنماط (Patterns)

- **ستيكر**: عنصر أصفر بحدود ink وظل حاد مائل، أحياناً بزاوية `-rotate-2`. بيتطبق بـ `shadow-sticker`.
- **Sections**: كل سكشن `py-section` + `mx-auto max-w-7xl px-4`.
- **RTL**: الموقع RTL بالكامل (`dir="rtl"`) — أي margin/padding direction بتتظبط بـ Tailwind logical أو بـ flex/grid.
- **الحركة**: دخول fade+rise خفيف، reduced-motion محترم.

## 4) إزاي تبني عميل جديد بسرعة

1. انسخ المشروع.
2. بدّل قيم `tokens.css` (ألوان العلامة الجديدة).
3. بدّل المحتوى في `src/data/menu.js` ونصوص السكاشن.
4. بدّل الصور في `public/images/`.
5. Build → Deploy. مفيش تعديل في أي كومبوننت.

## 5) ملاحظات

- كل الصور AI-generated أصلية للمشروع ده — مفيش صور مسحوبة من المطعم.
- الأسعار في المنيو استرشادية وليها disclaimer واضح.
- `index.html` عليه `noindex` — نسخة عرض تجريبية مش رسمية.

## 6) الربط بفايربيز (اختياري)

- المشروع: مشروع فايربيز خاص بالديمو لوحده، منفصل تمامًا عن أي مطعم. الكونفيج بيتقرأ من متغيرات `VITE_FB_*` (شوف `.env.example`) — من غيرها الموقع شغال كامل على البيانات المحلية.
- Firestore: collection `menu` (قراءة عامة، كتابة مغلقة) و`orders` (إنشاء فقط، بدون قراءة). القواعد متقفلة بالشكل ده من الكونسول.
- البحث في صفحة المنيو فوري بالاسم/الوصف، وفيه فلتر "حار بس" وعدّاد نتايج وحالة فاضية.
