/* ============================================================
   KOMPYUTER TIZIMI — ELEKTRON KATALOG
   Ma’lumotlar bazasi: 12 ta qurilma, atamalar lug‘ati va sxema
   ============================================================ */
window.KATALOG_DATA = (function () {
  "use strict";

  const FALLBACK_IMG = "assets/img/nomalum.svg";

  const KATEGORIYALAR = [
    "Hisoblash",
    "Xotira",
    "Grafika va tasvir",
    "Quvvat va sovutish",
    "Kirish qurilmalari",
    "Korpus"
  ];

  const QURILMALAR = [
    {
      id: "protsessor",
      nomi: "Protsessor (CPU)",
      turi: "CPU",
      qisqa: "Kompyuterning asosiy hisoblash qurilmasi",
      kategoriya: "Hisoblash",
      mashhur: true,
      rasm: "assets/img/protsessor.svg",
      namuna: "Misol: 8 yadro / 16 oqim, 3.4–5.6 GHz",
      tavsif: "Markaziy protsessor — kompyuterning «miyasi». U dasturlar buyruqlarini bajaradi, hisoblashlarni amalga oshiradi va barcha qurilmalar ishini muvofiqlashtiradi.",
      vazifa: "Operatsion tizim, dasturlar va hisoblash vazifalarini bajarish; ma’lumotlarni qayta ishlash va boshqa qurilmalarga buyruq berish.",
      ishlash: "Protsessor buyruqlarni xotiradan olib, dekodlaydi va bajaradi. Har bir yadro bir vaqtning o‘zida bir yoki bir nechta oqimni (bir yadrodan ko‘p oqim texnologiyasi) bajara oladi. Yuqori taktsizlik va ko‘p yadro bir vaqtli ishlash imkonini beradi.",
      xususiyatlar: [
        ["Yadrolar va oqimlar", "6–24 yadro, 12–32 oqim"],
        ["Taktsizlik", "3.4 – 5.6 GHz (tezlatish rejimi)"],
        ["Kesh xotira", "Ikkinchi darajali: 1–2 MB, uchinchi darajali: 24–96 MB"],
        ["Uyalash turi", "LGA1700, AM5 va boshqalar"],
        ["Issiqlik ajratish", "65 – 125 Vt"],
        ["Ishlab chiqarish jarayoni", "5 – 10 nanometr"],
        ["Qo‘llab-quvvatlanadigan shinlar", "PCIe 5.0, DDR4 / DDR5"]
      ],
      imkoniyatlar: [
        "Ko‘p yadroli arxitektura video tahrirlashni tezlashtiradi",
        "Kesh xotira orqali ma’lumotlarga tezkor murojaat",
        "Ayrim modellarida o‘rnatilgan grafik yadrosi mavjud",
        "Yuklamaga qarab avtomatik tezlatish va energiya tejash",
        "Virtual mashinalar bilan ishlashni qo‘llab-quvvatlash"
      ],
      maslahat: "Ona plata uyasi bilan mosligini, yadrolar sonini va sovutish tizimi quvvatini tekshiring. Oddiy vazifalar uchun 6–8 yadro, montaj va modellashtirish uchun 12 va undan ko‘p yadro tavsiya etiladi.",
      kalitSozlar: ["protsessor", "cpu", "yadro", "ghz", "hisoblash", "kesh", "markaziy"]
    },
    {
      id: "ona-plata",
      nomi: "Ona plata (Motherboard)",
      turi: "Ona plata",
      qisqa: "Barcha qurilmalarni birlashtiruvchi asosiy taxta",
      kategoriya: "Hisoblash",
      mashhur: true,
      rasm: "assets/img/ona-plata.svg",
      namuna: "Misol: ATX formati, 4 ta xotira uysi, 2 ta tezkor disk uysi",
      tavsif: "Ona plata — kompyuterning asosiy taxtasi. Protsessor, operativ xotira, videokarta va boshqa barcha qismlar aynan shu plataga ulanib, o‘zaro aloqa qiladi.",
      vazifa: "Barcha qurilmalarni elektr va ma’lumot shinlari orqali bog‘lash, boshqaruv dasturi orqali tizimni sozlash va quvvatni taqsimlash.",
      ishlash: "Platadagi mis yo‘lakchalar orqali protsessor xotira, kengaytirish uyalari va boshqaruv chiplari bilan aloqa qiladi. Boshqaruv chipi qo‘shimcha portlar, tarmoq va ovoz ishini boshqaradi. Kompyuter yoqilganda platadagi boshqaruv dasturi qurilmalarni tekshirib, operatsion tizimni yuklaydi.",
      xususiyatlar: [
        ["O‘lcham formati", "ATX, Mikro-ATX, Mini-ITX"],
        ["Protsessor uyasi", "LGA1700, AM5 va boshqalar"],
        ["Xotira uyalari", "2–4 ta, jami 128–256 gigabaytgacha"],
        ["Kengaytirish uyalari", "PCIe x16, PCIe x1, tezkor disk uyalari"],
        ["Disk ulanishlari", "2–4 ta tezkor disk + 4–8 ta SATA"],
        ["Orqa panel", "USB, tarmoq, video va ovoz chiqishlari"],
        ["Quvvat ulagichlari", "24 pinli asosiy + 8 pinli protsessor"]
      ],
      imkoniyatlar: [
        "Barcha komponentlarni yagona markazga birlashtiradi",
        "Protsessorga barqaror quvvat beruvchi kuchlanish zanjiri",
        "Boshqaruv menyusida xotira, ventilyator va tezlikni sozlash",
        "Ayrim modellarida simsiz tarmoq va yuqori sifatli ovoz"
      ],
      maslahat: "Protsessor uyasi va xotira avlodi albatta mos bo‘lishi shart. Korpus o‘lchamiga mos format tanlang hamda tezkor disk uyalari va quvvat zanjiri sifatiga e’tibor bering.",
      kalitSozlar: ["ona plata", "motherboard", "plata", "uyalash", "chip", "atx", "boshqaruv"]
    },
    {
      id: "operativ-xotira",
      nomi: "Operativ xotira (RAM)",
      turi: "RAM",
      qisqa: "Vaqtinchalik ma’lumotlarni saqlaydigan tezkor xotira",
      kategoriya: "Xotira",
      mashhur: true,
      rasm: "assets/img/xotira-ram.svg",
      namuna: "Misol: 32 gigabayt (2×16), 5600 tezlik, ikki kanalli rejim",
      tavsif: "Operativ xotira — ishlab turgan dasturlar va ma’lumotlar uchun tezkor vaqtinchalik xotira. Kompyuter o‘chirilganda uning tarkibi yo‘qoladi.",
      vazifa: "Ochiq dasturlar, operatsion tizim va joriy ma’lumotlarni protsessorga tezkor yetkazib berish; diskka murojaat sonini kamaytirish.",
      ishlash: "Har bir xotira yacheykasi elektr zaryadi orqali nol yoki bir holatini saqlaydi. Protsessor manzil shinasi orqali kerakli baytga to‘g‘ridan-to‘g‘ri murojaat qiladi, shuning uchun operativ xotira diskdan yuzlab marta tezroq ishlaydi.",
      xususiyatlar: [
        ["Hajmi", "8 / 16 / 32 / 64 gigabayt va undan ko‘p"],
        ["Avlod", "DDR4 (1.2 volt) / DDR5 (1.1 volt)"],
        ["Ma’lumot almashish tezligi", "3200 – 7200 million uzatish/soniya"],
        ["Javob kechikishi", "Past kechikishli (CL16 – CL40)"],
        ["Shakl o‘lchami", "DIMM (noutbuklar uchun SO-DIMM)"],
        ["Ishlash rejimi", "Ikki kanalli yoki to‘rt kanalli"],
        ["Ulagich", "288 pinli (DDR5 DIMM)"]
      ],
      imkoniyatlar: [
        "Ikki kanalli rejim ma’lumot o‘tkazishni ikki barobar oshiradi",
        "Maxsus profillar orqali nominal tezlikni avtomatik sozlash",
        "Kam quvvat sarfi va past issiqlik ajratish",
        "Ko‘p dastur bir vaqtli ochilganda tizim sekinlashishining oldini oladi"
      ],
      maslahat: "Zamonaviy tizim uchun kamida 16 gigabayt, o‘yin va video tahrirlash uchun 32 gigabayt tavsiya etiladi. Ikkita bir xil modul olib, ikki kanalli rejimda ishlating.",
      kalitSozlar: ["operativ xotira", "ram", "ddr4", "ddr5", "xotira", "gigabayt", "ikki kanalli"]
    },
    {
      id: "videokarta",
      nomi: "Videokarta (GPU)",
      turi: "GPU",
      qisqa: "Grafik ma’lumotlarni qayta ishlovchi qurilma",
      kategoriya: "Grafika va tasvir",
      mashhur: true,
      rasm: "assets/img/videokarta.svg",
      namuna: "Misol: 8 gigabayt videoxotira, ikki ventilyatorli",
      tavsif: "Grafik protsessor — tasvirni ekranga chiqarish, uch o‘lchamli grafika, video tahrirlash va murakkab hisoblashlarni bajaruvchi ixtisoslashgan qurilma.",
      vazifa: "O‘yinlar, animatsiya va video renderini tezlashtirish; monitoriga tasvir signalini uzatish.",
      ishlash: "Videokarta minglab kichik hisoblash yadrolariga ega bo‘lib, bir xil turdagi amallarni parallel bajarishga mo‘ljallangan. Videoxotirada tasvir va tekstura ma’lumotlari saqlanadi, so‘ng chiqish portlari orqali ekranga uzatiladi.",
      xususiyatlar: [
        ["Videoxotira", "6 – 24 gigabayt"],
        ["Xotira shinasi kengligi", "128 – 384 bit"],
        ["Ulanish uyasi", "PCIe x16"],
        ["Hisoblash yadrolari", "2000 – 10 000 dan ortiq"],
        ["Quvvat sarfi", "75 – 450 vatt"],
        ["Chiqish portlari", "HDMI, DisplayPort"],
        ["Qo‘shimcha imkoniyatlar", "Nur va soyalarni hisoblash, kadrni yaxshilash"]
      ],
      imkoniyatlar: [
        "Minglab yadrolar bilan parallel hisoblash",
        "Real vaqtda nur, aks va soyalarni hisoblash",
        "Sun’iy intellekt yordamida kadr sifatini oshirish",
        "Video kodlash va ochishni apparat darajasida tezlashtirish",
        "Bir nechta monitorni bir vaqtda ulash"
      ],
      maslahat: "Monitor o‘lchami va tasvir aniqligiga hamda quvvat bloki imkoniyatiga qarab tanlang. Kartaning uzunligi korpusga sig‘ishini oldindan o‘lchang.",
      kalitSozlar: ["videokarta", "gpu", "grafika", "videoxotira", "render", "oyin", "monitor"]
    },
    {
      id: "qattiq-disk",
      nomi: "Qattiq disk (HDD)",
      turi: "HDD",
      qisqa: "Ma’lumotlarni doimiy saqlaydigan mexanik qurilma",
      kategoriya: "Xotira",
      mashhur: false,
      rasm: "assets/img/qattiq-disk.svg",
      namuna: "Misol: 1 terabayt, 7200 aylanish/daqiqa",
      tavsif: "Qattiq disk — magnitli plastinalarda ma’lumotni doimiy saqlaydigan mexanik qurilma. Elektr o‘chganda ham fayllaringiz saqlanib qoladi.",
      vazifa: "Operatsion tizim, dasturlar, fotosurat, video va hujjatlarni uzoq muddatli saqlash; katta hajmli arxiv yaratish.",
      ishlash: "Plastinalar yuqori tezlikda aylanadi, o‘qish va yozish boshchasi magnit qatlamdagi kichik sohalarni o‘zgartirib ma’lumot yozadi yoki o‘qiydi. Harakatlanuvchi qismlar borligi sababli tezkor diskdan sekinroq, lekin arzon va sig‘imi katta.",
      xususiyatlar: [
        ["Sig‘im", "500 gigabayt – 20 terabayt va undan ko‘p"],
        ["Aylanish tezligi", "5400 / 7200 / 10000 aylanish daqiqasiga"],
        ["Ulanish", "SATA III (sekundiga 6 gigabit)"],
        ["Javob vaqti", "8 – 15 millisekund"],
        ["Ma’lumot uzatish", "80 – 220 megabayt/soniya"],
        ["Bufer xotira", "64 – 256 megabayt"],
        ["O‘lcham", "3.5 dyuym yoki 2.5 dyuym"]
      ],
      imkoniyatlar: [
        "Har bir gigabayt narxi eng arzon — katta arxiv uchun qulay",
        "Bir necha terabaytgacha bo‘lgan katta sig‘im",
        "To‘g‘ri sharoitda uzoq muddatli ishonchli saqlash",
        "Zaxira nusxa va media kutubxona yaratishga mos"
      ],
      maslahat: "Tizim va dasturlarni tezkor diskka, katta hajmli arxiv va filmlarni qattiq diskka joylashtiring. Ish paytida diskka zarba berishdan saqlaning.",
      kalitSozlar: ["qattiq disk", "hdd", "plastina", "arxiv", "magnit", "sata", "terabayt"]
    },
    {
      id: "ssd",
      nomi: "SSD xotira",
      turi: "SSD",
      qisqa: "Tezkor va jim ma’lumot saqlash qurilmasi",
      kategoriya: "Xotira",
      mashhur: true,
      rasm: "assets/img/ssd.svg",
      namuna: "Misol: 1 terabayt, 1 terabayt/soniyagacha o‘qish tezligi",
      tavsif: "Qattiq holatdagi disk — harakatlanuvchi mexanik qismlarsiz, flesh-xotira asosida ishlaydigan zamonaviy saqlash qurilmasi. Kompyuterni bir necha soniyada yoqadi.",
      vazifa: "Operatsion tizim, dasturlar va o‘yinlarni juda tez yuklash; fayllarga tezkor kirish orqali tizim tezligini oshirish.",
      ishlash: "Ma’lumot flesh mikrosxemalarida tranzistorlar orqali saqlanadi. Boshqaruv chipi ma’lumotni bir nechta kanal bo‘yicha parallel o‘qiydi, shuning uchun mexanik diskdan ancha tez va mutlaqo jim ishlaydi.",
      xususiyatlar: [
        ["Sig‘im", "256 gigabayt – 8 terabayt"],
        ["Shakl o‘lchami", "M.2 yoki 2.5 dyuym"],
        ["Ulanish", "NVMe yoki SATA III"],
        ["O‘qish tezligi", "550 – 14 000 megabayt/soniya"],
        ["Yozish tezligi", "500 – 12 000 megabayt/soniya"],
        ["Chidamlilik ko‘rsatkichi", "150 – 1200 terabayt yozish hajmi"],
        ["Xizmat muddati", "Taxminan 5 – 10 yil"]
      ],
      imkoniyatlar: [
        "Harakatlanuvchi qismlar yo‘q — zarbaga chidamli va jim",
        "Tez yuklash: tizim 10–20 soniyada ishga tushadi",
        "Kam quvvat sarfi va past issiqlik ajratish",
        "O‘yinlar va video tahrirlashda kutish vaqtini kamaytiradi"
      ],
      maslahat: "Ona platadagi tezkor disk uyasi qaysi avlodni qo‘llab-quvvatlashini tekshiring. Bo‘sh joyni doimo 10–15 foiz atrofida saqlab turing.",
      kalitSozlar: ["ssd", "tezkor disk", "nvme", "flesh", "m.2", "tezlik", "saqlash"]
    },
    {
      id: "quvvat-bloki",
      nomi: "Quvvat bloki (PSU)",
      turi: "PSU",
      qisqa: "Barcha qurilmalarga elektr energiyasini taqsimlaydi",
      kategoriya: "Quvvat va sovutish",
      mashhur: false,
      rasm: "assets/img/quvvat-bloki.svg",
      namuna: "Misol: 750 vatt, oltin samaradorlik, ajratiladigan kabellar",
      tavsif: "Quvvat manbai — tarmoqdagi o‘zgaruvchan tokini kompyuter qurilmalari talab qiladigan past kuchlanishli doimiy tokka aylantiradi.",
      vazifa: "Ona plata, protsessor, videokarta, disklar va ventilyatorlarga barqaror hamda xavfsiz elektr energiyasini yetkazib berish.",
      ishlash: "O‘zgaruvchan tok to‘g‘rilagich orqali doimiy tokka o‘zgartiriladi, keyin transformator va filtrlar yordamida kerakli kuchlanishlar hosil qilinadi. Sifatli blok kuchlanish o‘zgarishi va qisqa tutashuvdan himoya qiladi.",
      xususiyatlar: [
        ["Quvvat", "450 – 1200 vatt (tavsiya: 550–850 vatt)"],
        ["Samaradorlik darajasi", "Bronza / Oltin / Platina / Titan"],
        ["Standart", "ATX, ATX 3.0 / 3.1"],
        ["Asosiy liniya", "+12 volt (protsessor va videokarta uchun)"],
        ["Ulagichlar", "24 pinli, 8 pinli, disk va videokarta ulagichlari"],
        ["Kabellar", "To‘liq ajratiladigan yoki qattiq"],
        ["Himoya tizimi", "Ortiqcha kuchlanish, tok va qisqa tutashuvdan himoya"]
      ],
      imkoniyatlar: [
        "Barqaror kuchlanish qimmatli qismlarni himoya qiladi",
        "Yuqori samaradorlik kamroq issiqlik va elektr sarfini beradi",
        "Ajratiladigan kabellar korpus ichida tartib yaratadi",
        "Past yuklamada ventilyator jim yoki to‘xtab ishlaydi"
      ],
      maslahat: "Jami quvvat sarfidan 25–30 foiz zaxira bilan tanlang. Sertifikatsiz arzon blok videokarta yoki ona platani shikastlashi mumkin.",
      kalitSozlar: ["quvvat bloki", "psu", "vatt", "tok", "elektr", "samaradorlik", "kabel"]
    },
    {
      id: "sovutish-tizimi",
      nomi: "Sovutish tizimi",
      turi: "Sovutish",
      qisqa: "Protsessor va qismlarning haddan tashqari qizishini oldini oladi",
      kategoriya: "Quvvat va sovutish",
      mashhur: false,
      rasm: "assets/img/sovutish.svg",
      namuna: "Misol: mis quvurli minorali sovutgich yoki suyuqlikli sovutish",
      tavsif: "Sovutish tizimi protsessor, videokarta va boshqa issiq qismlardan issiqlikni chiqarib, ularning barqaror ish haroratini saqlab turadi.",
      vazifa: "Issiqlikni tezda tarqatish, qizib ketishdan himoya qilish va yuqori yuklamada tizim tezligini saqlab qolish.",
      ishlash: "Protsessor yuzasiga o‘rnatilgan metall asos issiqlikni oladi, mis quvurlar orqali alyuminiy plastinkalarga uzatadi, ventilyator esa havoni haydab issiqlikni tashqariga chiqaradi. Suyuqlikli tizimda issiqlik suyuqlik orqali radiatorga ko‘chiriladi.",
      xususiyatlar: [
        ["Turlari", "Havoli minorali, suyuqlikli, pasitiv sovutish"],
        ["Yetarlicha quvvat", "150 – 250 vatt issiqlikni tarqatish"],
        ["Ventilyator o‘lchami", "92 / 120 / 140 millimetr"],
        ["Issiqlik o‘tkazgich", "Mis quvurlar yoki suyuqlik konturi"],
        ["Termal interfeys", "Termal pasta yoki termal prokladka"],
        ["Shovqin darajasi", "15 – 35 desibel"],
        ["Xizmat ko‘rsatish", "Changdan tozalash, kerak bo‘lsa pasta almashtirish"]
      ],
      imkoniyatlar: [
        "Protsessorning doimiy yuqori tezlikda ishlashini ta’minlaydi",
        "Qizib ketish sababli tizim o‘chib qolishining oldini oladi",
        "Kam shovqinli rejim va avtomatik tezlikni sozlash",
        "Kompyuterning umumiy xizmat muddatini uzaytiradi"
      ],
      maslahat: "Protsessor issiqlik ajratishiga mos sovutgich tanlang va korpusda havo kirish hamda chiqish yo‘lini to‘g‘ri tashkil eting. Yiliga bir marta changdan tozalab turing.",
      kalitSozlar: ["sovutish", "ventilyator", "issiqlik", "radiator", "termal pasta", "sovutgich"]
    },
    {
      id: "monitor",
      nomi: "Monitor",
      turi: "Monitor",
      qisqa: "Tasvirni ekranda ko‘rsatuvchi chiqish qurilmasi",
      kategoriya: "Grafika va tasvir",
      mashhur: true,
      rasm: "assets/img/monitor.svg",
      namuna: "Misol: 27 dyuym, 2560×1440, 144 gerts",
      tavsif: "Monitor — videokartadan kelgan signalni ko‘rinadigan tasvirga aylantiruvchi chiqish qurilmasi. U foydalanuvchi va kompyuter o‘rtasidagi asosiy ko‘rish interfeysidir.",
      vazifa: "Matn, grafika, video va o‘yin tasvirini real vaqtda ko‘rsatish; rang va harakat sifatini ta’minlash.",
      ishlash: "Videokarta HDMI yoki DisplayPort orqali kadrni uzatadi. Ekrandagi millionlab piksel har biri qizil, yashil va ko‘k elementlardan iborat bo‘lib, orqa yorug‘lik yordamida rang hosil qiladi.",
      xususiyatlar: [
        ["Ekran o‘lchami", "21.5 – 34 dyuym va undan katta"],
        ["Tasvir aniqligi", "To‘liq yuqori aniqlik, 1440p, 4K"],
        ["Matritsa turi", "IPS (ranglar), VA (kontrast), OLED"],
        ["Yangilanish tezligi", "60 / 75 / 144 / 165 / 240 gerts"],
        ["Javob vaqti", "1 – 5 millisekund"],
        ["Ulagichlar", "HDMI, DisplayPort"],
        ["Qo‘shimcha", "Kadr sinxronizatsiyasi, sozlanadigan tayanch"]
      ],
      imkoniyatlar: [
        "Keng ko‘rish burchagi va aniq ranglar",
        "Yuqori yangilanish tezligi o‘yinlarda silliq harakat beradi",
        "Kadr yirtqilanishining oldini oluvchi sinxronizatsiya",
        "Balandlik va burchak bo‘yicha sozlanadigan tayanch",
        "Ko‘zni himoyalash: past yorug‘lik va miltillashsiz rejim"
      ],
      maslahat: "Dasturlash va ofis ishlari uchun 24–27 dyuymli aniq rangli ekran, o‘yinlar uchun 144 gerts va undan yuqori, dizayn uchun keng rang qamrovli monitor tanlang.",
      kalitSozlar: ["monitor", "ekran", "piksel", "gerts", "ips", "hdmi", "tasvir"]
    },
    {
      id: "klaviatura",
      nomi: "Klaviatura",
      turi: "Klaviatura",
      qisqa: "Matn va buyruqlar kiritish qurilmasi",
      kategoriya: "Kirish qurilmalari",
      mashhur: false,
      rasm: "assets/img/klaviatura.svg",
      namuna: "Misol: mexanik yoki membranali, 104 tugma",
      tavsif: "Klaviatura — foydalanuvchidan matn, raqam va boshqaruv buyruqlarini kompyuterga kirituvchi asosiy kirish qurilmasi.",
      vazifa: "Yozish, dasturlash, klaviatura qisqa yo‘llari orqali dasturlarni boshqarish va tizim sozlamalariga kirish.",
      ishlash: "Tugma bosilganda kontakt yopiladi yoki mexanik tugmada signal hosil bo‘ladi. Klaviatura ichidagi boshqaruv chipi qaysi tugma bosilganini aniqlab, kompyuterga kod yuboradi; operatsion tizim esa bu kodni belgiga aylantiradi.",
      xususiyatlar: [
        ["Tugmalar turi", "Mexanik, membranali, qaychi mexanizmli"],
        ["Tugmalar soni", "87 ( ixcham ) / 104 / to‘liq"],
        ["Ulanish", "USB yoki simsiz (radioto‘lqin / Bluetooth)"],
        ["Tugma bosish kuchi", "35 – 60 gramm"],
        ["Yoritish", "Bir rangli yoki ko‘p rangli orqa yoritish"],
        ["Qo‘shimcha tugmalar", "Funktsional va raqamli blok"],
        ["Material", "Plastik yoki alyuminiy korpus"]
      ],
      imkoniyatlar: [
        "Tez va aniq matn kiritish",
        "Qisqa yo‘l tugmalari bilan ish samaradorligini oshirish",
        "Mexanik tugmalarda uzoq xizmat muddati va aniq javob",
        "Orqa yoritish yorug‘lik kam xonalarda qulaylik yaratadi"
      ],
      maslahat: "Uzoq vaqt yozadigan bo‘lsangiz, qo‘lingizga mos balandlikdagi va jim mexanik tugmali klaviatura tanlang. O‘zbekcha harflar (o‘, g‘) tugmalarini tekshiring.",
      kalitSozlar: ["klaviatura", "tugma", "matn", "kiritish", "mexanik", "usb"]
    },
    {
      id: "sichqoncha",
      nomi: "Sichqoncha",
      turi: "Sichqoncha",
      qisqa: "Kursor va interfeysni boshqarish qurilmasi",
      kategoriya: "Kirish qurilmalari",
      mashhur: false,
      rasm: "assets/img/sichqoncha.svg",
      namuna: "Misol: optik, 1600–6400 nuqta/duym, qo‘shimcha tugmalar",
      tavsif: "Sichqoncha — ekrandagi kursorni boshqarish, elementlarni tanlash va dasturlar bilan ishlash uchun mo‘ljallangan ko‘rsatkich qurilmasi.",
      vazifa: "Kursor harakatini boshqarish, bosish, aylantirish va qo‘shimcha buyruqlar berish.",
      ishlash: "Optik sensor yuzani minglab marta suratga olib, harakat yo‘nalishi va masofasini aniqlaydi. Bu ma’lumot kompyuterga uzatiladi va kursor mos ravishda siljiydi. Simsiz modellar ma’lumotni qabul qiluvchi orqali yuboradi.",
      xususiyatlar: [
        ["Sensor turi", "Optik yoki lazerli"],
        ["Sezgirlik", "800 – 26 000 nuqta/duym"],
        ["Tugmalar", "2 asosiy, g‘ildirak va qo‘shimcha tugmalar"],
        ["Ulanish", "Simli USB yoki simsiz"],
        ["So‘rov tezligi", "125 – 1000 gerts"],
        ["Og‘irlik", "60 – 120 gramm"],
        ["Quvvat", "Batareya yoki akkumulyator (simsiz)"]
      ],
      imkoniyatlar: [
        "Aniq va silliq kursor boshqaruvi",
        "Sozlanadigan sezgirlik turli vazifalarga moslashadi",
        "Qo‘shimcha tugmalar o‘yin va dizayn dasturlarida qulay",
        "Ergonomik shakl qo‘l charchoqini kamaytiradi"
      ],
      maslahat: "Qo‘l kaftingizga mos o‘lcham va ergonomik shakl tanlang. O‘yin uchun yuqori sezgirlik va past vazn, ofis ishi uchun jim va qulay model ma’qul.",
      kalitSozlar: ["sichqoncha", "kursor", "sensor", "boshqarish", "g‘ildirak", "kirish"]
    },
    {
      id: "kompyuter-korpusi",
      nomi: "Kompyuter korpusi",
      turi: "Korpus",
      qisqa: "Barcha qismlarni joylashtiradigan va himoya qiluvchi quti",
      kategoriya: "Korpus",
      mashhur: false,
      rasm: "assets/img/korpus.svg",
      namuna: "Misol: o‘rta minorali, shisha yon devorli, 3 ta ventilyator",
      tavsif: "Kompyuter korpusi — ona plata, quvvat bloki, disklar, videokarta va sovutish tizimini o‘z ichiga joylashtiradigan, ularni chang va shikastlanishdan himoya qiluvchi qurilma.",
      vazifa: "Qismlarni mahkam o‘rnatish, havo aylanishini ta’minlash, changdan himoya qilish va tashqi ulagichlarni qulay joylashtirish.",
      ishlash: "Korpus ichida maxsus o‘rnatish nuqtalari va ventilyator joylari mavjud. Old va pastki qismdan salqin havo kiradi, orqa hamda yuqori qismdan esa issiq havo chiqariladi. Shisha yon devor qismlarni ko‘rish imkonini beradi.",
      xususiyatlar: [
        ["Format", "To‘liq minorali, o‘rta minorali, ixcham"],
        ["Mos ona plata", "ATX, Mikro-ATX, Mini-ITX"],
        ["Videokarta uzunligi", "300 – 420 millimetrgacha"],
        ["Ventilyator joylari", "Old, orqa, yuqori va pastki panellar"],
        ["Yon devor", "Metall yoki shaffof shisha"],
        ["Old panel", "USB, ovoz, quvvat tugmasi va tarmoq filtri"],
        ["Chang himoyasi", "Olinadigan chang filtrlari"]
      ],
      imkoniyatlar: [
        "Barcha komponentlarga xavfsiz o‘rnatish maydoni",
        "To‘g‘ri havo oqimi orqali qismlarni salqin saqlash",
        "Kabellarni yashirish va tartibli joylashtirish imkoniyati",
        "Chang filtrlari va oson tozalanadigan panellar"
      ],
      maslahat: "Ona plata formati, videokarta uzunligi va sovutgich balandligi korpusga sig‘ishini oldindan tekshiring. Kamida 2–3 ta ventilyator o‘rnatib, havo kirish va chiqishini muvozanatlang.",
      kalitSozlar: ["korpus", "quti", "ventilyator", "havo oqimi", "shisha", "kompyuter"]
    }
  ];

  /* Atamalar lug‘ati — barcha izohlar o‘zbek tilida */
  const ATAMALAR = [
    { atama: "Protsessor", izoh: "Kompyuterning asosiy hisoblash qurilmasi; dasturlar buyruqlarini bajaradi va boshqa qismlarni boshqaradi." },
    { atama: "Yadro", izoh: "Protsessor ichidagi mustaqil hisoblash qismi. Yadro ko‘p bo‘lsa, bir vaqtning o‘zida ko‘proq vazifa bajariladi." },
    { atama: "Taktsizlik", izoh: "Protsessorning bir soniyada bajaradigan ish sikllari soni; gigagerts bilan o‘lchanadi." },
    { atama: "Kesh xotira", izoh: "Protsessor yonida joylashgan juda tezkor kichik xotira; ko‘p ishlatiladigan ma’lumotlarni saqlaydi." },
    { atama: "Operativ xotira", izoh: "Ishlayotgan dasturlar uchun vaqtinchalik tezkor xotira; elektr o‘chganda ma’lumot yo‘qoladi." },
    { atama: "Flesh-xotira", izoh: "Elektr o‘chganda ham ma’lumotni saqlaydigan, harakatlanuvchi qismsiz xotira turi." },
    { atama: "Videoxotira", izoh: "Videokarta ichidagi tasvir va hisoblash ma’lumotlari uchun mo‘ljallangan tezkor xotira." },
    { atama: "Ona plata", izoh: "Barcha qurilmalar ulanadigan va ularni o‘zaro bog‘laydigan asosiy elektron taxta." },
    { atama: "Shina", izoh: "Qurilmalar o‘rtasida ma’lumot yoki quvvat uzatuvchi yo‘lakchalar to‘plami." },
    { atama: "Uyalash turi", izoh: "Protsessor yoki qurilmaning plataga ulanish shakli va kontaktlar joylashuvi." },
    { atama: "Quvvat bloki", izoh: "Tarmoq tokini kompyuter qismlari uchun xavfsiz past kuchlanishga aylantiruvchi qurilma." },
    { atama: "Issiqlik ajratish", izoh: "Qurilma ish paytida ajratadigan issiqlik miqdori; vatt bilan o‘lchanadi." },
    { atama: "Termal pasta", izoh: "Protsessor va sovutgich orasidagi bo‘shliqni to‘ldirib, issiqlik uzatishni yaxshilaydigan modda." },
    { atama: "Piksel", izoh: "Ekran tasvirini tashkil etuvchi eng kichik rangli nuqta." },
    { atama: "Yangilanish tezligi", izoh: "Monitor bir soniyada tasvirni necha marta yangilashi; gerts bilan o‘lchanadi." },
    { atama: "Kirish qurilmasi", izoh: "Foydalanuvchi buyrug‘ini kompyuterga uzatuvchi qurilma: klaviatura, sichqoncha va boshqalar." },
    { atama: "Chiqish qurilmasi", izoh: "Kompyuter natijasini foydalanuvchiga ko‘rsatuvchi qurilma: monitor, bosma qurilma va boshqalar." },
    { atama: "Boshqaruv dasturi", izoh: "Ona platada saqlanadigan va kompyuter yoqilganda qurilmalarni tekshirib, tizimni ishga tushiruvchi dastur." }
  ];

  /* «Kompyuter qanday ishlaydi?» interaktiv sxemasi */
  const SXEMA = {
    tugunlar: [
      {
        id: "ona-plata",
        nomi: "Ona plata",
        qisqa: "Barcha qismlarni bog‘laydi",
        rasm: "assets/img/ona-plata.svg",
        vazifa: "Barcha qurilmalarni o‘zaro ulaydi va ular o‘rtasida ma’lumot hamda quvvat uzatadi.",
        aloqa: "Protsessor, operativ xotira va videokarta bevosita plataga o‘rnatiladi.",
        izoh: "Bu — kompyuterni yagona tizimga aylantiruvchi asosiy yo‘l. plata bo‘lmasa, qismlar bir-biri bilan «gaplasholmaydi»."
      },
      {
        id: "protsessor",
        nomi: "Protsessor",
        qisqa: "Buyruqlarni bajaradi",
        rasm: "assets/img/protsessor.svg",
        vazifa: "Dastur buyruqlarini o‘qiydi, hisoblaydi va qaror qabul qiladi.",
        aloqa: "Operativ xotiradan ma’lumot oladi, natijani videokartaga yoki disklarga uzatadi.",
        izoh: "Foydalanuvchi bosgan tugma yoki ochilgan dastur avval protsessor tomonidan qayta ishlanadi."
      },
      {
        id: "operativ-xotira",
        nomi: "Operativ xotira",
        qisqa: "Joriy ma’lumotlarni saqlaydi",
        rasm: "assets/img/xotira-ram.svg",
        vazifa: "Hozir ishlayotgan dasturlar va ma’lumotlarni protsessorga tezkor yetkazib beradi.",
        aloqa: "Protsessor bilan bevosita almashadi; diskdagi ma’lumot avval shu yerga yuklanadi.",
        izoh: "Xotira qancha ko‘p va tez bo‘lsa, bir vaqtda shuncha ko‘p dastur sekinlashmasdan ishlaydi."
      },
      {
        id: "videokarta",
        nomi: "Videokarta",
        qisqa: "Tasvirni hosil qiladi",
        rasm: "assets/img/videokarta.svg",
        vazifa: "Hisoblangan natijani tasvirga aylantirib, monitoriga yuboradi.",
        aloqa: "Protsessordan ko‘rsatma oladi va tayyor kadrni monitor orqali ekranga chiqaradi.",
        izoh: "Siz ko‘rayotgan har bir harf, tugma va o‘yin kadrini aynan videokarta tayyorlaydi."
      }
    ],
    qadamlar: [
      {
        sarlavha: "1-qadam. Buyruq beriladi",
        matn: "Foydalanuvchi klaviatura yoki sichqoncha orqali buyruq beradi. Signal ona plata orqali protsessorga yetib boradi.",
        faol: ["ona-plata"]
      },
      {
        sarlavha: "2-qadam. Ma’lumot olinadi",
        matn: "Protsessor kerakli dastur va ma’lumotlarni doimiy diskdan operativ xotiraga yuklaydi, so‘ng ulardan foydalanadi.",
        faol: ["protsessor", "operativ-xotira"]
      },
      {
        sarlavha: "3-qadam. Hisoblash bajariladi",
        matn: "Protsessor buyruqlarni bajaradi, natijani tekshiradi va keyingi amal uchun operativ xotirada saqlaydi.",
        faol: ["protsessor", "operativ-xotira", "ona-plata"]
      },
      {
        sarlavha: "4-qadam. Natija ekranga chiqadi",
        matn: "Tayyor natija ona plata shinasi orqali videokartaga uzatiladi; videokarta kadrni tayyorlab monitorga chiqaradi.",
        faol: ["ona-plata", "videokarta"]
      }
    ]
  };

  return {
    FALLBACK_IMG,
    KATEGORIYALAR,
    QURILMALAR,
    ATAMALAR,
    SXEMA,
    getQurilma: function (id) {
      return QURILMALAR.find(function (q) { return q.id === id; }) || null;
    },
    rasmManbili: function (manzil) {
      return manzil && typeof manzil === "string" && manzil.trim()
        ? manzil.trim()
        : FALLBACK_IMG;
    }
  };
})();
