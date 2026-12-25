# KOMPYUTER TIZIMI — ELEKTRON KATALOG

Kompyuter tizimi qurilmalari, ularning vazifalari va texnik imkoniyatlarini o‘rganuvchi
interaktiv elektron katalog. **Faqat HTML, CSS va oddiy JavaScript** — freymvork,
tashqi kutubxona va internet talab qilinmaydi.

## Tez boshlash

- **Bitta fayl shaklida:** `kompyuter-katalog.html` ni ikki marta bosing.
  CSS, JavaScript, 12 ta qurilma ma’lumoti va barcha rasmlar shu fayl ichiga jamlangani
  uchun uni yolg‘iz ko‘chirib yoki do‘stingizga yuborib ishlatishingiz mumkin.
- **To‘liq loyiha shaklida:** `index.html` ni oching; alohida qurilma sahifasi
  `qurilma.html?id=protsessor` ko‘rinishida ishlaydi.

## Fayl tuzilmasi

```
index.html                 Bosh sahifa, katalog, sxema, lug‘at, loyiha haqida
qurilma.html               Alohida qurilma sahifasi (?id=...)
kompyuter-katalog.html     Hamma narsa bitta faylda (mustaqil nusxa)
assets/css/styles.css      Dizayn, qorong‘i/yorug‘ mavzu, 860px mobil moslashuv
assets/js/data.js          12 ta qurilma, FALLBACK_IMG, lug‘at va sxema ma’lumotlari
assets/js/app.js           Bosh sahifa funksiyalari
assets/js/detail.js        Modal, alohida sahifa va rasm zaxirasi
assets/img/*.svg           12 ta qurilma rasmi + nomalum.svg zaxira tasviri
README.md                  Qo‘llanma
```

## Katalogdagi 12 ta qurilma

Protsessor (CPU), Ona plata (Motherboard), Operativ xotira (RAM), Videokarta (GPU),
Qattiq disk (HDD), SSD xotira, Quvvat bloki (PSU), Sovutish tizimi, Monitor,
Klaviatura, Sichqoncha, Kompyuter korpusi.

## Imkoniyatlar

- Bosh sahifa: «Kompyuter dunyosini kashf eting», «Katalogni ko‘rish», mashhur qurilmalar.
- Qidiruv + 6 ta bo‘lim filtri + saralash + bo‘sh natija xabari + filtrlarni tiklash.
- Har bir qurilmada «Batafsil ma’lumot» (modal) va «Sahifa» (`qurilma.html?id=...`).
- «Kompyuter qanday ishlaydi?» interaktiv sxemasi: 4 tugun va 4 bosqichli jarayon.
- «Atamalar lug‘ati» (18 atama, qidiruv bilan), «Loyiha haqida» va pastki qism.
- Saqlanganlar, rasmni kattalashtirish, qorong‘i/yorug‘ ko‘rinish, klaviatura qisqa yo‘llari (`/` — qidiruv, `Esc` — yopish).
- 860 px dan kichik ekranlar uchun mobil menyu va moslashuvchan joylashuv.

## Rasm havolalari

Barcha qurilmalarning rasm manzillari `assets/js/data.js` ichida to‘liq yozilgan.
Agar biror rasm yuklanmasa, `window.DETAIL` dagi umumiy xatolik himoyasi uni
`FALLBACK_IMG` (`assets/img/nomalum.svg`) bilan almashtiradi — bo‘sh yoki 404 rasm qolmaydi.

## Himoya matni

> Ushbu loyihada kompyuter tizimi qurilmalari va ularning texnik imkoniyatlarini
> o‘rganuvchi elektron katalog yaratildi. Katalog orqali foydalanuvchilar kompyuterning
> asosiy qismlari, ularning vazifalari va texnik xususiyatlari bilan tanishishlari mumkin.
> Loyiha HTML, CSS va JavaScript dasturlash texnologiyalari yordamida ishlab chiqildi.
> Maqsad — oddiy referat emas, haqiqiy ishlaydigan elektron katalog yaratish.
