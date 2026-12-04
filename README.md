# Talaba+

Talabalar uchun o‘quv, imtihonga tayyorgarlik va portfolio platformasi. Interfeys o‘zbek (lotin) tilida, akademik va sodda uslubda: oq/qizg‘ish-kulrang yuzalar, to‘q ko‘k amal ranglari, kvadrat burchaklar, soyasiz va gradientlarsiz.

## Talablar

- Node.js LTS (20 yoki undan yangi)
- pnpm 9
- Docker Desktop va Docker Compose

## Mahalliy ishga tushirish

1. `.env.example` faylidan `.env` nusxa oling va maxfiy qiymatlarni mahalliy qiymatlarga almashtiring. Haqiqiy parollarni repoga qo‘shmang.
2. `pnpm install`
3. `docker compose up -d`
4. `pnpm db:generate` va `pnpm db:migrate`
5. `pnpm db:seed`
6. `pnpm dev`

Web ilovasi `http://localhost:3000`, API `http://localhost:4000/api/v1`, Swagger esa `http://localhost:4000/api/docs` manzillarida ochiladi. MinIO boshqaruvi `http://localhost:9001`, Mailpit `http://localhost:8025` manzillarida.

## Tekshiruv buyruqlari

- `pnpm lint`
- `pnpm test`
- `pnpm build`

Boshlang‘ich admin foydalanuvchisi faqat `ADMIN_EMAIL`, `ADMIN_USERNAME` va `ADMIN_PASSWORD` orqali seed qilinadi. Ishga tushirishdan oldin `ADMIN_PASSWORD` qiymatini o‘zgartiring.

## Hozirgi qamrov

Web dastur uchta prototip ekranini (bosh sahifa, talaba profili, admin) haqiqiy marshrutlarga ajratadi. Ro‘yxatdan o‘tish/kirish, kurslar, test topshirish va sertifikat tekshiruvlari NestJS API bilan ishlaydi. Android ilovasi, PDF sertifikatlar, fayl yuklash, pochta orqali parol tiklash, to‘liq admin CRUD va production deploy/CD hali keyingi bosqichlar; GitHub Actions CI esa lint, test va build tekshiruvlarini bajaradi.
