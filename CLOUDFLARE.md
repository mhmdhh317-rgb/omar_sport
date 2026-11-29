# نشر المتجر على Cloudflare

المتجر جاهز للنشر على **Cloudflare Workers** عبر محوّل **OpenNext** الرسمي (`@opennextjs/cloudflare`). تمّ بناؤه وتجربته على بيئة Cloudflare المحلية: الصفحات، تسجيل دخول المدير، إضافة منتج بصورة، إتمام طلب، تحديث المخزون فورًا، وتحسين الصور.

> قاعدة البيانات والصور تبقى على **Supabase** (Cloudflare يشغّل الموقع فقط). لذلك أكمل أولًا خطوات Supabase في `README.md` (القسم 2): إنشاء المشروع، تشغيل ملفات قاعدة البيانات الثلاثة، وإنشاء حساب المدير.

## ما تحتاجه

1. حساب Cloudflare: https://dash.cloudflare.com/sign-up
2. مشروع Supabase جاهز (رابط المشروع والمفتاح العام anon).
3. Node.js على جهازك.

### الخطة المناسبة

- **حجم الموقع:** حوالي 1.9MB مضغوطًا — ضمن حد الخطة المجانية (3MB).
- **وقت المعالجة:** الخطة المجانية تسمح بوقت معالجة قصير جدًا لكل طلب صفحة، وصفحات Next.js قد تتجاوزه أحيانًا فتظهر رسالة خطأ للزائر. **للمتجر الحقيقي يُنصح بخطة Workers Paid (حوالي 5$ شهريًا).** جرّب على المجانية أولًا، وإذا ظهرت أخطاء «exceeded resource limits» انتقل للمدفوعة.
- **تحسين الصور** يتم عبر Cloudflare Images، وفيها حصة مجانية شهرية؛ ما يزيد عنها قد يُحتسب.

## الطريقة 1: النشر من جهازك (الأسرع)

1. في مجلد المشروع، تأكد أن ملف `.env.local` فيه القيم الحقيقية (هذه القيم تُدمج في الموقع وقت البناء):

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
NEXT_PUBLIC_SITE_URL=https://omar-sport.YOUR-SUBDOMAIN.workers.dev
```

2. ثبّت الحزم (مرة واحدة):

```bash
npm install
```

3. سجّل الدخول إلى Cloudflare (يفتح المتصفح لتوافق):

```bash
npx wrangler login
```

4. ابنِ وانشر:

```bash
npm run deploy
```

في النهاية يظهر رابط الموقع مثل `https://omar-sport.<اسمك>.workers.dev`.

> على ويندوز قد يعطي OpenNext تحذيرًا أنه غير مضمون 100%. البناء نجح عندنا على ويندوز، لكن إن واجهت مشكلة استخدم الطريقة 2 (تبني Cloudflare على لينكس) أو WSL.

## الطريقة 2: النشر التلقائي من GitHub (يُنصح بها)

كل تعديل ترفعه على GitHub يُنشر تلقائيًا.

1. ارفع المشروع إلى مستودع GitHub **خاص** (بدون ملف `.env.local`).
2. في Cloudflare: **Workers & Pages → Create → Import a repository** واختر المستودع.
3. الإعدادات:
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
4. في **Settings → Build → Variables and secrets** أضف (كمتغيرات بناء):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (رابط الموقع النهائي)
5. اضغط Deploy.

**لا تضع** `SUPABASE_SERVICE_ROLE_KEY` في Cloudflare أبدًا — الموقع لا يحتاجه.

## بعد النشر

1. **Supabase → Authentication → URL Configuration:** ضع رابط الموقع في Site URL.
2. ادخل `/admin` بحساب المدير الحقيقي وأكمل الإعدادات (واتساب، التوصيل، الشعار، صور الأقسام) وأضف المنتجات.
3. اطلب طلبًا تجريبيًا وتأكد أنه ظهر في «الطلبات» وأن المخزون نقص، ثم ألغِه.

## ربط دومين خاص (مثل omarsport.ps)

1. أضف الدومين إلى Cloudflare (**Add a site**) وغيّر خوادم الأسماء عند مزوّد الدومين إلى خوادم Cloudflare.
2. **Workers & Pages → omar-sport → Settings → Domains & Routes → Add → Custom domain** واكتب الدومين.
3. حدّث `NEXT_PUBLIC_SITE_URL` إلى الدومين الجديد وأعد النشر، وحدّث Site URL في Supabase.

## ملاحظات تقنية

- `wrangler.jsonc` و `open-next.config.ts` هما إعدادات Cloudflare.
- لا يوجد تخزين مؤقت للبيانات على Cloudflare عمدًا: كل صفحة تقرأ المخزون والأسعار من قاعدة البيانات مباشرة، فلا يرى الزبون مخزونًا قديمًا بعد أي طلب أو تعديل.
- تجربة نسخة Cloudflare محليًا قبل النشر: `npm run preview` (يحتاج قيم `.env.local`).
- النسخة التجريبية `start-demo.bat` تبقى للعرض على الجهاز فقط ولا تُنشر على Cloudflare.
