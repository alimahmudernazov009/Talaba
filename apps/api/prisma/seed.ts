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

type SeedQuestion = {
  prompt: string;
  correct: string;
  incorrect: [string, string, string];
  explanation: string;
  difficulty: QuestionDifficulty;
};

function question(
  prompt: string,
  correct: string,
  incorrect: [string, string, string],
  explanation: string,
  difficulty = QuestionDifficulty.MEDIUM,
): SeedQuestion {
  return { prompt, correct, incorrect, explanation, difficulty };
}

const questionsByCourse: Record<string, SeedQuestion[]> = {
  frontend: [
    question('HTML sahifasidagi asosiy kontent uchun qaysi element mos?', '<main>', ['<aside>', '<footer>', '<small>'], 'main sahifaning asosiy, takrorlanmaydigan mazmunini bildiradi.'),
    question('Formadagi matn maydonini uning nomi bilan qanday bog‘lash to‘g‘ri?', '<label for> va input id ni mos qilish', ['Placeholder bilan kifoyalanish', 'Maydonni div ichiga joylash', 'Input nomini faqat title ga yozish'], 'Label-input bog‘lanishi klaviatura va ekran o‘quvchilariga yordam beradi.'),
    question('CSS box modelida elementning tashqi oralig‘ini qaysi xususiyat belgilaydi?', 'margin', ['padding', 'border', 'outline'], 'margin element tashqarisidagi bo‘shliqni belgilaydi.'),
    question('Ustunlar yoki qatorlardan iborat ikki o‘lchamli maket uchun qaysi CSS vositasi qulay?', 'CSS Grid', ['inline-block', 'text-transform', 'z-index'], 'Grid qator va ustunli ikki o‘lchamli maketlarni boshqaradi.'),
    question('Flex konteynerda elementlarni asosiy o‘q bo‘ylab tekislash xususiyati qaysi?', 'justify-content', ['align-content', 'font-weight', 'object-fit'], 'justify-content flex asosiy o‘qi bo‘ylab joylashtiradi.'),
    question('Tugma bosilganda JavaScript hodisasini tinglash uchun nima ishlatiladi?', 'addEventListener("click", handler)', ['setAttribute("click", handler)', 'querySelectorAll("click")', 'appendChild(handler)'], 'addEventListener DOM hodisasini kuzatib, callback chaqiradi.'),
    question('Foydalanuvchi kiritgan oddiy matnni xavfsiz ko‘rsatishda qaysi DOM xususiyatini tanlash kerak?', 'textContent', ['innerHTML', 'outerHTML', 'document.write'], 'textContent matnni HTML sifatida talqin qilmaydi.'),
    question('JavaScript async funksiyasida Promise natijasini kutish uchun nima yoziladi?', 'await', ['yield', 'defer', 'static'], 'await Promise yakunlanguncha async funksiyani kutdiradi.'),
    question('URL ichidagi qidiruv so‘zini xavfsiz kodlash uchun nima ishlatiladi?', 'encodeURIComponent', ['JSON.stringify', 'decodeURI', 'parseInt'], 'encodeURIComponent URL komponentidagi maxsus belgilarni kodlaydi.'),
    question('Array elementlarini yangi ro‘yxatga aylantirish uchun qaysi metod mos?', 'map()', ['push()', 'sort()', 'pop()'], 'map har bir elementga funksiya qo‘llab yangi massiv qaytaradi.'),
    question('React ro‘yxatida elementlarga key berishdan maqsad nima?', 'Elementlarni qayta renderda barqaror aniqlash', ['Elementlarni yashirish', 'CSS ni yuklash', 'Brauzer tarixini saqlash'], 'key React ga ro‘yxatdagi elementlarni kuzatishga yordam beradi.'),
    question('TypeScript da faqat satr qabul qiladigan parametr qanday yoziladi?', 'name: string', ['name: text', 'string name()', 'name -> String'], 'string TypeScript dagi satr turidir.'),
    question('Ma’noli rasmda alt atributini qanday ishlatish kerak?', 'Rasmning mazmunli qisqa tavsifini yozish', ['Har doim fayl nomini takrorlash', 'Barcha rasmlarga bir xil matn yozish', 'Faqat kenglik qiymatini berish'], 'alt rasm mazmunini ko‘rmaydigan foydalanuvchilarga yetkazadi.'),
    question('Responsive dizaynda tor ekranlardan boshlash yondashuvi qanday ataladi?', 'Mobile-first', ['Desktop-only', 'Server-first', 'Fixed-width'], 'Mobile-first avval kichik ekran uslubini, keyin keng ekranlarni qo‘shadi.'),
    question('Brauzer keshidan qat’i nazar yangi ma’lumot yuboradigan odatiy HTTP usuli qaysi?', 'POST', ['GET', 'HEAD', 'OPTIONS'], 'POST odatda serverda yangi amal yoki resurs yaratadi.'),
    question('CORS nimani boshqaradi?', 'Brauzerning boshqa origin dagi resursga kirish ruxsatini', ['Parolni xeshlash usulini', 'CSS ustuvorligini', 'SQL jadval nomlarini'], 'CORS server javobida qaysi originlarga brauzer ruxsat berishini belgilaydi.'),
    question('Sayt matnini HTML sifatida noto‘g‘ri joylash XSS xavfini oshirsa, nima qilish kerak?', 'Matnni escape qilish yoki textContent ishlatish', ['Barcha tekshiruvni o‘chirish', 'Matnni eval ga berish', 'Cookie ni URL ga qo‘shish'], 'Ishonchsiz matnni HTML sifatida bajariladigan joyga kiritmaslik XSS ni kamaytiradi.'),
    question('Rasmga mos o‘lchamni konteyner ichida saqlash uchun qaysi xususiyat ishlatiladi?', 'object-fit', ['font-style', 'white-space', 'list-style'], 'object-fit rasmning konteynerga qanday sig‘ishini belgilaydi.'),
    question('Klaviatura fokusini ko‘rinadigan qilish nimani yaxshilaydi?', 'Klaviatura orqali foydalanish imkonini', ['Rasm siqilishini', 'API javob tezligini', 'Ma’lumotlar bazasi indeksini'], 'Ko‘rinadigan fokus klaviatura foydalanuvchisiga joriy elementni topishga yordam beradi.'),
    question('DOM elementini CSS selektori orqali olishning oddiy usuli qaysi?', 'document.querySelector()', ['document.fetch()', 'window.findCSS()', 'element.parseHTML()'], 'querySelector birinchi mos DOM elementini qaytaradi.'),
  ],
  backend: [
    question('Python da [n * n for n in range(3)] natijasi qaysi?', '[0, 1, 4]', ['[1, 4, 9]', '[0, 1, 2]', '[0, 1, 4, 9]'], 'range(3) 0, 1, 2 qiymatlarini beradi va ular kvadratga oshiriladi.'),
    question('Python da b = a; b.append(2) bajarilsa, a ham o‘zgaradimi?', 'Ha, ikkala nom bir ro‘yxatga ishora qiladi', ['Yo‘q, ro‘yxat avtomatik nusxalanadi', 'Faqat a tuple bo‘lsa', 'Python xato beradi'], 'b = a yangi ro‘yxat yaratmaydi, ayni mutable obyektga yana bir nom beradi.'),
    question('Lug‘atda kalit bo‘lmasa standart qiymat olishning xavfsiz usuli qaysi?', 'data.get("x", 0)', ['data["x"] or 0', 'data.find("x", 0)', 'data.default("x", 0)'], 'get kalit bo‘lmaganda berilgan standart qiymatni qaytaradi.'),
    question('Python funksiyasida nom parametrini satr deb ko‘rsatish sintaksisi qaysi?', 'def greet(name: str) -> str:', ['def greet(str name) string:', 'function greet(name string):', 'def str.greet(name):'], 'Python type hint sintaksisi parametr va qaytish turini ikki nuqta va o‘q bilan belgilaydi.'),
    question('with open("data.txt") as file: blokidan foydalanishning muhim foydasi nima?', 'Blok tugaganda fayl yopiladi', ['Fayl avtomatik shifrlanadi', 'Fayl nomi tekshirilmaydi', 'Ma’lumot JSON ga aylanadi'], 'Context manager resursni, jumladan faylni, xato bo‘lsa ham yopadi.'),
    question('Kiritilgan qiymat ruxsat etilgan oraliqda bo‘lmasa qaysi istisno mos?', 'ValueError', ['ImportError', 'StopIteration', 'MemoryError'], 'Qiymat turi to‘g‘ri, mazmuni yaroqsiz bo‘lsa ValueError ishlatiladi.'),
    question('Python da == va is o‘rtasidagi farq nima?', '== qiymatni, is obyekt aynanligini solishtiradi', ['Ikkalasi ham faqat turini tekshiradi', 'is qiymatni, == xotira manzilini solishtiradi', '== faqat sonlar uchun ishlaydi'], '== tenglikni, is esa ayni obyekt ekanini tekshiradi.'),
    question('Python tuple ning asosiy xususiyati qaysi?', 'Elementlar tayinlangandan keyin o‘zgarmaydi', ['Faqat satr saqlaydi', 'Kalit-qiymat juftligi bo‘ladi', 'Har bir element noyob bo‘ladi'], 'Tuple immutable ketma-ketlikdir.'),
    question('Python dekoratori odatda nima qiladi?', 'Funksiyani o‘zgartirmasdan unga qo‘shimcha xulq qo‘shadi', ['Bazani avtomatik yaratadi', 'Funksiya nomini o‘chiradi', 'Python modulini kompilyatsiya qiladi'], 'Dekorator funksiyani o‘rab, chaqiruv oldi-keyinida qo‘shimcha ish bajarishi mumkin.'),
    question('Django modelida cheklangan uzunlikdagi matn maydoni uchun qaysi field ishlatiladi?', 'models.CharField(max_length=...)', ['models.TextInput(max_length=...)', 'models.StringColumn(size=...)', 'models.ShortText()'], 'CharField modeldagi satr maydoni bo‘lib max_length talab qiladi.'),
    question('Django model o‘zgarishidan keyin migratsiya faylini yaratadigan buyruq qaysi?', 'python manage.py makemigrations', ['python manage.py collectstatic', 'python manage.py createsuperuser', 'python manage.py runserver'], 'makemigrations model o‘zgarishlarini migratsiya fayliga aylantiradi.'),
    question('Yaratilgan Django migratsiyalarini bazaga qo‘llaydigan buyruq qaysi?', 'python manage.py migrate', ['python manage.py shell', 'python manage.py check', 'python manage.py startapp'], 'migrate migratsiya amallarini tanlangan bazaga qo‘llaydi.'),
    question('Django view odatda nimani qabul qilib, nimani qaytaradi?', 'HttpRequest qabul qilib HttpResponse qaytaradi', ['Model qabul qilib URL qaytaradi', 'Template qabul qilib SQL qaytaradi', 'Middleware qabul qilib QuerySet qaytaradi'], 'View so‘rovni qayta ishlab HTTP javobini qaytaradi.'),
    question('Django URL da <int:course_id> nimani bildiradi?', 'Yo‘l segmentini butun son sifatida view ga uzatadi', ['Query string ni JSON ga aylantiradi', 'Kurs jadvalini avtomatik yaratadi', 'Foydalanuvchini tizimga kiritadi'], 'Path converter URL segmentini int qilib, nomlangan parametr sifatida uzatadi.'),
    question('Django CSRF himoyasi asosan qaysi xavfni kamaytiradi?', 'Foydalanuvchi nomidan soxta sayt so‘rov yuborishini', ['SQL jadvalining buzilishini', 'Parol xeshining sekinligini', 'Rasm hajmining ortishini'], 'CSRF tokeni boshqa sayt foydalanuvchi sessiyasidan so‘rov yuborishini cheklaydi.'),
    question('Django QuerySet qachon odatda bazaga so‘rov yuboradi?', 'Natijasi kerak bo‘lib baholanganda', ['filter() chaqirilishi bilan doim', 'Import vaqtida', 'Model klassi e’lon qilinganda'], 'QuerySet lazy: ko‘pincha iteratsiya yoki list() kabi amal bo‘lganda bajariladi.'),
    question('ForeignKey bog‘lanishidagi obyektlarni bitta SQL JOIN bilan olish uchun nima mos?', 'select_related("author")', ['prefetch_static("author")', 'join_all("author")', 'values_only("author")'], 'select_related ForeignKey va OneToOne bog‘lanishlari uchun JOIN ishlatadi.'),
    question('ManyToMany bog‘lanishlarini kamroq so‘rov bilan oldindan olish uchun nima ishlatiladi?', 'prefetch_related("tags")', ['select_related("tags")', 'select_many("tags")', 'join_related("tags")'], 'prefetch_related bog‘langan to‘plamlarni alohida so‘rov bilan samarali yuklaydi.'),
    question('Django view ichida obyekt topilmasa 404 qaytarish uchun qaysi yordamchi qulay?', 'get_object_or_404', ['get_or_create_404', 'raise_http_200', 'find_object_or_none'], 'get_object_or_404 topilmagan holatda Http404 chiqaradi.'),
    question('Django SECRET_KEY ni repoga qo‘ymaslikning to‘g‘ri yo‘li qaysi?', 'Muhit o‘zgaruvchisidan o‘qish', ['Template ichida saqlash', 'Git commitga qo‘shish', 'URL query ga yozish'], 'Maxfiy kalitlar muhitda yoki secret manager da saqlanadi, kodga kiritilmaydi.'),
  ],
  'artificial-intelligence': [
    question('Yorliqli misollardan to‘g‘ri javobni o‘rganadigan usul qaysi?', 'Supervised learning', ['Unsupervised learning', 'K-Means only', 'Manual sorting'], 'Supervised learning kirishlar va ma’lum yorliqlar juftligidan o‘rganadi.'),
    question('Yorliqsiz ma’lumotdagi guruhlarni topish qaysi vazifa?', 'Clustering', ['Classification', 'Regression', 'Tokenization'], 'Clustering o‘xshash misollarni yorliqsiz guruhlarga ajratadi.'),
    question('Modelni train/test to‘plamiga ajratishning asosiy maqsadi nima?', 'Ko‘rilmagan misollarda umumlashishni baholash', ['Train ma’lumotini ko‘paytirish', 'Yorliqlarni yashirish', 'Model hajmini kamaytirish'], 'Alohida test to‘plami o‘rgatishda ko‘rilmagan misollardagi sifatni baholaydi.'),
    question('Model train ma’lumotida juda yaxshi, yangi ma’lumotda yomon ishlasa bu nima?', 'Overfitting', ['Underflow', 'Sharding', 'Regular parsing'], 'Overfitting modelning o‘quv misollarini yodlab, umumlashmasligini anglatadi.'),
    question('Modelga kiruvchi o‘lchanadigan belgi nima deyiladi?', 'Feature', ['Label', 'Epoch', 'Checkpoint'], 'Feature model bashorat qilishda foydalanadigan kirish xususiyatidir.'),
    question('Nazoratli o‘rganishda kutilgan javob qiymati nima deyiladi?', 'Label', ['Feature', 'Gradient', 'Kernel'], 'Label har bir o‘quv misolining ma’lum maqsad qiymatidir.'),
    question('Spam xabarlarni spam/emas deb ajratish qaysi vazifa?', 'Classification', ['Regression', 'Clustering only', 'Dimensionality reduction'], 'Classification misolni oldindan belgilangan sinflardan biriga ajratadi.'),
    question('Uy narxini son ko‘rinishida bashorat qilish qaysi vazifa?', 'Regression', ['Classification', 'Clustering', 'Ranking only'], 'Regression uzluksiz son qiymatini bashorat qiladi.'),
    question('Haqiqiy positive lardan nechasi topilganini o‘lchaydigan ko‘rsatkich qaysi?', 'Recall', ['Precision', 'Accuracy only', 'Specificity only'], 'Recall barcha haqiqiy positive holatlarning topilgan ulushidir.'),
    question('Positive deb belgilangan natijalardan nechasi to‘g‘ri ekanini o‘lchaydigan ko‘rsatkich qaysi?', 'Precision', ['Recall', 'MAE', 'R-squared only'], 'Precision musbat deb topilganlar orasidagi to‘g‘ri ulushni o‘lchaydi.'),
    question('Confusion matrix nimani ko‘rsatadi?', 'Haqiqiy va bashorat qilingan sinflarning kesishma sonlarini', ['Model kodining satrlarini', 'Faqat train vaqtini', 'Ma’lumot fayli hajmini'], 'Confusion matrix sinf bo‘yicha to‘g‘ri va xato bashoratlarni jamlaydi.'),
    question('Test to‘plamidagi ma’lumot train jarayoniga kirib ketishi qanday muammo?', 'Data leakage', ['Data augmentation', 'Dropout', 'Batching'], 'Data leakage baholash natijasini sun’iy oshirib, haqiqiy sifatni noto‘g‘ri ko‘rsatadi.'),
    question('Xususiyatlarni yaqin masshtabga keltirish nima uchun kerak bo‘lishi mumkin?', 'Masofa va gradientga sezgir modellarda o‘rganishni barqarorlashtirish', ['Yorliqlarni avtomatik topish', 'Train/test ni birlashtirish', 'Barcha xatoni yo‘qotish'], 'Normalizatsiya ayrim algoritmlarda katta masshtabli feature ustun kelishini kamaytiradi.'),
    question('Til modeliga berilgan ko‘rsatma va kontekst qanday ataladi?', 'Prompt', ['Label', 'Loss', 'Batch'], 'Prompt modelga vazifa va kontekstni tavsiflaydi.'),
    question('Generativ model noto‘g‘ri, ammo ishonchli tuyuladigan javob bersa bu nima?', 'Hallucination', ['Overfitting only', 'Normalization', 'Encryption'], 'Hallucination — asoslanmagan yoki noto‘g‘ri mazmunni ishonchli ohangda yaratish.'),
    question('Model natijasidagi muntazam adolatsiz farqlarni tekshirish nimaga xizmat qiladi?', 'Bias va tengsizlikni aniqlashga', ['Gradientni o‘chirishga', 'Serverni tezlatishga', 'Datasetni shifrlashga'], 'Turli guruhlardagi xatolarni solishtirish model tarafkashligini aniqlashga yordam beradi.'),
    question('Modelga shaxsiy ma’lumot yuborishdan oldin nima qilish kerak?', 'Zarurat, ruxsat va maxfiylik shartlarini tekshirish', ['Barcha ma’lumotni ommaga chiqarish', 'Parolni promptga qo‘shish', 'Auditni o‘chirish'], 'Shaxsiy ma’lumotni minimallashtirib, ruxsat va saqlash shartlarini tekshirish kerak.'),
    question('Yangi modelni mavjud oddiy usul bilan taqqoslaydigan boshlang‘ich ko‘rsatkich nima?', 'Baseline', ['Embedding', 'Tokenizer', 'Augmentation'], 'Baseline murakkab modelga nisbatan foyda bor-yo‘qligini ko‘rsatadi.'),
    question('Ishlab turgan modelga keladigan ma’lumot taqsimoti vaqt o‘tishi bilan o‘zgarsa nima deyiladi?', 'Data drift', ['Gradient descent', 'Backpropagation', 'Caching'], 'Data drift amaldagi ma’lumotlar taqsimoti o‘quv ma’lumotidan farqlanishidir.'),
    question('Yuqori ta’sirli qarorlarda AI natijasini nima bilan tekshirish muhim?', 'Inson nazorati va mustaqil tekshiruv bilan', ['Tekshirmasdan avtomatik tasdiqlash', 'Faqat modelning ishonch foiziga qarab', 'Loglarni o‘chirib tashlash'], 'Yuqori xavfli qarorlarda inson nazorati va tekshiruv javobgarlikni saqlaydi.'),
  ],
  'cyber-security': [
    question('Caesar shifri har bir harfni 3 ta oldinga suradi. "FDW" matnini oching.', 'CAT', ['DOG', 'BAT', 'CAR'], 'F→C, D→A va W→T: harfni alifboda 3 qadam orqaga suramiz.'),
    question('Caesar shifri 3 qadam bilan kodlagan "KHOOR" so‘zini oching.', 'HELLO', ['WORLD', 'HAPPY', 'HOUSE'], 'Har bir harfni 3 qadam orqaga surish KHOOR ni HELLO qiladi.'),
    question('ROT13 bilan kodlangan "FRPERG" matni nima?', 'SECRET', ['SECURE', 'SCRIPT', 'SERVER'], 'ROT13 alifbodagi harflarni 13 o‘ringa suradi; usul o‘zining teskarisidir.'),
    question('Atbash shifrida A↔Z, B↔Y. "GSV" matnini oching.', 'THE', ['CAT', 'KEY', 'END'], 'Atbash almashtirishida G→T, S→H, V→E.'),
    question('Base64 "U0FGRQ==" satri nimaga dekodlanadi?', 'SAFE', ['SAVE', 'SALT', 'SEED'], 'Base64 kodlashni qaytarib ochganda oddiy SAFE matni chiqadi; Base64 shifrlash emas.'),
    question('Teskari yozish usulida "TERCES" matnini oching.', 'SECRET', ['CREATE', 'SCREEN', 'SELECT'], 'Belgilar tartibini teskari aylantirish TERCES ni SECRET qiladi.'),
    question('Bir baytli XOR misolida ASCII "A" (0x41) ni 0x20 bilan XOR qilsak qaysi belgi chiqadi?', 'a (0x61)', ['! (0x21)', 'C (0x43)', 'A (0x41)'], '0x41 XOR 0x20 = 0x61, ASCII dagi kichik a. Bu faqat o‘quv uchun soddalashtirilgan misol.'),
    question('Shifrlangan ma’lumotni himoyalashda maxfiy kalitni qayerda saqlash kerak?', 'Kod repodan tashqarida, himoyalangan secret omborida', ['Ommaviy Git repozitoriyda', 'HTML sahifa ichida', 'URL query parametrida'], 'Secret ombori kalitni kod va ommaviy mijozdan ajratadi.'),
    question('Parollarni saqlash uchun to‘g‘ri yondashuv qaysi?', 'Argon2 yoki bcrypt kabi sekin, tuzli xeshlash', ['Qaytariladigan Base64 kodlash', 'Oddiy matn', 'Bir xil tez MD5 xeshi'], 'Parol xeshi tuz bilan birga sekin algoritmda saqlanishi kerak.'),
    question('Tuz (salt) ni parol xeshiga qo‘shishdan maqsad nima?', 'Bir xil parollarning xeshini farqlash va oldindan tuzilgan lug‘at hujumini qiyinlashtirish', ['Parolni qaytarib ochish', 'Serverni anonim qilish', 'Parol uzunligini qisqartirish'], 'Har bir parolga noyob salt ishlatish tayyor rainbow table samaradorligini pasaytiradi.'),
    question('Ikki bosqichli tasdiqlashning xavfsizlik foydasi nima?', 'Parol o‘g‘irlanganida ikkinchi omil ham talab qilinadi', ['Parol kerak bo‘lmaydi', 'Barcha trafik ochiq bo‘ladi', 'Zaxira nusxa avtomatik yaratiladi'], 'Ikkinchi mustaqil omil hisobni faqat parol sizib chiqishidan himoya qiladi.'),
    question('Fishing xabarini aniqlashda qaysi belgi shubhali?', 'Shoshiltiruvchi havola va noto‘g‘ri domen', ['Kutilgan xizmatning rasmiy domeni', 'Oldindan so‘ralgan xabarnoma', 'Mustaqil tasdiqlangan aloqa'], 'Shoshiltirish va o‘xshash, ammo noto‘g‘ri domen fishingning keng tarqalgan belgisi.'),
    question('Brauzer bilan server orasidagi HTTPS nimani himoya qiladi?', 'Tarmoq orqali uzatilayotgan trafikni shifrlaydi va server sertifikatini tekshiradi', ['Serverdagi barcha faylni shifrlaydi', 'Foydalanuvchini avtomatik tasdiqlaydi', 'Fishing havolasini yo‘q qiladi'], 'HTTPS TLS yordamida transportni himoya qiladi, lekin saytning o‘zi ishonchli ekanini kafolatlamaydi.'),
    question('Least privilege tamoyili nimani talab qiladi?', 'Har bir hisobga faqat vazifasi uchun zarur ruxsatlarni berish', ['Barcha foydalanuvchiga administrator huquqi berish', 'Ruxsat tekshiruvini olib tashlash', 'Parollarni ulashish'], 'Eng kam vakolat buzilish ta’sirini cheklaydi.'),
    question('Muhim fayllar shifrlovchi zararli dasturdan zararlansa tiklanishga nima ko‘proq yordam beradi?', 'Alohida va muntazam tekshirilgan zaxira nusxa', ['Bir xil diskdagi ikkinchi papka', 'Brauzer keshini tozalash', 'Parolni o‘zgartirmaslik'], 'Alohida, tiklanishi sinovdan o‘tgan backup ransomware ta’sirini kamaytiradi.'),
    question('Umumiy Wi-Fi da xizmatga kirayotganda qaysi amal xavfsizroq?', 'HTTPS va ko‘p bosqichli tasdiqlashni ishlatish', ['Sertifikat ogohlantirishini e’tiborsiz qoldirish', 'Parolni xabar orqali yuborish', 'Himoyani o‘chirib qo‘yish'], 'HTTPS va MFA umumiy tarmoqda sessiyani qo‘shimcha himoya qiladi.'),
    question('Xavfsizlik hodisasi gumon qilinsa, birinchi navbatda nima qilish ma’qul?', 'Ta’sirlangan qurilmani ajratib, mas’ul xavfsizlik guruhiga xabar berish', ['Dalillarni o‘chirib yuborish', 'Hodisani yashirish', 'Shubhali faylni boshqalarga yuborish'], 'Ajratish tarqalishni cheklaydi; mas’ul guruh dalillarni saqlab tekshiradi.'),
    question('Dastur yangilanishlarini o‘z vaqtida o‘rnatish nega muhim?', 'Ma’lum zaifliklarga tuzatishlarni qo‘llaydi', ['Har qanday xatoni doim yo‘q qiladi', 'Parolni keraksiz qiladi', 'Tarmoqni shifrlamaydi'], 'Yangilanishlar ko‘pincha oshkor qilingan zaifliklar uchun tuzatish olib keladi.'),
    question('Begona tizimdagi zaiflikni topgan tadqiqotchi nima qilishi kerak?', 'Ruxsatsiz foydalanishni to‘xtatib, mas’ul oshkor qilish kanaliga xabar berish', ['Ma’lumotni yuklab olib tarqatish', 'Zaiflikni ommaga darhol ishlatish', 'Tizimni o‘chirib qo‘yish'], 'Mas’ul oshkor qilish egaga tuzatish uchun imkon beradi va foydalanuvchilarni himoya qiladi.'),
    question('Tarmoqdan topilgan shifrlangan matnni ochishda qaysi tamoyil to‘g‘ri?', 'Faqat o‘quv uchun berilgan toy matn va ma’lum usulni tahlil qilish', ['Begona akkauntga kirishga urinish', 'Tizim kalitlarini taxmin qilib ishlatish', 'O‘g‘irlangan tokenni qayta ishlatish'], 'Mashqlar faqat ruxsat berilgan toy ma’lumotda bajarilishi kerak.'),
  ],
  'financial-literacy': [
    question('Shaxsiy byudjetni boshlash uchun nimani yozib borish kerak?', 'Daromad va xarajatlarni davr bo‘yicha', ['Faqat naqd pulni', 'Faqat qarzlarni', 'Boshqa odamlarning xaridlarini'], 'Daromad va xarajatlar hisobi haqiqiy pul oqimini ko‘rsatadi.'),
    question('Favqulodda jamg‘armaning asosiy vazifasi nima?', 'Kutilmagan zarur xarajatlarni qoplash', ['Yuqori xavfli savdoda qatnashish', 'Kredit limitini oshirish', 'Soliqni avtomatik bekor qilish'], 'Favqulodda zaxira daromad uzilishi yoki kutilmagan xarajatga yordam beradi.'),
    question('Yiliga 10% oddiy foizda 1 000 000 so‘m bir yildan keyin qancha foiz daromad beradi?', '100 000 so‘m', ['10 000 so‘m', '1 100 000 so‘m foiz', '1 000 000 so‘m'], 'Oddiy foiz: 1 000 000 × 0,10 × 1 = 100 000 so‘m.'),
    question('Murakkab foiz oddiy foizdan nimasi bilan farq qiladi?', 'Foiz avval hisoblangan foizga ham qo‘shiladi', ['Foiz faqat oxirgi kunda hisoblanadi', 'Asosiy summa yo‘qoladi', 'Foiz stavkasi har doim nol bo‘ladi'], 'Murakkab foizda daromad keyingi davrda ham asosiy summaga qo‘shiladi.'),
    question('Narxlar umumiy darajasi oshib, pulning xarid quvvati pasaysa bu nima?', 'Inflyatsiya', ['Diversifikatsiya', 'Likvidlik', 'Amortizatsiya'], 'Inflyatsiya vaqt o‘tishi bilan pulning xarid qobiliyatini pasaytiradi.'),
    question('Kreditni taqqoslaganda foiz stavkasidan tashqari nimani tekshirish kerak?', 'Komissiya, muddat va jami qaytariladigan summani', ['Faqat reklamadagi oylik to‘lovni', 'Bank logotipini', 'Kredit berilgan sanani'], 'Jami xarajat yashirin to‘lov va muddatga ham bog‘liq.'),
    question('Oylik daromad 5 mln, qarz to‘lovi 1 mln bo‘lsa qarz-to‘lov ulushi qancha?', '20%', ['5%', '25%', '50%'], '1 mln ÷ 5 mln = 0,2 yoki 20%.'),
    question('Investitsiyada diversifikatsiya nimaga yordam beradi?', 'Mablag‘ni turli aktivlarga taqsimlab, bitta xavfga bog‘liqlikni kamaytirishga', ['Daromadni kafolatlashga', 'Har qanday zararni yo‘q qilishga', 'Soliqni bekor qilishga'], 'Diversifikatsiya alohida aktiv muvaffaqiyatsizligining umumiy portfelga ta’sirini kamaytirishi mumkin.'),
    question('Likvid aktiv deganda nima tushuniladi?', 'Tez va katta qiymat yo‘qotmasdan naqd pulga aylantiriladigan aktiv', ['Faqat uy-joy', 'Qaytarib bo‘lmaydigan qarz', 'Muddati noma’lum majburiyat'], 'Likvidlik aktivni tezda pulga aylantirish osonligini bildiradi.'),
    question('Firibgar “hozir pul yuboring, foyda kafolatlangan” desa nima qilish kerak?', 'Taklif va tashkilotni mustaqil tekshirib, shoshilinch to‘lov yubormaslik', ['Pasport va kodlarni jo‘natish', 'Barcha jamg‘armani yuborish', 'Do‘stlarga havolani tarqatish'], 'Kafolatlangan katta daromad va shoshiltirish firibgarlik belgisi bo‘lishi mumkin.'),
    question('Xarajatlarni “zarur” va “ixtiyoriy” guruhlarga ajratish nimaga yordam beradi?', 'Byudjetda qisqartirish mumkin bo‘lgan joyni topishga', ['Daromadni avtomatik oshirishga', 'Kredit foizini bekor qilishga', 'Inflyatsiyani to‘xtatishga'], 'Guruhlash ustuvor ehtiyojlarni ajratib, sarfni ongli boshqarishga yordam beradi.'),
    question('Jamg‘arma stavkasi daromad 4 mln, tejab qolingan pul 400 ming bo‘lsa qancha?', '10%', ['1%', '4%', '40%'], '400 000 ÷ 4 000 000 = 10%.'),
    question('Kredit shartnomasini imzolashdan oldin nima qilish kerak?', 'Jami to‘lov, jarima va muddat shartlarini o‘qib tushunish', ['Faqat birinchi sahifani ko‘rish', 'Bo‘sh joylarni imzolash', 'Shartlarni keyinroq so‘rash'], 'To‘lov majburiyatlari va jarimalar shartnomada aniq ko‘rsatiladi.'),
    question('Minimal kredit to‘lovini muntazam to‘lash nimaga olib kelishi mumkin?', 'Qarz uzoqroq saqlanib, jami foiz ko‘payishiga', ['Qarz darhol yopilishiga', 'Foizlar bekor bo‘lishiga', 'Kredit tarixining yo‘qolishiga'], 'Minimal to‘lov qarz asosiy qismini sekin kamaytirishi mumkin.'),
    question('Nominal daromad 8%, inflyatsiya taxminan 5% bo‘lsa real daromad taxminan qancha?', '3%', ['13%', '5%', '40%'], 'Taxminiy real daromad nominal stavkadan inflyatsiyani ayirganda 3% bo‘ladi.'),
    question('Moliyaviy maqsadni yaxshi belgilash uchun qaysi yondashuv foydali?', 'Miqdor, muddat va muntazam ajratmani yozib chiqish', ['Faqat “ko‘proq pul” deb belgilash', 'Xarajatni hisoblamaslik', 'Maqsadni boshqalarga topshirish'], 'Aniq miqdor va muddat maqsadga erishishni rejalash imkonini beradi.'),
    question('Shaxsiy ma’lumot yoki bank tasdiqlash kodini kutilmagan qo‘ng‘iroqda so‘rashsa nima qilish kerak?', 'Kodni bermasdan, tashkilotning rasmiy raqamiga o‘zingiz qo‘ng‘iroq qilish', ['SMS kodni aytish', 'Karta rasmini yuborish', 'Masofaviy boshqaruv ilovasini o‘rnatish'], 'Tasdiqlash kodi maxfiy; rasmiy kanal orqali qo‘ng‘iroqni tekshirish kerak.'),
    question('Imkoniyat xarajati nimani anglatadi?', 'Bir tanlov sabab voz kechilgan eng yaxshi muqobil foydani', ['Bank xizmat haqini', 'Soliq deklaratsiyasini', 'Kechikish jarimasini'], 'Imkoniyat xarajati tanlov qilganda olinmay qolgan eng yaxshi alternativadir.'),
    question('Kutilayotgan daromadi yuqori investitsiya odatda nimaga ega bo‘lishi mumkin?', 'Yuqoriroq xavfga', ['Mutlaq kafolatga', 'Hech qanday o‘zgaruvchanlikka', 'Doimiy zarar bo‘lmasligiga'], 'Yuqori kutilgan daromad odatda yuqori xavf bilan bog‘liq, kafolat emas.'),
    question('Daromad va xarajatni solishtirganda har oy xarajat daromaddan ko‘p chiqsa birinchi qadam qaysi?', 'Xarajatlarni yozib, zarur va qisqartiriladigan qismlarni aniqlash', ['Yangi qarz olib sarflashni davom ettirish', 'Qarzlarni yashirish', 'Byudjetni hisoblamaslik'], 'Aniq xarajatlar ro‘yxati muammoni ko‘rsatib, reja tuzishga yordam beradi.'),
  ],
};

