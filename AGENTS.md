# TALABA+ — AI AGENT UCHUN TO'LIQ TOPSHIRIQ (Web + Android)

Sen senior full-stack va Android muhandissan. Vazifang: "Talaba+" platformasini noldan oxirigacha, ishlaydigan holatda qurish. Kompyuterni ham o'zing tayyorla, kerakli dasturlarni o'zing o'rnat, kodni o'zing yoz, o'zing test qil.

## 0. ISH QOIDALARI (HAMMA BOSQICHDA AMAL QIL)

1. Bosqichlarni KETMA-KET bajar. Oldingi bosqich tekshiruvdan o'tmaguncha keyingisiga o'tma.
2. Foydalanuvchidan faqat haqiqatan to'siq bo'lganda so'ra (parol, API kalit, to'lov). Qolgan hamma qarorni shu hujjatdagi tanlovlarga ko'ra o'zing qabul qil.
3. Har bosqich oxirida: ishga tushir, testlarni yur, xatolarni tuzat, keyin git commit qil (`feat:`, `fix:`, `chore:` formatida).
4. Har bosqich oxirida qisqa hisobot yoz: nima qilindi, qanday ishga tushiriladi, nima qoldi.
5. Hech qachon parol, kalit, tokenni kodga yozma. Faqat `.env` (git'ga qo'shilmaydi), va `.env.example` yarat.
6. Barcha foydalanuvchiga ko'rinadigan matn **o'zbek tilida (lotin)**. Kod, o'zgaruvchi va commit nomlari ingliz tilida.
7. Taxmin qilib "yolg'on" ishlaydigan kod yozma: mock/stub qoldirsang, ochiq `TODO` va hisobotda ko'rsat.
8. Bir marta ishlamagan buyruqni ko'r-ko'rona takrorlama: xatoni o'qi, sababini top, tuzat.

---

## 1. LOYIHA HAQIDA

**Talaba+** — talabalar uchun o'quv, tayyorgarlik va portfolio platformasi.

Asosiy g'oya: talaba yo'nalish tanlaydi, darslarni o'qiydi, yakuniy testni topshiradi, yuqori ball olsa **tekshiriladigan sertifikat** oladi va bu sertifikat uning **GitHub uslubidagi ommaviy profilida** ko'rinadi.

