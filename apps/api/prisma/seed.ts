import { UserRole, CourseStatus, NewsStatus, QuestionDifficulty, QuestionScope } from '@prisma/client';
import * as argon2 from 'argon2';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const courses = [
  {
    slug: 'frontend',
    title: 'Frontend',
    category: 'Dasturlash',
    description: 'Semantik HTML, moslashuvchan CSS va brauzerda ishlaydigan JavaScript asoslari.',
    lessons: [
      { title: 'HTML va semantik tuzilma', content: '# HTML va semantika\n\nHTML sahifaning mazmuni va tuzilishini belgilaydi. Sarlavhalarni `h1`–`h6`, navigatsiyani `nav`, asosiy qismni `main`, mustaqil materialni `article` bilan ifodalang.\n\nHar bir form boshqaruviga `label` ulang, mazmunli rasmlarga `alt` yozing. Semantik elementlar klaviatura va ekran o‘quvchi foydalanuvchilariga sahifani tushunishga yordam beradi.', durationMin: 12 },
      { title: 'CSS va moslashuvchan maket', content: '# CSS maketi\n\nCSS rang, shrift va joylashuvni boshqaradi. Elementlar orasidagi masofani `gap` bilan belgilang; ikki o‘lchamli maket uchun Grid, bir yo‘nalishli tartib uchun Flexbox tanlang.\n\nAvval tor ekran uchun uslub yozing, keyin `min-width` media query bilan kengaytiring. Matn kontrasti va fokus holatini klaviatura bilan tekshiring.', durationMin: 15 },
      { title: 'JavaScript va brauzer', content: '# JavaScript asoslari\n\nJavaScript hodisalarga javob beradi va sahifadagi ma’lumotni boshqaradi. Tugma uchun `addEventListener` ishlating, form yuborilishida `preventDefault()` bilan tekshiruvni bajaring.\n\nServerdan kelgan ma’lumotni ko‘rsatishdan oldin xatolarni tekshiring. Foydalanuvchi kiritgan matnni HTML sifatida bevosita joylashtirmang.', durationMin: 15 },
    ],
  },
  {
    slug: 'backend',
    title: 'Backend',
    category: 'Dasturlash',
    description: 'HTTP API, ma’lumotlar bazasi va server tomonidagi xavfsiz tekshiruvlar.',
    lessons: [
      { title: 'HTTP va API', content: '# HTTP va API\n\nAPI mijoz va server orasidagi kelishuvdir. `GET` ma’lumot oladi, `POST` yangi amal bajaradi, `PATCH` qisman yangilaydi, `DELETE` resursni o‘chiradi.\n\nJavoblarda mos HTTP holat kodlarini qaytaring: `200` muvaffaqiyat, `201` yaratildi, `400` noto‘g‘ri so‘rov, `401` autentifikatsiya kerak, `404` topilmadi.', durationMin: 12 },
      { title: 'Ma’lumotlar bazasi', content: '# Ma’lumotlar bazasi\n\nRelatsion bazada jadvallarni kalitlar bilan bog‘lang. `UNIQUE` takroriy qiymatni, foreign key esa mavjud bo‘lmagan yozuvga havolani cheklaydi.\n\nSo‘rovga foydalanuvchi kiritgan qiymatni parametr sifatida uzating. O‘zaro bog‘liq yozuvlarni tranzaksiyada saqlang, migratsiyalarni versiya nazoratida yuriting.', durationMin: 15 },
      { title: 'Server xavfsizligi', content: '# Server xavfsizligi\n\nHar bir kiruvchi so‘rovni serverda sxema bo‘yicha tekshiring. Parolni ochiq saqlamang: Argon2 kabi mos xeshlash algoritmidan foydalaning.\n\nRuxsatni har bir himoyalangan amalda tekshiring, maxfiy kalitlarni muhit o‘zgaruvchilarida saqlang va xatolarda token yoki shaxsiy ma’lumotni logga chiqarmang.', durationMin: 15 },
    ],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Sun’iy intellekt',
    category: 'Texnologiya',
    description: 'Ma’lumot tayyorlash, mashinaviy o‘rganish va natijani baholashga kirish.',
    lessons: [
      { title: 'Ma’lumot va xususiyatlar', content: '# Ma’lumot tayyorlash\n\nModel sifatli va vakillik qiluvchi ma’lumotdan o‘rganadi. Takroriy yozuvlar, bo‘sh qiymatlar va noto‘g‘ri yorliqlarni aniqlang.\n\nXususiyat — model foydalanadigan kirish belgisi. Shaxsiy ma’lumotni zaruratsiz yig‘mang; model o‘rgatiladigan va sinov ma’lumotlarini alohida saqlang.', durationMin: 12 },
      { title: 'Modelni o‘rgatish', content: '# Modelni o‘rgatish\n\nMashinaviy o‘rganishda algoritm misollardan naqsh topadi. O‘rgatish to‘plami parametrlarni o‘rganish, tekshiruv to‘plami esa sozlash uchun ishlatiladi.\n\nModel o‘rgatilmagan misollarda ham ishlashi kerak. O‘rgatish ma’lumotini javob yorliqlari bilan aralashtirish natijani sun’iy ravishda yaxshilab ko‘rsatishi mumkin.', durationMin: 15 },
      { title: 'Natijani baholash', content: '# Modelni baholash\n\nFaqat aniqlik foiziga tayanmang. Sinflar nomutanosib bo‘lsa, precision va recall hamda xatolar matritsasini ko‘ring.\n\nNatijani real foydalanish sharoitida tekshiring, noto‘g‘ri bashoratlar kimga ta’sir qilishini baholang va noaniqlikni foydalanuvchiga ochiq ko‘rsating.', durationMin: 15 },
    ],
  },
  {
    slug: 'cyber-security',
    title: 'Kiber xavfsizlik',
    category: 'Texnologiya',
    description: 'Hisoblar, qurilmalar va veb-ilovalarni himoyalashning kundalik asoslari.',
    lessons: [
      { title: 'Tahdid va fishing', content: '# Tahdidlarni aniqlash\n\nFishing xabarlari foydalanuvchini shoshiltirib, parol yoki to‘lov ma’lumotini olishga urinadi. Yuboruvchi manzilini, havola domenini va kutilmagan faylni alohida tekshiring.\n\nShubhali xabar orqali kirish ma’lumotini yubormang. Tashkilotning rasmiy kanali orqali xabarni tasdiqlang.', durationMin: 12 },
      { title: 'Hisoblarni himoyalash', content: '# Hisob xavfsizligi\n\nHar bir xizmat uchun alohida, uzun parol ishlating va parol menejerida saqlang. Ikki bosqichli tasdiqlashni yoqing.\n\nBir martalik kodni boshqa odamga bermang. Qurilmalar va ilovalarni yangilang, keraksiz sessiyalarni yoping.', durationMin: 12 },
      { title: 'Xavfsiz dasturlash', content: '# Xavfsiz dasturlash\n\nServerga kelgan barcha ma’lumotni ishonchsiz deb hisoblang. Ruxsatni foydalanuvchi interfeysida yashirish bilan cheklanmang; server har bir amalni qayta tekshirishi kerak.\n\nKutubxonalarni yangilang, xatolarni maxfiy ma’lumotsiz qayd eting va o‘zgarishlarni sinovdan o‘tkazing.', durationMin: 15 },
    ],
  },
  {
    slug: 'financial-literacy',
    title: 'Moliyaviy savodxonlik',
    category: 'Moliyaviy bilim',
    description: 'Shaxsiy byudjet, jamg‘arma, foiz va kredit bo‘yicha amaliy tushunchalar.',
    lessons: [
      { title: 'Shaxsiy byudjet', content: '# Shaxsiy byudjet\n\nBir oy davomida daromad va xarajatlarni yozib boring. Xarajatlarni zaruriy, ixtiyoriy va davriy guruhlarga ajrating.\n\nRejani haqiqiy xarajat bilan taqqoslang. Kutilmagan to‘lovlar uchun alohida zaxira satri ajrating va imkoniyatdan ortiq majburiyat olmang.', durationMin: 12 },
      { title: 'Jamg‘arma va foiz', content: '# Jamg‘arma\n\nJamg‘arma maqsadini, muddatini va muntazam ajratiladigan summani belgilang. Murakkab foizda foiz avvalgi foizga ham hisoblanadi.\n\nTakliflarni solishtirganda nominal stavka bilan birga komissiya, inflyatsiya va pulni yechish shartlarini ham tekshiring.', durationMin: 12 },
      { title: 'Kredit va xavf', content: '# Kreditni baholash\n\nKredit olishdan avval umumiy qaytariladigan summani, foiz stavkasini, komissiyalarni va kechikish oqibatlarini o‘qing.\n\nOylik to‘lovni barqaror daromad bilan solishtiring. Shartnomani tushunmasangiz, imzolashdan oldin mustaqil moliyaviy maslahat oling.', durationMin: 15 },
    ],
  },
] as const;

