# elshre3y — مطعم الشريعي

موقع تجريبي (Concept Demo) لمطعم الشريعي، مبني على نظام تصميم قابل لإعادة الاستخدام. عربي RTL، Vite + React + Tailwind + framer-motion.

> نسخة تجريبية غير رسمية للعرض فقط. الأسعار والصور استرشادية.

## التشغيل

```bash
npm install
npm run dev      # تطوير
npm run build    # إنتاج
npm run preview  # معاينة الإنتاج
```

## البنية

- `src/design/tokens.css` + `tokens.js` — كل التوكنز (ألوان/خط/مسافات/radii/ظلال)
- `src/components/` — مكوّنات قابلة لإعادة الاستخدام
- `src/features/tray/` — سلة طلبات تجريبية (من غير checkout)
- `src/sections/` + `src/pages/` — تركيب الصفحات
- `src/data/menu.js` — محتوى المنيو

كل التفاصيل في [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md).