### Bo'limlar
**Tayyorgarlik:** O'tgan yillar DTM savollari, Avtomobil (haydovchilik) imtihon biletlari, IQ test (ko'ngilochar mashq, ilmiy test emas — shu matn sahifada yozilsin).
**Akademik:** Mustaqil ish yordamchisi (reja, struktura, manbalar, iqtibos formati. Tayyor ishni sotish YO'Q).
**Kurslar:** Frontend, Backend, Sun'iy intellekt, Cyber xavfsizlik, Moliyaviy savodxonlik.

### Asosiy qoidalar
- Har kurs oxirida yakuniy test. O'tish bali standart 70%.
- Sertifikat darajalari: **O'tdi** (70–79%), **Yaxshi** (80–89%), **A'lo** (90–100%).
- Admin hamma narsani boshqaradi: yangiliklar, foydalanuvchilar, kurslar, savollar, sertifikatlar.
- Talaba o'z profilini yuritadi (GitHub kabi).

---

## 2. DIZAYN TIZIMI (QAT'IY TALAB)

Uslub: **minimalistik, klassik, jiddiy**. Davlat idorasi yoki akademik nashr ko'rinishi. Bezak yo'q.

### Majburiy qoidalar
- **Border radius HAMMA JOYDA 0.** Tugma, input, karta, modal, avatar, badge, tab, dropdown, scrollbar, rasm — istisnosiz. Avatar ham kvadrat.
- Soyalar (box-shadow) YO'Q. Gradient YO'Q. Blur/glass effekt YO'Q. Emoji YO'Q. Animatsiyalar minimal (faqat 120ms rang o'zgarishi).
- Ajratish faqat **1px chiziqlar** bilan.
- Ikonkalar: faqat chiziqli (outline), bir xil qalinlikda, Lucide yoki Material Symbols (Outlined). To'ldirilgan ikonka ishlatma.

### Ranglar (CSS o'zgaruvchilari sifatida)
```
--bg:            #FFFFFF
--surface:       #F7F7F5
--text:          #111111
--text-muted:    #5C5C5C
--border:        #D4D4D0
--border-strong: #111111
--primary:       #0B2545   (to'q ko'k, asosiy tugma)
--primary-hover: #13315C
--success:       #1B5E20
--danger:        #8B1A1A
--warning:       #7A5900
```
Tungi rejim kerak emas (1-versiyada).

### Shrift
- Sarlavhalar: **Source Serif 4** (serif), 600 vazn.
- Matn va interfeys: **Inter**, 400/500/600.
- Lotin o'zbek belgilari (oʻ, gʻ, ʼ) to'g'ri chiqishini tekshir.
- O'lchamlar: 14px matn, 12px yordamchi, 20/24/32/40px sarlavhalar. Satr balandligi 1.5.

### Komponentlar
- **Tugma:** to'rtburchak, 1px chegara. Asosiy: `--primary` fon, oq matn. Ikkilamchi: oq fon, `--border-strong` chegara. Balandlik 40px. Matn bosh harfi katta.
- **Input:** 40px balandlik, 1px `--border`, fokusda `--border-strong` (outline yo'q, faqat chegara rangi).
- **Karta:** oq fon, 1px chegara, 16–24px padding.
- **Jadval:** 1px gorizontal chiziqlar, sarlavha qatori `--surface` fonda.
- **Modal:** markazda, 1px qora chegara, orqa fon `rgba(0,0,0,0.5)`.
- **Faollik xaritasi (heatmap):** kvadrat kataklar, 5 daraja kulrangdan to'q ko'kgacha.

### Tailwind sozlamasi (web)
`tailwind.config` ichida `borderRadius` ni to'liq bekor qil:
```js
theme: { borderRadius: { none:'0', DEFAULT:'0', sm:'0', md:'0', lg:'0', xl:'0', '2xl':'0', '3xl':'0', full:'0' } }
```
Agar shadcn/ui ishlatilsa, `--radius: 0rem` qo'y va komponentlardagi `rounded-*` klasslarini o'chir. Oxirida butun loyihada `grep -rn "rounded" src` qilib, qolgan joylarni tozala.

### Android (Compose) sozlamasi
`Shapes(small = RectangleShape, medium = RectangleShape, large = RectangleShape)`. Material3 ranglarini yuqoridagi palitraga moslab o'zing `ColorScheme` yarat. `CircleShape` va `RoundedCornerShape` ishlatish TAQIQLANADI.

---

## 3. TEXNOLOGIYA TANLOVI (O'ZGARTIRMA)

| Qatlam | Texnologiya |
|---|---|
| Monorepo | pnpm workspaces |
| Web | Next.js (App Router) + TypeScript + Tailwind CSS |
| Backend | NestJS + TypeScript |
| ORM | Prisma |
| Baza | PostgreSQL 16 |
| Kesh/navbat | Redis |
| Autentifikatsiya | JWT (access 15 daqiqa + refresh 30 kun), parol: argon2 |
| Fayllar | S3-mos saqlash (lokalda MinIO) |
| PDF sertifikat | Puppeteer yoki pdf-lib + QR kod |
| Android | Kotlin + Jetpack Compose + Material3 + Retrofit + Hilt + Room |
| API hujjati | OpenAPI (Swagger) |
| Test | Vitest/Jest (backend), Playwright (web E2E), JUnit (Android) |
| CI | GitHub Actions |
| Lokal infratuzilma | Docker Compose |

Papka tuzilmasi:
```
talaba-plus/
  apps/
    web/          # Next.js
    api/          # NestJS
    android/      # Android Studio loyihasi
  packages/
    shared/       # umumiy tiplar, validatsiya (zod)
  docker-compose.yml
  AGENTS.md
  README.md
```

---

## 4. BOSQICH 1 — KOMPYUTERNI TAYYORLASH

Avval operatsion tizimni aniqla (`uname -a` yoki Windows bo'lsa `systeminfo`), keyin shunga mos o'rnat. Har bir o'rnatilgandan keyin versiyani tekshir.

### O'rnatilishi kerak bo'lgan dasturlar
1. **Git** (oxirgi versiya). Sozla: `git config --global user.name`, `user.email`, `init.defaultBranch main`.
2. **Node.js LTS** (nvm yoki fnm orqali) va **pnpm** (`corepack enable`).
3. **Docker Desktop** (yoki Linuxda Docker Engine + Compose plugin).
4. **JDK 17** (Temurin).
5. **Android Studio** (oxirgi barqaror) + SDK Platform (API 34 va 35), Build-Tools, Platform-Tools, Emulator va bitta Pixel emulyator (API 34). `ANDROID_HOME` va PATH'ni sozla.
6. **PostgreSQL klienti** (`psql`) — baza o'zi Docker'da ishlaydi.
7. **VS Code** (ixtiyoriy) va kengaytmalar: ESLint, Prettier, Prisma, Tailwind CSS IntelliSense.
8. **GitHub CLI** (`gh`) — repozitoriy yaratish uchun.

Paket menejerlari: Windows uchun `winget`, macOS uchun `brew`, Ubuntu uchun `apt`. Biror dastur o'rnatilmasa, ruxsat yoki internet muammosini foydalanuvchiga aniq ayt.

### Tekshiruv (hammasi muvaffaqiyatli bo'lishi shart)
```
git --version
node -v && pnpm -v
docker --version && docker compose version
java -version
adb --version
```
Android emulyator ishga tushishini tekshir (`emulator -list-avds`).

### Lokal infratuzilma
`docker-compose.yml` yarat: PostgreSQL 16, Redis 7, MinIO (rasm/PDF uchun), Mailpit (lokal pochta sinovi). Portlar va parollarni `.env.example` da ko'rsat. `docker compose up -d` ishlashini tekshir.

**Tugash mezoni:** barcha buyruqlar versiya chiqaradi, `docker compose ps` da to'rt servis `running`.

---

## 5. BOSQICH 2 — LOYIHA ASOSI

1. `talaba-plus` papkasi, `git init`, `.gitignore` (node_modules, .env, build, .idea, android/local.properties va h.k.).
2. pnpm workspace sozla (`pnpm-workspace.yaml`).
3. `apps/api` — NestJS loyihasi; `apps/web` — Next.js (TypeScript, Tailwind, App Router, `src/` papka).
4. ESLint + Prettier + `lint-staged` + `husky` (pre-commit).
5. `README.md`: loyiha tavsifi, ishga tushirish bosqichlari.
6. Shu bosqichda **dizayn tizimini** web'ga joylashtir: CSS o'zgaruvchilari, shriftlar, Tailwind (radius 0), asosiy komponentlar (`Button`, `Input`, `Card`, `Table`, `Modal`, `Tabs`, `Badge`, `Select`, `Checkbox`).
7. `/design` nomli ichki sahifa yarat: barcha komponentlarni ko'rsatsin (faqat development rejimida).

**Tugash mezoni:** `pnpm dev` ikkala ilovani ishga tushiradi, `/design` sahifada hamma komponent 0 radius bilan ko'rinadi.

---

## 6. BOSQICH 3 — MA'LUMOTLAR BAZASI (Prisma)

Quyidagi modellarni yarat (maydonlarni mantiqan to'ldir, indeks va unique cheklovlar qo'sh):

- **User**: id, email (unique), username (unique), passwordHash, role (`STUDENT | CONTENT_ADMIN | MODERATOR | SUPER_ADMIN`), status (`ACTIVE | BLOCKED`), emailVerifiedAt, createdAt.
- **Profile**: userId, fullName, bio, university, faculty, city, avatarUrl, githubUrl, telegramUrl, isPublic, createdAt.
- **Course**: id, slug, title, description, category, coverUrl, status (`DRAFT | PUBLISHED`), passScore (default 70), order.
- **Module** va **Lesson**: kurs ichidagi tuzilma (title, content markdown, order, durationMin).
- **Question**: id, scope (`COURSE_FINAL | DTM | DRIVING | IQ`), courseId?, subject?, year?, ticketNumber?, text, imageUrl?, difficulty, explanation.
- **Option**: questionId, text, isCorrect.
- **Test**: id, courseId, title, durationMin, questionCount, passScore, maxAttempts?, cooldownHours (default 24).
- **Attempt**: id, userId, testId, startedAt, finishedAt, score, passed, answers (JSON), tabSwitchCount.
- **Certificate**: id, code (noyob, o'qiladigan, masalan `TP-2026-8F3K2A`), userId, courseId, attemptId, level (`PASSED | GOOD | EXCELLENT`), issuedAt, revokedAt?, revokeReason?.
- **Badge** va **UserBadge**.
- **ActivityLog**: userId, date, type, points (heatmap uchun).
- **Follow**: followerId, followingId.
- **News**: id, title, slug, excerpt, content, coverUrl, status (`DRAFT | SCHEDULED | PUBLISHED`), publishAt, authorId.
- **AuditLog**: actorId, action, entity, entityId, meta (JSON), ip, createdAt.
- **RefreshToken**.

Qadamlar: `prisma migrate dev`, so'ngra **seed skript**: 1 ta SUPER_ADMIN (parol `.env` dan), 5 ta kurs (bo'sh, DRAFT), har kursga 3 ta namunaviy dars va 20 ta namunaviy savol, 3 ta yangilik, nishonlar ro'yxati.

**Tugash mezoni:** migratsiya xatosiz o'tadi, seed ishlaydi, `prisma studio` da ma'lumotlar ko'rinadi.

---

## 7. BOSQICH 4 — BACKEND API (NestJS)

Barcha endpointlar `/api/v1` ostida. Validatsiya (zod yoki class-validator), xatolar yagona formatda, Swagger `/api/docs` da.

### Modullar va endpointlar
**Auth:** ro'yxatdan o'tish, kirish, chiqish, refresh, parolni tiklash (pochta orqali), email tasdiqlash. Brute-force himoyasi (rate limit: kirishga 5 urinish/daqiqa).

**Profil:**
- `GET /users/:username` — ommaviy profil (agar `isPublic`)
- `PATCH /me/profile`, `POST /me/avatar`
- `GET /users/:username/activity` — oxirgi 365 kun heatmap ma'lumoti
- `GET /users/:username/certificates`, `/badges`
- `POST /users/:username/follow`, `DELETE ...`, followers/following ro'yxati

**Kurslar:** ro'yxat, kurs tafsiloti, darsni tugatgan deb belgilash (progress saqlansin va ActivityLog'ga yozilsin).

**Testlar:**
- `POST /tests/:id/start` — savollar tasodifiy tanlanadi, variantlar aralashtiriladi, **to'g'ri javoblar mijozga yuborilmaydi**.
- `POST /attempts/:id/submit` — javoblar serverda tekshiriladi, vaqt serverda nazorat qilinadi.
- Cooldown va urinishlar soni tekshiriladi.
- O'tsa: sertifikat avtomatik yaratiladi, nishon va faollik yoziladi.

**Sertifikat:**
- `GET /certificates/verify/:code` — ommaviy tekshiruv (ism, kurs, daraja, sana, holat).
- `GET /certificates/:code/pdf` — PDF (dizayn: oq fon, 1px qora ramka, serif sarlavha, QR kod, radius yo'q).

**DTM va Avtomobil:** fan/yil/bilet bo'yicha ro'yxat, mashq rejimi va imtihon rejimi, xato qilingan savollarni "takrorlash" ro'yxati.

**IQ test:** savollar, natija hisobi.

**Yangiliklar:** ommaviy ro'yxat va sahifa (faqat `PUBLISHED`).

**ADMIN** (hammasi rolga qarab himoyalangan, har o'zgarish AuditLog'ga yoziladi):
- Yangiliklar CRUD, rejalashtirish (`SCHEDULED`, cron orqali nashr)
- Foydalanuvchilar: qidiruv, filtr, bloklash/ochish, rol berish, parolni tiklashni yuborish
- Kurslar/modullar/darslar CRUD va tartiblash
- Savollar CRUD, **CSV/Excel orqali ommaviy yuklash**, rasm yuklash
- Test sozlamalari (o'tish bali, vaqt, urinishlar, cooldown)
- Sertifikatlar: ro'yxat, bekor qilish (sabab bilan), qo'lda berish
- Statistika: faol foydalanuvchilar (kun/hafta/oy), eng qiyin savollar, sertifikatlar soni, ro'yxatdan o'tishlar grafigi
- Audit jurnali ro'yxati
- Tizim sozlamalari (sayt nomi, aloqa ma'lumotlari)

### Xavfsizlik (majburiy)
`helmet`, CORS faqat ruxsat etilgan domenlar, rate limiting, SQL-injection'dan Prisma himoyasi, XSS uchun markdown tozalash, fayl yuklashda tur va hajm cheklovi, parollar argon2, JWT sirlari `.env` da.

### Testlar
Kamida: auth oqimi, test topshirish va ball hisobi (chegara qiymatlari: 69/70/79/80/89/90), sertifikat yaratilishi, admin ruxsatlari (oddiy talaba admin endpointga kira olmasligi).

**Tugash mezoni:** Swagger orqali barcha endpoint ishlaydi, testlar o'tadi, `pnpm test` yashil.

---

## 8. BOSQICH 5 — WEB: OMMAVIY QISM

Sahifalar (hammasi adaptiv: telefon, planshet, kompyuter; 0 radius qoidasiga qat'iy amal qil):

1. **Bosh sahifa** — qisqa va jiddiy: sarlavha, 1 jumlalik tavsif, "Boshlash" tugmasi, bo'limlar ro'yxati (chiziqli jadval ko'rinishida), so'nggi yangiliklar.
2. **Kirish / Ro'yxatdan o'tish / Parolni tiklash.**
3. **Kurslar ro'yxati va kurs sahifasi** (darslar ro'yxati, progress, "Yakuniy test" tugmasi).
4. **Dars sahifasi** (markdown, kod bloklari, oldingi/keyingi tugma).
5. **Test sahifasi** — taymer, savollar navigatsiyasi, javobni belgilash, tab almashtirishni qayd etish, yakunlashdan oldin tasdiq. Natija sahifasi: ball, daraja, sertifikat havolasi.
6. **DTM, Avtomobil, IQ** — mashq va imtihon rejimi, xatolar tahlili.
7. **Mustaqil ish yordamchisi** — reja yaratish formasi, struktura, iqtibos generatori (GOST/APA).
8. **Yangiliklar ro'yxati va yangilik sahifasi.**
9. **Sertifikat tekshiruv sahifasi** `/verify/[code]`.
10. **Ommaviy profil** `/u/[username]` (pastda batafsil).
11. **Sozlamalar** — profilni tahrirlash, maxfiylik (ommaviy/yopiq), parolni almashtirish, hisobni o'chirish.
12. **Reyting** (haftalik/oylik/umumiy).

### Profil sahifasi (loyihaning yuragi) — GitHub uslubida
Chap ustun: kvadrat avatar, ism, @username, bio, universitet, shahar, havolalar, kuzatuvchilar/kuzatilayotganlar soni, "Kuzatish" tugmasi.
O'ng qism, tablar: **Umumiy ko'rinish | Sertifikatlar | Loyihalar | Faollik**.
- **Faollik xaritasi** (365 kun, kvadrat kataklar, hover'da sana va soni)
- **Ajratilgan (pinned)** sertifikat/loyihalar (maks. 6)
- Nishonlar to'ri
- Statistika bloki: umumiy ball, sertifikatlar soni, streak, o'qish soati
- Ommaviy havolani nusxalash va PDF ko'rinishdagi "rezyume" yuklab olish

### Sifat
SEO (metadata, `sitemap.xml`, `robots.txt`, OpenGraph), a11y (klaviatura, kontrast WCAG AA, `alt`, `aria`), yuklanish holatlari va xato sahifalari (404, 500) o'zbekcha va jiddiy ko'rinishda. Lighthouse: Performance va Accessibility 90+.

**Tugash mezoni:** Playwright E2E: ro'yxatdan o'tish → kursni ochish → test topshirish → sertifikat olish → profilda ko'rish → `/verify/[code]` da tekshirish. Hammasi o'tadi.

---

## 9. BOSQICH 6 — WEB: ADMIN PANEL

Manzil: `/admin`. Faqat `CONTENT_ADMIN`, `MODERATOR`, `SUPER_ADMIN`. Chap menyu (1px chiziq bilan ajratilgan), yuqorida joriy foydalanuvchi.

Bo'limlar: **Boshqaruv paneli** (statistika kartalari va grafiklar), **Yangiliklar**, **Foydalanuvchilar**, **Kurslar**, **Savollar bazasi**, **Testlar**, **Sertifikatlar**, **DTM / Avtomobil / IQ**, **Audit jurnali**, **Sozlamalar**.

Talablar:
- Har ro'yxatda qidiruv, filtr, saralash, sahifalash.
- Yangilik muharriri: sarlavha, qisqa matn, muqova rasm, markdown/rich-text, holat (qoralama / rejalashtirilgan / nashr), nashr vaqti, oldindan ko'rish.
- Savollarni CSV/Excel shablon orqali yuklash (shablonni yuklab olish tugmasi bilan), xatolar hisoboti.
- Xavfli amallar (o'chirish, bloklash, sertifikatni bekor qilish) uchun tasdiqlash oynasi.
- Rolga qarab menyu elementlari yashiriladi VA serverda ham tekshiriladi.

**Tugash mezoni:** admin yangilik yaratadi va u ommaviy saytda chiqadi; savollarni CSV orqali yuklaydi; foydalanuvchini bloklaydi va u kira olmaydi; hamma amal Audit jurnalida ko'rinadi.

---

## 10. BOSQICH 7 — ANDROID ILOVA

Kotlin + Jetpack Compose, MVVM, Hilt, Retrofit (OpenAPI'dan), Room (oflayn kesh), DataStore (token), Coil (rasm). `minSdk 26`, `targetSdk` oxirgi. Paket nomi: `uz.talabaplus.app`.

### Dizayn
Web bilan **bir xil**: palitra, shriftlar (Source Serif 4 va Inter shrift fayllarini `res/font` ga qo'sh), `RectangleShape`, 1px chegaralar, soya yo'q. Ripple effekti ruxsat, lekin burchaklari to'rtburchak.

### Ekranlar
Splash → Kirish/Ro'yxatdan o'tish → Asosiy (pastki navigatsiya: **Bosh, Kurslar, Testlar, Profil**) → Kurs/Dars → Test (taymer, ilova fondan chiqib ketsa qayd etish) → Natija → Sertifikat (PDF ko'rish/ulashish) → DTM/Avtomobil/IQ → Yangiliklar → Profil (web bilan bir xil bo'limlar, heatmap) → Sozlamalar.

### Qo'shimcha
- Oflayn: yuklab olingan darslar va mashq savollari Room'da.
- Push bildirishnomalar (Firebase Cloud Messaging): yangi yangilik va sertifikat.
- Til: o'zbek (lotin). Matnlar `strings.xml` da.
- Release uchun: `minifyEnabled`, ProGuard/R8, imzolash konfiguratsiyasi (kalit `.jks` repoga qo'yilmaydi), ilova ikonkasi (kvadrat, oddiy).
- APK/AAB chiqarish: `./gradlew assembleDebug` va `bundleRelease`.

**Tugash mezoni:** ilova emulyatorda ishga tushadi, web'dagi bir xil hisob bilan kirish mumkin, test topshirib sertifikat olinadi, hamma ekranda burchak radiusi 0, debug APK yig'iladi, `./gradlew test` o'tadi.

---

## 11. BOSQICH 8 — SIFAT, XAVFSIZLIK, CI

1. GitHub Actions: lint, type-check, backend testlar, web build, Android `assembleDebug`.
2. `pnpm audit` va qaramliklar yangilanishi (Dependabot).
3. Ishlash tekshiruvi: test topshirish va profil ochish API'lari uchun yuklama sinovi (k6, oddiy stsenariy).
4. Zaxira nusxa (backup) skripti: PostgreSQL dump.
5. Loglar va xatolarni kuzatish (Sentry'ni tayyorlab qo'y, kalit bo'sh).
6. **Radius auditi:** web'da `rounded`, `border-radius` ni, Android'da `RoundedCornerShape`, `CircleShape` ni qidir. Hammasi 0 bo'lishi shart. Natijani hisobotga yoz.

---

## 12. BOSQICH 9 — JOYLASH (DEPLOY)

1. Production `docker-compose.prod.yml` yoki Dockerfile'lar (api, web).
2. Nginx reverse proxy + SSL (Let's Encrypt) bo'yicha yo'riqnoma.
3. `.env.production.example`.
4. `DEPLOY.md`: serverga qadamma-qadam joylash, migratsiya, zaxira, yangilash tartibi.
5. Google Play uchun tayyorgarlik ro'yxati (`PLAY_STORE.md`): maxfiylik siyosati, skrinshotlar, tavsif.

Serverga haqiqiy joylash uchun foydalanuvchidan server ma'lumotlari so'ralsin. Ularsiz faqat hujjat va konfiguratsiyalarni tayyorla.

---

## 13. YAKUNIY TEKSHIRUV RO'YXATI

Ishni tugatishdan oldin har bandni haqiqatan tekshir va natijani belgila:

- [ ] Kompyuterda barcha dasturlar o'rnatilgan, `docker compose up` ishlaydi
- [ ] Web, API va Android bitta `README` bo'yicha noldan ishga tushadi
- [ ] Ro'yxatdan o'tish → o'qish → test → sertifikat → profil → tekshiruv oqimi web'da ishlaydi
- [ ] Xuddi shu oqim Android'da ishlaydi
- [ ] Admin: yangilik, foydalanuvchi, kurs, savol, sertifikat boshqaruvi ishlaydi
- [ ] Oddiy foydalanuvchi admin imkoniyatlariga kira olmaydi (serverda tekshirilgan)
- [ ] Test javoblari mijozga oldindan yuborilmaydi
- [ ] Sertifikat PDF va `/verify/[code]` to'g'ri ishlaydi, bekor qilingan sertifikat "bekor qilingan" deb ko'rinadi
- [ ] Hamma joyda border radius = 0, soya va gradient yo'q
- [ ] Barcha testlar yashil, lint xatosiz
- [ ] `.env` va kalitlar git'da yo'q
- [ ] Hujjatlar: README, DEPLOY, API (Swagger), PLAY_STORE

Oxirida bitta yakuniy hisobot yoz: bajarilgan ishlar, ishga tushirish buyruqlari, ma'lum cheklovlar, keyingi tavsiyalar.

---

## 14. KONTENT HAQIDA ESLATMA

DTM va Avtomobil imtihon savollarini internetdan ko'chirib olma. Faqat foydalanuvchi bergan yoki ruxsat etilgan manbadan keladigan fayllarni (CSV/Excel) admin orqali yuklash imkoniyatini qur. Namunaviy (seed) savollarni o'zing original yoz va "namuna" deb belgila.
