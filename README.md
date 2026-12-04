# Zoxa

<p align="center">
  <img src="readmeImg/zoxa-UI.png" alt="Zoxa presentation app interface" width="900">
</p>

<p align="center">
  <strong>A powerful, offline-ready presentation app for Arabic churches.</strong>
</p>

Zoxa helps church teams prepare and run worship services, lyrics, Bible verses, sermons, countdowns, videos, and live lower thirds from one presentation-focused workspace.

**Website:** <https://usefadel.github.io/Zoxa/>  
**Status:** Beta — V2.0

---

## Key Features

- **Offline mode** — Download and use presentation data without relying on an internet connection.
- **Setlist manager** — Build and organize the order of worship.
- **Fast search** — Quickly find songs, Bibles, themes, presentations, and shows.
- **Easy slide editor** — Edit and preview slides visually while preparing or presenting.
- **Large song and Bible library** — Includes over 10K songs and Arabic/English Bible translations.
- **Import and export** — Share setlists with other Zoxa devices and export presentations.
- **Background engine** — Smoothly manage background images and videos.
- **Themes** — Use ready-made themes or create your own.
- **Monitor and view windows** — Show presenter controls and congregation output on separate screens.
- **Chord support** — Add chords and lyrics to songs.
- **Audio and video** — Import and play MP3 and MP4 media.
- **Media management** — Use images and videos across setlists and slides.
- **Countdown timer** — Display a timer for the start of a service or an individual segment.
- **Lower thirds** — Add live lower-third captions and titles.

---

## Setlist Manager

A setlist defines the order of a church service. Zoxa can organize items such as:

| Item | Purpose |
|---|---|
| Intro | Opening introduction |
| Countdown | Timer before or during a segment |
| Welcome video | Welcome message or promotional video |
| Intro slides | Opening presentation slides |
| **Service** | Worship and scheduled program |
| Song | Lyrics and optional chords |
| Bible passage | Scripture verse or verses |
| **Sermon** | Teaching segment |
| Sermon notes | Notes for the presenter |
| Sermon slides | Presentation slides |
| **Outro** | Closing segment |
| Outro slides | Final presentation slides |

A **playlist** controls the order of the slides inside a setlist item.

---

## Search

Zoxa uses Fuse.js for fast searching across its content. You can search by title or tags for:

- Songs
- Bible passages and translations
- Themes
- Presentations
- Shows

> Search may be slower on older or weaker computers.

---

## Slide Editor

The slide editor lets you create or adjust a slide and see changes while preparing or presenting.

Zoxa Studio provides access to layers and presentation elements, making it possible to customize:

- Text and font styling
- Slide layouts
- Backgrounds
- Media
- Animations
- Selected or global presentation elements

Changes can be applied to a selected song, sermon, Bible item, or individual slide.

---

## Themes

Zoxa includes ready-made themes and tools to create custom themes.

Custom theme options include:

- Font family
- Font weight
- Font size
- Number of lines
- Number of words
- Slide layering
- Animations between slides

Theme settings can be applied globally to slides, notes, songs, Bible passages, or other presentation content.

---

## Monitor and View Windows

### Monitor Window

The monitor window is designed for the presentation team on stage. It can show the main slide, the next slide, time, and chords.

<p align="center">
  <img src="readmeImg/Add%20a%20subheading_20261024_233424_0000.png" alt="Zoxa monitor window preview" width="900">
</p>

A quick preview can help operators check the upcoming presentation while maintaining the congregation-facing view.

### View Window

The view window is the congregation-facing output. It shows the slides from the preview and monitor workflow on the selected output screen.

---

## Song Editor

The song editor supports full song lyrics and chord information. Chords can be added to verses and displayed clearly in the monitor window for worship teams.

---

## Audio and Video

### Audio

- Import MP3 files.
- Play audio during a presentation.
- Adjust volume as needed.

### Video

- Import MP4 files.
- Use video as a slide or setlist background.

---