const questionStems = [
  'Maqsadni o‘lchanadigan talablar bilan belgilash nima uchun kerak?',
  'Murakkab muammoni tahlil qilishda birinchi xavfsiz qadam qaysi?',
  'O‘zgarish natijasini qanday tekshirish ma’qul?',
  'Ishonchli manba yoki ma’lumotni tanlashda nimaga e’tibor beriladi?',
  'Jarayonni hujjatlashtirishning foydasi nimada?',
  'Xatolikni qayta yuzaga keltirish nima beradi?',
  'Shaxsiy ma’lumotga ishlov berishdan oldin nima qilish kerak?',
  'Taklif qilinayotgan yechimni baholashda qaysi mezon muhim?',
  'Natija kutilganidan farq qilsa, qanday yondashuv to‘g‘ri?',
  'Jamoaviy ishda vazifalarni qanday taqsimlash kerak?',
  'Yangilanishni joriy etishdan avval nima tekshiriladi?',
  'Noaniq talab bilan ishlashda qaysi harakat foydali?',
  'Xavfni kamaytirish uchun qaysi amaliyot yordam beradi?',
  'O‘lchovlar bir-biriga zid bo‘lsa, nima qilish kerak?',
  'Takrorlanuvchi ishni soddalashtirishdan oldin nima aniqlanadi?',
  'Xulosa chiqarishda qaysi dalilga tayanish kerak?',
  'Foydalanuvchiga qulay yechim nimani hisobga oladi?',
  'Xatoni tuzatgandan keyin qaysi ish bajariladi?',
  'Cheklangan resurs bilan rejalashda nima ustuvor?',
  'Mustaqil o‘rganishni qanday davom ettirish mumkin?',
] as const;

