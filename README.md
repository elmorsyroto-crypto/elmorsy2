# موقع م. صبحي عبدالسلام — مهندس زراعي

نسخة مُعاد تسميتها (rebrand) من نسخة موقع mostafaaladwy.com المُستنسخة
(web-clone mirror)، على نفس ملفات ونظام النسخة الأصلية — لم تُبنَ من قالب آخر.

## الصفحات

- `index.html` — الصفحة الرئيسية (نفس أقسام النسخة: بطاقات مميزة، سلايدر،
  استشارات، فيديوهات، أدلة)
- `consultations.html` — كل الاستشارات (7) مع الإجابات كاملة
- `videos.html` — الفيديوهات (8) مع التصنيفات
- `books.html` — الأدلة والكتب (5)
- `articles.html` — المقالات (5)
- `about.html` — السيرة الذاتية
- `contact.html` — نموذج اتصال (يفتح بريد المستخدم — لا يوجد خادم خلفي)
- `consultation.html?id=N` / `video.html?id=N` / `book.html?id=N` /
  `article.html?id=N` — صفحات التفاصيل (تُبنى من `data.js`)
- `data.js` — كل المحتوى (استشارات، فيديوهات، أدلة، مقالات)

## ملاحظات

- كل الصور صور Pexels مجانية (حقول، قمح، ري، صوب، تربة) — لا توجد صورة شخصية.
- صفحات الفيديوهات صفحات تعريفية حتى تُرفع الفيديوهات الحقيقية.
- البريد info@sobhy-agri.com بريد تجريبي — يُستبدل بالبريد الحقيقي.
- البحث في الهيدر (Ajax Search Lite) بلا خادم خلفي كما في النسخة الأصلية.
- `.nojekyll` موجود في الجذر (مطلوب لـ GitHub Pages بسبب مجلد `__extern__/`).

## Brand identity v2 (restyle, 2026-12-04)

The look was changed so the site no longer resembles mostafaaladwy.com.
Structure, content and functionality are untouched — only the visual identity.

- **Palette:** deep forest green `#14532d` + leaf green `#16a34a` + wheat amber `#d97706` on cream `#faf7f0` / `#f4efe4`. No teal, no old gold.
- **Fonts:** Cairo (headings) + Tajawal (body), self-hosted as woff2 in `css/fonts/` — no external font requests. Old Noto Kufi/Naskh/Amiri + Open Sans links removed from all pages.
- **Overrides live in:** `css/brand.css` (loaded last on all 11 pages). It redefines the Bricks palette CSS variables (`--bricks-color-mlozuf` etc.) plus targeted restyles: header/nav (green gradient + amber border), hero overlay + amber arrows/dots, section-heading gradient bars, featured strip gradient, white-card radius/shadow, amber «جديد» badges, green agricultural strip band, dark-green footer with amber accents, pill buttons/chips.
- **Validation:** Playwright headless, 14/14 checks clean (all 11 pages, 0 console errors, 0 failed requests, 0 broken images, 0 overflow incl. mobile 390px, both Splide sliders initialize). Before/after screenshots in  `../sobhy-mirror-screenshots/before/` and `../sobhy-mirror-screenshots/after/` (kept outside the site root so they are not published).
