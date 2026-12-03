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
404.html  robots.txt  sitemap.xml
assets/css/style.css       التصميم كله (بيشتغل RTL و LTR)
assets/js/main.js          قائمة الموبايل + تكبير الصور + السنة
assets/img/<product>/      لوجو وصور كل برنامج
```

## القيم اللي ممكن تحتاج تغيّرها (Find & Replace في كل الملفات)
| القيمة الحالية | امتى تغيّرها |
|---|---|
| `201117907911` و `+20 111 790 7911` | رقم الواتساب، لو اتغير |
| `https://oryn-tech.pages.dev` | لو Cloudflare اداك اسم تاني غير `oryn-tech`، أو لما تشتري الدومين (`https://oryntech.com`) |
| روابط Google Drive (قسم `id="download"` في صفحات البرامج) | لو رفعت إصدار جديد على Drive (رابط بديل لكل نسخة + الملف المضغوط بالنسختين) |

## التحميل: GitHub أولاً و Google Drive بديل
زرار 64 بت و 32 بت بيحمّل مباشرة من GitHub Releases:
`https://github.com/oryn-tech/<shopflow|clinicflow|centerflow>/releases/latest/download/<ShopFlow|ClinicFlow|CenterFlow>-Setup-<x64|x86>.exe`
وتحته "رابط بديل: Google Drive".

**إصدار جديد:** في الـ repository بتاع البرنامج اعمل Release جديد (مثلاً `v1.1.0`) وارفع الملفات **بنفس الأسماء بالظبط**
(`ShopFlow-Setup-x64.exe` و `ShopFlow-Setup-x86.exe`). الموقع مش محتاج أي تعديل، لأن `latest` بيروح لآخر إصدار.
ماتعلّمش على "Set as a pre-release". روابط Drive بس هي اللي محتاجة تتغير يدوياً لو رفعت ملفات جديدة هناك.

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