## Countdown

Countdown timers can be used to:

- Show when the service will begin.
- Count down a specific segment.
- Keep the worship team and congregation aware of scheduled timing.

---

## Lower Thirds

Lower thirds are useful for live church streams and in-person projections. Zoxa supports transparent lower-third backgrounds so names and messages can appear over live video or the main presentation output.

A lower-third display may require a separate computer when used in a live production workflow.

---

## Media Management

Zoxa can manage images, videos, and audio used in setlists and presentations. Media can be added as:

- Individual slide backgrounds
- Setlist backgrounds
- Audio tracks
- Presentation assets

---

## Offline Use

Zoxa is optimized for environments with weak or unavailable internet connections. Presentation content can be downloaded and used locally, so services do not depend on constant network access.

For typical installations, the application package is approximately 40 MB, although the downloaded media library and video assets may require additional storage.

---

## Getting Started

1. Visit the [Zoxa website](https://usefadel.github.io/Zoxa/) or open the project locally.
2. Create or import a setlist.
3. Add songs, Bible passages, media, and presentation slides.
4. Arrange items in service order.
5. Configure themes and output screens.
6. Start the monitor and congregation view windows.

For local development, serve the repository with a static web server from the project root:

```bash
npx serve .
```

Then open the local address printed by the server.

---

## Import and Export

Zoxa supports importing setlists for collaboration and exporting setlists or presentations for sharing. It can also support imported fonts and images for custom graphics.

---

## Upcoming Features

- Transform PDFs into slides
- Transform PowerPoint presentations into slides
- Remote control
- Zoxa Studio improvements

---

## Documentation

Learn more from the Zoxa documentation:

- <https://zoxa/docs.com>

## Social

| Instagram | TikTok | Facebook |
|---|---|---|
| [Zoxa](https://instagram.com/zoxa) | [Zoxa](https://tiktok.com/@zoxa) | [Zoxa](https://facebook.com/zoxa) |

---

# Zoxa — النسخة العربية

<p align="right" dir="rtl">
  <strong>تطبيق عرضي متكامل وعملي مصمم خصيصًا للكنائس العربية.</strong>
</p>

<div dir="rtl">

Zoxa هو تطبيق يساعد فرق الكنيسة على تجهيز وتشغيل خدمات العبادة والنوتات والترانيم وأقسام الكتاب المقدس والعظات والعدّ التنازلي والفيديوهات والشرائح مباشرة من بيئة واحدة مخصصة للعروض التقديمية.

**الموقع:** <https://usefadel.github.io/Zoxa/>  
**الحالة:** نسخة تجريبية — الإصدار 2.0

## الميزات الرئيسية

- وضع العمل دون اتصال بالإنترنت
- مدير الترتيب وخطة الخدمة
- البحث السريع داخل المحتوى
- محرر شرائح سهل الاستخدام
- مكتبة تضم أكثر من 10 آلاف ترنيمة ومقاطع من الكتاب المقدس
- دعم ترجمات إنجليزية وعربية للكتاب المقدس
- استيراد وتصدير خطط الخدمة والمشاهد
- محرك للخلفيات والصور والفيديوهات
- ثيمات جاهزة وثيمات قابلة للتخصيص
- شاشتان منفصلتان للمشغل والمجتمع
- دعم كتابة الألحان والإيقاعات المصاحبة للترانيم
- تشغيل ملفات الصوت والفيديو
- إدارة الصور والصوت والفيديوهات
- عدّ تنازلي للخدمات أو الفترات الزمنية
- أدوات Lower Third للبث المباشر والشاشات

## مدير خطة الخدمة

تعتمد خطة الخدمة على ترتيب العناصر التي ستظهر أثناء العبادة. يمكن لـ Zoxa تنظيم عناصر مثل المقدمة والعدّ التنازلي وفيديو الترحيب وشريحة البداية والتسبيح والتراكيب الموسيقية والعظة والملاحظات وشريحة الخاتمة والخاتمة النهائية.

يتحكم **Playlist** في ترتيب الشرائح داخل عنصر معين من الخطة.

## محرر الشرائح

يوفر محرر الشرائح إمكانية تعديل العرض ومراقبة النتيجة أثناء إعداد الخدمة أو عرضها مباشرة. ويمكن استخدام Zoxa Studio لتعديل النصوص والخطوط والتخطيط والخلفيات والطبقات والحركات والمحتوى المختار أو المشاهد بالكامل.

## الثيمات

يمكن استخدام ثيم جاهز أو إنشاء ثيم خاص، مع التحكم في نوع الخط ووزنه وحجمه وعدد الأسطر والكلمات والطبقات والحركة بين الشرائح.

## نافذة المونيتور ونافذة العرض

### نافذة المونيتور

شاشة المونيتور مخصصة لفريق العرض على المسرح ويمكنها إظهار الشريحة الحالية والشريحة التالية والوقت والألحان.

### نافذة العرض

نافذة العرض مخصصة للمجتمع ويمكنها إظهار الشرائح النهائية على شاشة الإخراج المختارة.

## محرر الترانيم بالألحان

يدعم محرر الترانيم كتابة الكلمات وإضافة الألحان ليظهروا بوضوح لفريق العبادة في شاشة المونيتور.

## الصوت والفيديو

يدعم Zoxa استيراد وتشغيل ملفات MP3 وMP4، وإضافة الصور والفيديوهات كخلفيات، والتحكم في مستوى الصوت أثناء العرض.

## العدّ التنازلي

يمكن استخدام العدّ التنازلي لإظهار وقت بداية الخدمة أو وقت بدء فقرة معينة أو تنظيم جدول العبادة.

## Lower Third

تُعد خاصية Lower Third مفيدة للبث المباشر والعروض داخل الكنيسة؛ إذ تسمح بإظهار الأسماء والنصوص بخلفية شفافة فوق الفيديو المباشر أو الشاشات الرئيسية.

قد تحتاج هذه الميزة في نظام البث المباشر إلى كمبيوتر منفصل.

## استخدام Zoxa دون اتصال بالإنترنت

صُمم Zoxa للعمل في الكنائس التي تعاني ضعفا أو انقطاعا في الإنترنت. يمكن تنزيل المحتوى واستخدامه محليًا دون الاعتماد المستمر على الشبكة.

## البدء السريع

1. افتح [موقع Zoxa](https://usefadel.github.io/Zoxa/)، أو شغّل المشروع على الخادم المحلي.
2. أنشئ خطة خدمة جديدة أو استورد واحدة موجودة.
3. أضف الترانيم وآيات الكتاب المقدس والوسائط والشرائح.
4. رتّب عناصر الخدمة حسب تسلسلها.
5. اضبط الثيم وشاشات العرض.
6. افتح شاشة المونيتور وشاشة العرض للجمهور.

لتشغيل المشروع محليًا، افتح الطرفية في مجلد المشروع وشغّل:

```bash
npx serve .
```

ثم افتح عنوان الخادم المحلي الذي يظهر في الطرفية.

## الاستيراد والتصدير

يمكن لـ Zoxa استيراد خطط الخدمة ومشاركتها مع فريق الكنيسة، وتصدير الخطط والعروض ومقاطع العرض، كما يدعم استيراد الخطوط والصور لتصميم شرائح مخصصة.

## الميزات القادمة

- تحويل ملفات PDF إلى شرائح
- تحويل عروض PowerPoint إلى شرائح
- التح��م عن بُعد
- تطوير Zoxa Studio

## التوثيق

التوثيق: <https://zoxa/docs.com>

## التواصل الاجتماعي

| إنستجرام | تيك توك | فيسبوك |
|---|---|---|
| [Zoxa](https://instagram.com/zoxa) | [Zoxa](https://tiktok.com/@zoxa) | [Zoxa](https://facebook.com/zoxa) |

</div>