const correctOptions = [
  'Maqsadga mos, tekshiriladigan natijani belgilash',
  'Muammoni kichik bosqichlarda qayta yaratib kuzatish',
  'O‘zgarishdan oldingi va keyingi natijani solishtirish',
  'Muallif, sana va dalilni tekshirish',
  'Qarorlar va sabablarni keyin qayta ko‘rish imkonini berish',
  'Muammo qaysi sharoitda paydo bo‘lishini topish',
  'Ruxsat va maqsadni aniqlash, keraksiz ma’lumotni yig‘maslik',
  'Maqsad, xavf va o‘lchanadigan natijani birga ko‘rish',
  'Dalillarni qayta tekshirib, taxminni yangilash',
  'Mas’uliyat va kutilgan natijani aniq kelishib olish',
  'Moslik, xavfsizlik va orqaga qaytarish rejasini tekshirish',
  'Savol berib, taxminlarni aniqlashtirish',
  'Ehtimol va ta’sirni baholab, himoya choralarini qo‘llash',
  'O‘lchash usuli va ma’lumot manbasini tekshirish',
  'Jarayonning maqsadi va istisnolarini tushunish',
  'Tekshirilgan kuzatuv va manbalarga tayanish',
  'Turli ehtiyoj va foydalanish sharoitlarini hisobga olish',
  'Tegishli qayta sinovlarni o‘tkazish',
  'Eng muhim natija va xavfsizlikni birinchi o‘ringa qo‘yish',
  'Ishonchli manbadan o‘rganib, bilimni amalda tekshirish',
] as const;

