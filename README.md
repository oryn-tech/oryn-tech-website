# موقع ORYN Tech

موقع ثابت (HTML + CSS + JS بس، من غير build ولا مكتبات) لعرض برامج ORYN، بالعربي والإنجليزي.

```
index.html                 الرئيسية (عربي)
en/index.html              الرئيسية (English)
shopflow/index.html        صفحة ShopFlow (عربي)      ← oryntech.com/shopflow/
en/shopflow/index.html     صفحة ShopFlow (English)   ← oryntech.com/en/shopflow/
clinicflow/index.html      صفحة ClinicFlow (عربي)
en/clinicflow/index.html   صفحة ClinicFlow (English)
centerflow/index.html      صفحة CenterFlow (عربي)     (صور الإنجليزي: assets/img/centerflow/*-en.png)
en/centerflow/index.html   صفحة CenterFlow (English)
pharmaflow/  en/pharmaflow/  صفحة PharmaFlow Plus (التحميل من oryn-tech/pharmaflowplus)
websites/  mobile-apps/     صفحات الخدمات (عربي)، والإنجليزي في en/websites/ و en/mobile-apps/
privacy/  en/privacy/      صفحة الخصوصية (مطلوبة مع Meta Pixel)
404.html  robots.txt  sitemap.xml
assets/css/style.css       التصميم كله (بيشتغل RTL و LTR)
assets/js/main.js          قائمة الموبايل + تكبير الصور + زرار واتساب + نموذج عرض السعر + "أرسل الرابط للكمبيوتر"
assets/js/analytics.js     Meta Pixel و Google Analytics (الأرقام بتتكتب هنا بس)
assets/img/icons.svg       كل الأيقونات
assets/img/og-ar.png og-en.png   الصورة اللي بتظهر لما اللينك يتشارك
assets/img/<product>/      لوجو وصور كل برنامج
```

## القيم اللي ممكن تحتاج تغيّرها (Find & Replace في كل الملفات)
| القيمة الحالية | امتى تغيّرها |
|---|---|
| `201117907911` و `+20 111 790 7911` | رقم الواتساب، لو اتغير |
| `https://oryn-tech.pages.dev` | لو Cloudflare اداك اسم تاني غير `oryn-tech`، أو لما تشتري الدومين (`https://oryntech.com`) |

## تشغيل Meta Pixel و Google Analytics
1. من Meta Events Manager اعمل Pixel (Dataset) للموقع وانسخ الـ ID (أرقام بس).
2. في `assets/js/analytics.js` حطه في `META_PIXEL_ID`، ولو عندك GA4 حط `G-...` في `GA4_ID`، وبعدها push.
3. جرّب من **Test Events** في Events Manager على الموقع المنشور (القياس مقفول على localhost).

| الحدث | امتى |
|---|---|
| PageView | أي صفحة |
| ViewContent | صفحة برنامج أو خدمة |
| TrialDownload (مخصص) | الضغط على زرار تحميل، ومعاه `content_name` = اسم البرنامج |
| SendToPC (مخصص) | زائر من الموبايل بعت رابط التحميل لنفسه |
| Contact | الضغط على واتساب أو الإيميل |
| Lead | نموذج عرض السعر فتح واتساب |

اللي العميل بيكتبه في النموذج مش بيتبعت لـ Meta ولا Google. الشراء (Purchase) بيحصل بره الموقع فمش متسجل هنا.

## التحميل: GitHub Releases بس
كل صفحة برنامج فيها نسخة 64 بت بس، والزرار بيحمّل مباشرة من GitHub Releases. اللي جهازه 32 بت بيلاقي كارت "تواصل معنا وهنثبّت لك البرنامج" (واتساب):
`https://github.com/oryn-tech/<shopflow|clinicflow>/releases/latest/download/<ShopFlow|ClinicFlow>-Setup-x64.exe`
(CenterFlow: `https://github.com/oryn-tech/centerflow/releases/latest/download/CenterFlow-Setup-x64.exe`).
مفيش روابط Google Drive ولا ملف مضغوط.