const iqPracticeQuestions: SeedQuestion[] = [
  question('Ketma-ketlikni davom ettiring: 2, 6, 12, 20, 30, ?', '42', ['40', '36', '44'], 'Farqlar 4, 6, 8, 10; keyingi farq 12, demak 30+12=42.'),
  question('3, 9, 27, 81, ? ketma-ketligida keyingi son qaysi?', '243', ['162', '108', '324'], 'Har bir had 3 ga ko‘paytiriladi: 81×3=243.'),
  question('Harflar ketma-ketligi A, C, F, J, O, ? qanday davom etadi?', 'U', ['T', 'V', 'W'], 'Alifbodagi qadamlar +2, +3, +4, +5; keyingisi +6 bo‘lib U chiqadi.'),
  question('Qaysi biri qolgan uchtasiga mansub emas: doira, kvadrat, uchburchak, olma?', 'Olma', ['Doira', 'Kvadrat', 'Uchburchak'], 'Birinchi uchtasi geometrik shakl, olma esa meva.'),
  question('5 ishchi 5 daqiqada 5 buyum tayyorlasa, 100 ishchi 5 daqiqada nechta tayyorlaydi?', '100 ta', ['20 ta', '500 ta', '5 ta'], 'Har ishchi 5 daqiqada bitta buyum tayyorlaydi; 100 ishchi 100 ta qiladi.'),
  question('Barcha LOR lar MIP. Barcha MIP lar ZEN. Demak barcha LOR lar nima?', 'ZEN', ['MIP emas', 'Faqat ayrimlari ZEN', 'Buni aniqlab bo‘lmaydi'], 'LOR ⊆ MIP va MIP ⊆ ZEN bo‘lsa, LOR ⊆ ZEN.'),
  question('Bugun dushanba bo‘lsa, 10 kundan keyin haftaning qaysi kuni?', 'Payshanba', ['Chorshanba', 'Juma', 'Yakshanba'], '10 kun = 7+3; dushanbadan uch kun keyin payshanba.'),
  question('1, 1, 2, 3, 5, 8, ? ketma-ketligida keyingi had qaysi?', '13', ['11', '14', '16'], 'Har bir had oldingi ikki hadning yig‘indisi: 5+8=13.'),
  question('Bir xil qoidada 4→16, 7→49 bo‘lsa, 9→?', '81', ['18', '72', '27'], 'Son o‘ziga ko‘paytirilgan: 9²=81.'),
  question('Ali Valining chapida, Vali esa Salimning chapida turibdi. O‘rtada kim?', 'Vali', ['Ali', 'Salim', 'Aniqlab bo‘lmaydi'], 'Tartib Ali–Vali–Salim, shuning uchun Vali o‘rtada.'),
  question('Soat 3:00 da soat va minut millari orasidagi kichik burchak necha gradus?', '90°', ['45°', '120°', '180°'], '3:00 da minut mili 12 da, soat mili 3 da; burchak 90°.'),
  question('Agar barcha qushlar tuxum qo‘ysa va pingvin qush bo‘lsa, qaysi xulosa mantiqan kelib chiqadi?', 'Pingvin tuxum qo‘yadi', ['Pingvin ucha oladi', 'Barcha tuxum qo‘yuvchilar qush', 'Pingvin sutemizuvchi'], 'Berilgan ikki shartdan pingvin ham tuxum qo‘yishi kelib chiqadi.'),
  question('Bo‘sh katakni toping: 2, 5, 10, 17, 26, ?', '37', ['35', '36', '39'], 'Farqlar 3, 5, 7, 9; keyingi farq 11, 26+11=37.'),
  question('Kitob sahifalari 1 dan 20 gacha raqamlangan. "1" raqami nechta marta uchraydi?', '12', ['11', '10', '20'], '1 dan 9 gacha bir marta, 10–19 da o‘n marta, 20 da yana bir marta: jami 12.'),
  question('Bir qutida 3 qizil va 2 ko‘k shar bor. Ko‘rmasdan bitta shar olinsa, qaysi rang ehtimoli yuqori?', 'Qizil', ['Ko‘k', 'Ikkalasi teng', 'Oq'], 'Qizil sharlar 3 ta, ko‘k sharlar 2 ta; qizil olish ehtimoli yuqoriroq.'),
  question('Agar 2 mushuk 2 daqiqada 2 sichqon tutsa, bir xil tezlikda 4 mushuk 4 daqiqada nechta tutadi?', '8 ta', ['4 ta', '2 ta', '16 ta'], 'Har mushuk 2 daqiqada bittadan tutadi; 4 mushuk 4 daqiqada 8 ta tutadi.'),
  question('Qaysi son boshqalaridan farq qiladi: 16, 25, 36, 48, 64?', '48', ['16', '25', '64'], '16, 25, 36 va 64 to‘liq kvadratlar; 48 to‘liq kvadrat emas.'),
  question('Daraxt soyasi 6 metr, tayoq soyasi 2 metr. Tayoq 1 metr bo‘lsa, o‘xshash sharoitda daraxt balandligi qancha?', '3 metr', ['2 metr', '4 metr', '12 metr'], 'Balandlik-soya nisbati bir xil: 1/2 = h/6, shuning uchun h=3.'),
  question('Bir oilada 2 ota va 2 o‘g‘il bor, lekin jami 3 kishi. Bu qanday mumkin?', 'Bobo, ota va o‘g‘il bor', ['Bir kishi hisobdan chiqarilgan', 'Ikki kishi egizak', 'Ma’lumot ziddiyatli'], 'Bobo ham ota, o‘g‘il ham ota bo‘lishi mumkin; rollar ustma-ust keladi.'),
  question('Agar bugungi sana seshanba bo‘lsa, 100 kundan keyin haftaning qaysi kuni?', 'Payshanba', ['Chorshanba', 'Juma', 'Dushanba'], '100 ni 7 ga bo‘lganda qoldiq 2; seshanbadan ikki kun keyin payshanba.'),
];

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
    const courseQuestions = questionsByCourse[courseData.slug];
    if (!courseQuestions || courseQuestions.length !== 20) {
      throw new Error(`Test savollari to‘liq emas: ${courseData.slug}`);
    }
    for (const [questionIndex, item] of courseQuestions.entries()) {
      const questionRecord = await prisma.question.upsert({
        where: { testId_sortOrder: { testId: test.id, sortOrder: questionIndex + 1 } },
        create: {
          testId: test.id,
          scope: QuestionScope.COURSE_FINAL,
          prompt: item.prompt,
          sortOrder: questionIndex + 1,
          difficulty: item.difficulty,
          explanation: item.explanation,
        },
        update: {
          prompt: item.prompt,
          difficulty: item.difficulty,
          explanation: item.explanation,
        },
        select: { id: true },
      });
      const options = [
        { text: item.correct, isCorrect: true },
        ...item.incorrect.map((text) => ({ text, isCorrect: false })),
      ];
      await upsertOptions(questionRecord.id, options);
    }

    console.info(`Namunaviy kurs tayyorlandi: ${courseData.slug} (${courseIndex + 1}/5)`);
  }

  for (const [questionIndex, item] of iqPracticeQuestions.entries()) {
    const identity = {
      scope: QuestionScope.IQ,
      subject: 'Talaba+ IQ mantiqiy mashqlari',
      ticketNumber: questionIndex + 1,
    };
    const existing = await prisma.question.findFirst({
      where: identity,
      select: { id: true },
    });
    const questionRecord = existing
      ? await prisma.question.update({
          where: { id: existing.id },
          data: {
            prompt: item.prompt,
            difficulty: item.difficulty,
            explanation: item.explanation,
            sortOrder: questionIndex + 1,
          },
          select: { id: true },
        })
      : await prisma.question.create({
          data: {
            ...identity,
            prompt: item.prompt,
            difficulty: item.difficulty,
            explanation: item.explanation,
            sortOrder: questionIndex + 1,
          },
          select: { id: true },
        });
    const options = [
      { text: item.correct, isCorrect: true },
      ...item.incorrect.map((text) => ({ text, isCorrect: false })),
    ];
    await upsertOptions(questionRecord.id, options);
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

async function upsertOptions(
  questionId: string,
  options: Array<{ text: string; isCorrect: boolean }>,
): Promise<void> {
  for (const [optionIndex, option] of options.entries()) {
    await prisma.option.upsert({
      where: { questionId_sortOrder: { questionId, sortOrder: optionIndex + 1 } },
      create: {
        questionId,
        sortOrder: optionIndex + 1,
        text: option.text,
        isCorrect: option.isCorrect,
      },
      update: { text: option.text, isCorrect: option.isCorrect },
    });
  }
}
