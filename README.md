# 🎵 سیلون · Sillon (source)

پخش‌کننده موسیقی سبک برای اندروید، ساخته‌شده با React + Vite + Capacitor.

## ساختار
- `src/` — رابط کاربری (TypeScript/React)
- `android/` — پروژه اندروید Capacitor و پلاگین‌های بومی (اسکن رسانه، نوتیفیکیشن پخش، کاور آلبوم)
- `src/data/changelog.ts` — تغییرات نسخه (باید با `versionName`/`versionCode` در `android/app/build.gradle` یکی باشد)

## اجرا
```bash
npm install
npm run dev          # نسخه وب
npm run build && npx cap sync android
```

## انتشار
یک تگ `vX.Y.Z` پوش کنید؛ GitHub Actions نسخه امضاشده APK/AAB را می‌سازد و در مخزن عمومی [Dictator-D/Sillon](https://github.com/Dictator-D/Sillon/releases) منتشر می‌کند.

Secrets: `SILLON_STORE_PASSWORD`, `SILLON_KEY_PASSWORD`, `SILLON_KEY_ALIAS`, `RELEASE_TOKEN` (کلید امضا رمزنگاری‌شده در `android/keystore/`).
