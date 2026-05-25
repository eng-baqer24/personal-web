# تقرير التغييرات — مشروع Portfolio الشخصي

**التاريخ:** 25 مايو 2026  
**المطور:** Baqer Qasim  
**الهدف:** ترقية الموقع من HTML ثابت إلى تطبيق Next.js مع Prisma و Supabase، وتحسين الأمان، وتقليل الأخطاء.

---

## 1. ملخص تنفيذي

تم تحويل المشروع من موقع ثابت (HTML + CSS + JavaScript) إلى تطبيق **Next.js 16** حديث يستخدم:

| التقنية | الاستخدام |
|---------|-----------|
| **Next.js (App Router)** | الصفحات، التوجيه، وواجهات API |
| **TypeScript** | منع أخطاء وقت التشغيل والتحقق من الأنواع |
| **Tailwind CSS v4** | التنسيق مع دعم الوضع الداكن |
| **shadcn/ui** (مكوّنات مخصّصة) | أزرار، حقول، بطاقات، تسميات |
| **Prisma** | ORM للتعامل مع قاعدة PostgreSQL |
| **Supabase** | استضافة PostgreSQL + مفاتيح API اختيارية |
| **Zod** | التحقق من مدخلات النماذج و API |
| **react-hook-form** | إدارة نموذج التواصل مع رسائل خطأ واضحة |

النسخة القديمة محفوظة في مجلد `legacy/` للرجوع إليها.

---

## 2. هيكل المشروع الجديد

```
personal-portfolio/
├── legacy/                 # الموقع القديم (index.html, style.css, script.js)
├── prisma/
│   ├── schema.prisma       # نماذج قاعدة البيانات
│   └── seed.ts             # بيانات أولية
├── generated/prisma/       # عميل Prisma (يُولَّد تلقائياً)
├── src/
│   ├── app/                # صفحات Next.js + API
│   ├── components/         # واجهة المستخدم (shadcn + أقسام)
│   └── lib/                # Prisma, Supabase, تحقق، أمان
├── .env.example            # قالب متغيرات البيئة
└── TAQRIR-AR.md            # هذا التقرير
```

---

## 3. قاعدة البيانات (Prisma + Supabase)

### الجداول

1. **ContactMessage** — رسائل نموذج التواصل (الاسم، البريد، الرسالة، تاريخ الإنشاء، تجزئة IP للحد من الإساءة).
2. **Project** — المشاريع المعروضة (عنوان، وصف، وسوم، روابط، أيقونة، ترتيب، منشور/غير منشور).
3. **Skill** — المهارات ونسب الإتقان.
4. **SocialProfile** — حسابات التواصل الاجتماعي.

### ربط Supabase

- انسخ **Connection string** من: Supabase → Project Settings → Database.
- ضع `DATABASE_URL` في ملف `.env` (يفضّل وضع **Transaction pooler** للتطبيق).
- نفّذ:
  ```bash
  npm run db:push
  npm run db:seed
  ```

عند عدم ضبط `DATABASE_URL`، يعرض الموقع **بيانات احتياطية** من `src/lib/data.ts` حتى لا يتعطّل البناء أو التطوير.

---

## 4. تحسينات الأمان

| الإجراء | التفاصيل |
|---------|----------|
| **التحقق من المدخلات** | Zod يحدّ من طول الحقول ويتحقق من صيغة البريد |
| **Honeypot** | حقل `website` مخفي — إن مُلِئ يُعتبر بوت ويُرجع نجاحاً وهمياً |
| **تحديد معدل الطلبات** | 5 رسائل/ساعة لكل IP (مُجزَّأ بـ SHA-256 + سر) |
| **عدم كشف الأسرار** | `SERVICE_ROLE` و `DATABASE_URL` للسيرفر فقط |
| **رؤوس HTTP أمنية** | X-Frame-Options, X-Content-Type-Options, Referrer-Policy |
| **إخفاء poweredBy** | تعطيل رأس `X-Powered-By` في Next.js |
| **معالجة الأخطاء** | رسائل عامة للمستخدم؛ التفاصيل في سجلات السيرفر فقط |
| **`.env` في gitignore** | منع رفع المفاتيح بالخطأ |

---

## 5. واجهة المستخدم (shadcn + Next.js)

- **مكوّنات shadcn:** `Button`, `Input`, `Textarea`, `Label`, `Card`.
- **next-themes:** تبديل الوضع الفاتح/الداكن مع حفظ التفضيل.
- **lucide-react:** أيقونات بدلاً من Font Awesome CDN (أداء وأمان أفضل).
- **sonner:** إشعارات نجاح/فشل لنموذج التواصل.
- **أقسام:** Hero, About, Projects, Social, Contact — نفس المحتوى السابق مع بنية React.

---

## 6. API

### `POST /api/contact`

- يستقبل JSON: `{ name, email, message, website? }`.
- يتحقق بـ Zod، يطبّق rate limit، يحفظ في `ContactMessage` عبر Prisma.
- يُرجع `503` إذا لم تُضبط قاعدة البيانات.

---

## 7. ما تم نقله من الموقع القديم

| الميزة القديمة | الحالة في Next.js |
|----------------|-------------------|
| تمرير سلس بين الأقسام | روابط `#` + `scroll-behavior` |
| شريط تقدم التمرير | `ScrollProgress` |
| قائمة جوال | `Header` مع قائمة منزلقة |
| تأثير الكتابة في Hero | `TypingText` |
| أشرطة المهارات | `AboutSection` + Intersection Observer |
| بطاقات المشاريع | `ProjectsSection` + بيانات DB |
| حسابات التواصل | `SocialSection` |
| نموذج التواصل | `ContactForm` + API حقيقي |

---

## 8. خطوات التشغيل للمطور

1. انسخ `.env.example` إلى `.env` واملأ قيم Supabase.
2. `npm install`
3. `npm run db:push`
4. `npm run db:seed`
5. `npm run dev` — افتح http://localhost:3000

---

## 9. ملاحظات ومخاطر

- **Rate limit في الذاكرة:** مناسب للتطوير؛ للإنتاج يُفضّل Redis أو Upstash.
- **تجزئة IP:** تحتاج `RATE_LIMIT_SECRET` قوياً في الإنتاج.
- **روابط المشاريع `#`:** حدّثها في Supabase أو عبر `seed` بعد الربط.
- **تدقيق npm:** يوجد تحذيرات moderate — راجع `npm audit` عند النشر.

---

## 10. الخلاصة

المشروع أصبح **قابلاً للتوسع** (بيانات ديناميكية من Supabase)، **أكثر أماناً** (تحقق، rate limit، رؤوس أمنية)، و**أقل عرضة للأخطاء** (TypeScript + Zod + معالجة آمنة لقاعدة البيانات). التقرير يوثّق جميع التغييرات الرئيسية باللغة العربية لسهولة المراجعة والتسليم.
