# Talaba+ API

NestJS va Prisma asosidagi backend. PostgreSQL 16 talab qilinadi. API manzili `/api/v1`, Swagger hujjatlari `/api/docs`.

## Ishga tushirish

1. `apps/api` ichida `.env.example` faylidan `.env` nusxa oling va `JWT_ACCESS_SECRET` (kamida 32 belgi), `ADMIN_PASSWORD` (kamida 12 belgi) hamda kerakli CORS manzillarini sozlang.
2. PostgreSQL 16 ni ishga tushiring (`docker compose up -d postgres`) yoki `.env` ichida mavjud PostgreSQL manzilini ko‘rsating.
3. Bog‘liqliklarni o‘rnating: `npm install`.
4. Prisma client yaratib, ma’lumotlar bazasini tayyorlang: `npm run prisma:generate` va `npm run prisma:migrate -- --name init`.
5. Administrator hisobini yaratib, API’ni ishlab chiqish rejimida ishga tushiring: `npm run prisma:seed` va `npm run start:dev`.

`prisma:seed` faqat `ADMIN_EMAIL` va `ADMIN_PASSWORD` muhit qiymatlaridan foydalanib administrator hisobini yaratadi yoki yangilaydi; parol kodda saqlanmaydi. Ishlab chiqarish muhitida `JWT_ACCESS_SECRET` qiymatini tasodifiy va yetarlicha uzun maxfiy kalitga almashtiring.

## Asosiy amallar

- `POST /api/v1/auth/register`, `POST /api/v1/auth/login`
- `GET /api/v1/courses`, `GET /api/v1/courses/:slug`
- `PATCH /api/v1/courses/:courseId/lessons/:lessonId/progress` — tizimga kirgan foydalanuvchi; kurs chop etilgan bo‘lishi kerak.
- `POST /api/v1/courses` — faqat `CONTENT_ADMIN` yoki `SUPER_ADMIN`.
- `PATCH /api/v1/courses/:courseId/publish` — kurs muallifi yoki `SUPER_ADMIN`.
- `POST /api/v1/tests/:testId/start`, `POST /api/v1/tests/attempts/:attemptId/submit` — tizimga kirgan foydalanuvchi.
- `GET /api/v1/certificates/verify/:code`
- `GET /api/v1/users/:username` va uning `/activity`, `/certificates`, `/badges` resurslari.

Ro‘yxatdan o‘tish `username` va `fullName` maydonlarini qabul qiladi. Kirish 15 daqiqalik access token va 30 kunlik bir martalik refresh token beradi; tokenlar xavfsiz cookie orqali ham uzatiladi.

Kurslar identifikator sifatida `slug` ishlatadi. Test boshlash javobida `durationMin` va savollar `id`, `text`, `options:[{id,text}]` shaklida qaytariladi. To‘g‘ri javoblar mijozga yuborilmaydi. Javoblar `{questionId: optionId}` xaritasi va `tabSwitchCount` orqali jo‘natiladi; server ballni pastga qarab butun foizga yaxlitlaydi. O‘tish chegarasi 70%, qayta urinish oralig‘i 24 soat. Sertifikat darajalari: `PASSED` (70–79), `GOOD` (80–89), `EXCELLENT` (90–100).

Sinovlar: `npm test`. API Next.js ilovasining standart `http://localhost:4000/api/v1` manzili bilan mos.