async function seed(): Promise<void> {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const username = process.env.ADMIN_USERNAME?.trim().toLowerCase() || 'admin';
  const fullName = process.env.ADMIN_NAME?.trim() || 'Talaba+ administratori';
  if (!email || !password || password.length < 12) {
    throw new Error('ADMIN_EMAIL va kamida 12 belgili ADMIN_PASSWORD muhit o‘zgaruvchilarini kiriting');
  }

  const passwordHash = await argon2.hash(password);
  const admin = await prisma.user.upsert({
    where: { email },
    create: { email, username, passwordHash, role: UserRole.SUPER_ADMIN },
    update: { username, passwordHash, role: UserRole.SUPER_ADMIN, status: 'ACTIVE' },
    select: { id: true },
  });
  await prisma.profile.upsert({
    where: { userId: admin.id },
    create: { userId: admin.id, fullName },
    update: { fullName },
  });

  for (const [courseIndex, courseData] of courses.entries()) {
    const course = await prisma.course.upsert({
      where: { slug: courseData.slug },
      create: {
        slug: courseData.slug,
        title: courseData.title,
        description: courseData.description,
        category: courseData.category,
        status: CourseStatus.PUBLISHED,
        passScore: 70,
        creatorId: admin.id,
      },
      update: {
        title: courseData.title,
        description: courseData.description,
        category: courseData.category,
        status: CourseStatus.PUBLISHED,
        passScore: 70,
        creatorId: admin.id,
      },
      select: { id: true },
    });
    const module = await prisma.module.upsert({
      where: { courseId_sortOrder: { courseId: course.id, sortOrder: 1 } },
      create: { courseId: course.id, title: 'Asoslar va amaliyot', sortOrder: 1 },
      update: { title: 'Asoslar va amaliyot' },
      select: { id: true },
    });
    for (const [lessonIndex, lessonData] of courseData.lessons.entries()) {
      await prisma.lesson.upsert({
        where: { moduleId_sortOrder: { moduleId: module.id, sortOrder: lessonIndex + 1 } },
        create: {
          moduleId: module.id,
          title: lessonData.title,
          content: lessonData.content,
          sortOrder: lessonIndex + 1,
          durationMin: lessonData.durationMin,
        },
        update: {
          title: lessonData.title,
          content: lessonData.content,
          durationMin: lessonData.durationMin,
        },
      });
    }

    const test = await prisma.test.upsert({
      where: { courseId_title: { courseId: course.id, title: 'Namunaviy yakuniy test' } },
      create: {
        courseId: course.id,
        title: 'Namunaviy yakuniy test',
        durationMin: 30,
        questionCount: 20,
        passScore: 70,
        cooldownHours: 24,
      },
      update: { durationMin: 30, questionCount: 20, passScore: 70, cooldownHours: 24 },
      select: { id: true },
    });
    for (let questionIndex = 0; questionIndex < questionStems.length; questionIndex += 1) {
      const prompt = `Namuna: ${courseData.title}. ${questionStems[questionIndex]}`;
      const question = await prisma.question.upsert({
        where: { testId_sortOrder: { testId: test.id, sortOrder: questionIndex + 1 } },
        create: {
          testId: test.id,
          scope: QuestionScope.COURSE_FINAL,
          prompt,
          sortOrder: questionIndex + 1,
          difficulty: QuestionDifficulty.EASY,
          explanation: 'Namuna savoli: mazmun va javoblarni nashrdan oldin kontent administratori tekshirishi kerak.',
        },
        update: { prompt },
        select: { id: true },
      });
      const correct = correctOptions[questionIndex];
      const options = [
        { text: correct, isCorrect: true },
        { text: 'Maqsad va dalillarni tekshirmasdan taxmin qilish', isCorrect: false },
        { text: 'Kerakli ma’lumotdan ko‘proq shaxsiy ma’lumot yig‘ish', isCorrect: false },
        { text: 'Natijani o‘lchamasdan jarayonni yakunlash', isCorrect: false },
      ];
      for (const [optionIndex, option] of options.entries()) {
        await prisma.option.upsert({
          where: { questionId_sortOrder: { questionId: question.id, sortOrder: optionIndex + 1 } },
          create: {
            questionId: question.id,
            sortOrder: optionIndex + 1,
            text: option.text,
            isCorrect: option.isCorrect,
          },
          update: { text: option.text, isCorrect: option.isCorrect },
        });
      }
    }

    console.info(`Namunaviy kurs tayyorlandi: ${courseData.slug} (${courseIndex + 1}/5)`);
  }

  const badges = [
    ['Birinchi sertifikat', 'Birinchi kurs yakuniy testidan o‘tib sertifikat olindi.'],
    ['7 kunlik izchillik', 'Yetti kun davomida o‘qish faolligi qayd etildi.'],
    ['30 kunlik izchillik', 'O‘ttiz kun davomida o‘qish faolligi qayd etildi.'],
    ['A’lo natija', 'Yakuniy testda kamida 90 foiz natija qayd etildi.'],
  ] as const;
  for (const [name, description] of badges) {
    await prisma.badge.upsert({ where: { name }, create: { name, description }, update: { description } });
  }

  const news = [
    ['namuna-platforma-sinov-versiyasi', 'Namuna: platformaning sinov versiyasi', 'Birinchi sahifa va ro‘yxatdan o‘tish oqimi ishga tayyorlanmoqda.'],
    ['namuna-kurs-yonalishlari', 'Namuna: kurs yo‘nalishlari', 'Frontend, Backend, Sun’iy intellekt, Kiber xavfsizlik va Moliyaviy savodxonlik.'],
    ['namuna-sertifikat-tekshiruvi', 'Namuna: sertifikat tekshiruvi', 'Sertifikatlar noyob raqam orqali tekshirilishi mumkin.'],
  ] as const;
  for (const [slug, title, excerpt] of news) {
    await prisma.news.upsert({
      where: { slug },
      create: {
        slug,
        title,
        excerpt,
        content: `${excerpt}\n\nBu namuna yangilik. Administrator nashr oldidan matnni ko‘rib chiqishi kerak.`,
        status: NewsStatus.PUBLISHED,
        publishAt: new Date(),
        authorId: admin.id,
      },
      update: { title, excerpt },
    });
  }

  console.info('Boshlang‘ich admin, 5 ta nashr qilingan kurs, darslar, namuna testlar, nishonlar va yangiliklar tayyorlandi.');
}

seed()
  .catch((error: unknown) => {
    console.error('Boshlang‘ich ma’lumotlarni yuklash amalga oshmadi:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