**إصدار جديد:** في الـ repository بتاع البرنامج اعمل Release جديد (مثلاً `v1.1.0`) وارفع الملفات **بنفس الأسماء بالظبط**
(`ShopFlow-Setup-x64.exe`). الموقع مش محتاج أي تعديل، لأن `latest` بيروح لآخر إصدار.
ماتعلّمش على "Set as a pre-release". الأسهل: `installers\upload-release.ps1` بيستبدل الملفات على الإصدار.

صور البرامج في `assets/img/<product>/`. صفحة ShopFlow العربي بتستخدم الصور العربي (`sales.png`) والإنجليزي بتستخدم `-en` (`sales-en.png`).

## التجربة على جهازك
الروابط بتبدأ بـ `/` فلازم تشغله من سيرفر (فتح الملف بدبل كليك مش هيحمّل التصميم). الـ JDK فيه سيرفر جاهز:
```
jwebserver -d C:\Data\mine\oryn\oryn-tech-website -p 8000
```
وافتح http://localhost:8000

## النشر مجاناً (GitHub + Cloudflare Pages)
1. اعمل repository جديد على GitHub (مثلاً `oryn-tech-website`) وارفع محتوى الفولدر ده:
   ```
   git init
   git add .
   git commit -m "ORYN Tech website"
   git branch -M main
   git remote add origin https://github.com/<user>/oryn-tech-website.git
   git push -u origin main
   ```
2. في Cloudflare Dashboard: **Workers & Pages ← Create ← Pages ← Connect to Git** واختار الـ repository.
   (اختار Connect to Git مش Direct Upload، لأن مشروع Direct Upload مايتحولش لـ Git بعدين.)
3. الإعدادات: Framework preset = **None**، Build command = **فاضي**، Build output directory = **`/`**.
4. Save and Deploy. الموقع هيبقى على `https://<project>.pages.dev`، وأي `git push` بعد كده بينشر التعديل لوحده.
5. لما تشتري الدومين: في المشروع **Custom domains ← Set up a custom domain** واكتب `oryntech.com` (وكمان `www.oryntech.com`).

بعد النشر:
- سجّل الموقع في **Google Search Console** وابعت `sitemap.xml`.
- حط رابط الموقع في Google Business Profile وصفحة الفيسبوك، وفي "حول / تواصل" جوه البرامج (`Branding.java`).

## إضافة برنامج جديد (مثلاً CenterFlow لإدارة سناتر الدروس)
كارت CenterFlow موجود فعلاً في الرئيسية بعلامة "قريباً". لما تجهز صفحته:
1. انسخ `clinicflow/` لـ `centerflow/` و `en/clinicflow/` لـ `en/centerflow/`.
2. في النسختين: عدّل العنوان والوصف (title / description)، والروابط (canonical / alternate / og:url)، والمحتوى، والصور.
   غيّر `<body class="clinic">` لـ `<body class="center">` (ده لون البرنامج، معرّف في `style.css`: `.shop` / `.clinic` / `.center`).
3. حط اللوجو والصور في `assets/img/centerflow/`.
4. في `index.html` و `en/index.html`: في كارت CenterFlow شيل كلمة `soon` من الـ class وشيل `<span class="tag">`،
   وخلي الزرار `btn btn-primary` ويروح على `/centerflow/` (و `/en/centerflow/`).
5. ضيف رابط البرنامج في الـ footer بتاع الصفحات، وضيف الصفحتين في `sitemap.xml`.

برنامج جديد تماماً: نفس الخطوات، وضيف كارت جديد في الرئيسية (انسخ أي `<article class="card product-card ...">`)،
ولو عايز لون جديد ضيف `.newname { --accent: #xxxxxx; }` في `style.css`.
