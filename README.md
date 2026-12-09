<div align="center">

<img src="docs/banner.png" alt="سیلون" width="100%">

# سیلون · Sillon

**پخش‌کننده موسیقی سبک و زیبا برای اندروید**

[![Latest release](https://img.shields.io/github/v/release/Dictator-D/Sillon?label=آخرین%20نسخه&color=e11d48)](https://github.com/Dictator-D/Sillon/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Dictator-D/Sillon/total?color=14b8a6)](https://github.com/Dictator-D/Sillon/releases)
![Android](https://img.shields.io/badge/Android-7.0%2B-3ddc84?logo=android&logoColor=white)

</div>

<div dir="rtl">

## ویژگی‌ها
- اسکن خودکار آهنگ‌های گوشی
- نمایش کاور آلبوم و رنگ‌بندی پویا
- نوتیفیکیشن پخش با کنترل کامل و نوار پیشرفت
- مینی‌پلیر و فهرست‌های سریع
- کاملاً فارسی

## دانلود
آخرین APK امضاشده را از [Releases](https://github.com/Dictator-D/Sillon/releases/latest) بگیرید یا از مایکت نصب کنید.

</div>

---

<div dir="rtl">

## 🛠️ برای توسعه‌دهنده‌ها

پخش‌کننده موسیقی سبک برای اندروید، ساخته‌شده با React + Vite + Capacitor.

### ساختار
- `src/` — رابط کاربری (TypeScript/React)
- `android/` — پروژه اندروید Capacitor و پلاگین‌های بومی (اسکن رسانه، نوتیفیکیشن پخش، کاور آلبوم)
- `src/data/changelog.ts` — تغییرات نسخه (باید با `versionName`/`versionCode` در `android/app/build.gradle` یکی باشد)

### اجرا
```bash
npm install
npm run dev          # نسخه وب
npm run build && npx cap sync android
```

### انتشار
یک تگ `vX.Y.Z` پوش کنید؛ GitHub Actions نسخه امضاشده APK/AAB را می‌سازد و در بخش [Releases](https://github.com/Dictator-D/Sillon/releases) منتشر می‌کند.

Secrets: `SILLON_KEYSTORE_BASE64`, `SILLON_STORE_PASSWORD`, `SILLON_KEY_PASSWORD`, `SILLON_KEY_ALIAS`, `FIREBASE_CONFIG_JSON` — همه کلیدها فقط در GitHub Secrets هستند، نه در کد.

</div>
