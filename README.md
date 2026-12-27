# Boston Taxi 🚕
Bo‘ston tumani uchun zamonaviy taksi buyurtma ilovasi.

## Hozirgi MVP
- React + Vite asosidagi moslashuvchan web interfeys
- Sariq-qora professional dizayn
- Olib ketish va borish manzillarini kiritish
- Standart, Komfort va Biznes tariflari
- Masofa bo‘yicha taxminiy narx hisoblash
- Telefon raqami bilan buyurtma shakli
- Buyurtma tasdig‘i va holat oynasi
- PWA manifest
- Android uchun Capacitor konfiguratsiyasi

## Ishga tushirish
Node.js 20 yoki undan yangiroq versiyasini o‘rnating.

```bash
npm install
npm run dev
```

Production build:
```bash
npm run build
```

## Android loyihasini yaratish
Android Studio va Android SDK kerak bo‘ladi.

```bash
npm install
npx cap add android
npm run android:sync
npm run android:open
```

Agar `android` papkasi allaqachon yaratilgan bo‘lsa, `npx cap add android` buyrug‘ini qayta ishlatmang.

## Muhim
Hozirgi versiya — ishlaydigan interfeys va demo buyurtma oqimiga ega MVP. Haqiqiy haydovchi topish, jonli GPS/xarita, SMS tasdiqlash, server, to‘lov va admin panel keyingi bosqichlarda backend hamda tegishli xizmatlar ulangandan so‘ng ishlaydi. Narx hozircha foydalanuvchi kiritgan taxminiy masofa asosida hisoblanadi.