import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seed boshlandi...');

  // 1. Boshlang'ich ADMIN foydalanuvchi (maxfiy parol: n1monjon_alisherov)
  const adminLogin = 'n1monjon_alisherov';
  const passwordHash = await bcrypt.hash('n1monjon_alisherov', 12);

  await prisma.user.upsert({
    where: { email: adminLogin },
    update: {},
    create: {
      email: adminLogin,
      name: "No'monjon Alisherov",
      passwordHash,
      role: Role.ADMIN,
      isActive: true,
      mustChangePassword: false,
    },
  });
  console.log(`Admin tayyor (parol o'rnatildi).`);

  // 2. Sayt sozlamalari va Hero (eski saytdan olingan ma'lumotlar)
  await prisma.siteSetting.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      brandName: "No'monjon",
      logoBadge: 'NO',
      logoUrl: null,
      heroImageUrl: '/images/hero.png',
      isAvailable: true,
      availabilityText: {
        uz: 'Yangi loyihalar uchun ochiqman',
        ru: 'Открыт к новым проектам',
        en: 'Available for new projects',
      },
      heroTitle: {
        uz: "Men No'monjon, Web Developer",
        ru: "Я No'monjon, Web Developer",
        en: "I'm No'monjon, Web Developer",
      },
      heroSubtitle: {
        uz: 'Zamonaviy, tez va ishonchli veb-saytlar hamda web-ilovalar yarataman',
        ru: 'Создаю современные, быстрые и надёжные сайты и веб-приложения',
        en: 'I build modern, fast, and reliable websites and web applications',
      },
      heroDescription: {
        uz: "Biznesingiz uchun tez, chiroyli va telefonda qulay ishlaydigan saytlar yarataman. G'oyadan tayyor saytgacha yonma-yon ishlaymiz.",
        ru: 'Создаю быстрые, красивые сайты, которые отлично работают на телефоне. От идеи до запуска работаем бок о бок.',
        en: 'I build fast, good-looking websites that work great on phones. From the first idea to a finished launch, we work side by side.',
      },
      aboutTitle: {
        uz: "Chiroyli bo'lishi bilan birga natija beradigan saytlar.",
        ru: 'Сайты, которые выглядят отлично и приносят результат.',
        en: 'Websites that look great and get results.',
      },
      aboutText: {
        uz: "Men veb-dasturchiman. Menga sayt shunchaki chiroyli bo'lishi emas, mijozga haqiqiy natija berishi muhim: tez ochilsin, telefonda qulay bo'lsin va foydalanuvchi kerakli joyni darrov topsin. Har bir loyihada aniq muloqot va tartibli kodga e'tibor beraman.",
        ru: 'Я веб-разработчик. Для меня сайт важен не только красотой, но и реальным результатом для клиента: он быстро открывается, удобен на телефоне, и нужное находится сразу. В каждом проекте я слежу за понятным общением и чистым кодом.',
        en: "I'm a web developer. A site matters to me not just for how it looks but for the real result it gives the client: it opens fast, feels right on a phone and lets people find what they need at once. In every project I focus on clear communication and clean code.",
      },
      footerText: {
        uz: "© 2026 No'monjon Alisherov. Barcha huquqlar himoyalangan.",
        ru: "© 2026 No'monjon Alisherov. Все права защищены.",
        en: "© 2026 No'monjon Alisherov. All rights reserved.",
      },
      seoTitle: {
        uz: "No'monjon Alisherov — Web Developer",
        ru: "No'monjon Alisherov — Веб-разработчик",
        en: "No'monjon Alisherov — Web Developer",
      },
      seoDescription: {
        uz: "No'monjon Alisherov — Web Developer. Zamonaviy, tez va ishonchli veb-saytlar.",
        ru: "No'monjon Alisherov — Веб-разработчик. Современные, быстрые и надёжные сайты.",
        en: "No'monjon Alisherov — Web Developer. Modern, fast, and reliable websites.",
      },
      email: 'nomonjonalisherov9@gmail.com',
      phone: '+998 77 514 44 03',
      telegramUrl: 'https://t.me/mamatkazin4',
      githubUrl: null,
      linkedinUrl: null,
    },
  });
  console.log('SiteSetting tayyor.');

  // 3. Texnologiyalar (eski saytdagi 13 ta + NestJS va PostgreSQL)
  const technologies = [
    { name: 'HTML5', category: 'Frontend', order: 1 },
    { name: 'CSS3', category: 'Frontend', order: 2 },
    { name: 'SCSS / SASS', category: 'Frontend', order: 3 },
    { name: 'JavaScript', category: 'Frontend', order: 4 },
    { name: 'TypeScript', category: 'Language', order: 5 },
    { name: 'React', category: 'Frontend', order: 6 },
    { name: 'Next.js', category: 'Frontend', order: 7 },
    { name: 'Tailwind CSS', category: 'Frontend', order: 8 },
    { name: 'Node.js', category: 'Backend', order: 9 },
    { name: 'NestJS', category: 'Backend', order: 10 },
    { name: 'PostgreSQL', category: 'Database', order: 11 },
    { name: 'REST API', category: 'Backend', order: 12 },
    { name: 'Tilda', category: 'No-Code', order: 13 },
    { name: 'Figma', category: 'Design', order: 14 },
    { name: 'Git', category: 'Tools', order: 15 },
  ];

  for (const tech of technologies) {
    await prisma.technology.upsert({
      where: { name: tech.name },
      update: {},
      create: {
        name: tech.name,
        category: tech.category,
        order: tech.order,
        isActive: true,
      },
    });
  }
  console.log(`${technologies.length} ta texnologiya tayyor.`);

  // 4. Loyihalar (eski saytdagi 6 ta amaliy loyiha)
  const projects = [
    {
      slug: 'book-manager',
      title: {
        uz: 'Book Manager',
        ru: 'Book Manager',
        en: 'Book Manager',
      },
      shortDescription: {
        uz: "Kitoblar katalogi: kitob qo'shish, tahrirlash va o'chirish, nom va muallif bo'yicha qidiruv, janr bo'yicha filtr hamda saralash.",
        ru: 'Каталог книг: добавление, редактирование и удаление, поиск по названию и автору, фильтр по жанру и сортировка.',
        en: 'Book catalog: add, edit, and delete books, search by title and author, filter by genre, and sort.',
      },
      fullDescription: {
        uz: "<h2>Loyiha haqida</h2><p>Book Manager — bu MockAPI bilan integratsiya qilingan to'liq CRUD kitoblar katalogi. Foydalanuvchilar yangi kitob qo'shishi, mavjudlarini tahrirlashi, o'chirishi, shuningdek nom, muallif va janr bo'yicha tez qidirishi mumkin.</p><ul><li>To'liq CRUD operatsiyalari (Fetch API + MockAPI)</li><li>Nom va muallif bo'yicha real-time qidiruv</li><li>Janr bo'yicha filtrlash va saralash</li></ul>",
        ru: '<h2>О проекте</h2><p>Book Manager — полноценный CRUD каталог книг на базе MockAPI. Пользователи могут добавлять, редактировать и удалять книги, а также искать по названию, автору и жанру.</p><ul><li>Полные CRUD операции (Fetch API + MockAPI)</li><li>Поиск в реальном времени по названию и автору</li><li>Фильтрация по жанру и сортировка</li></ul>',
        en: '<h2>About the Project</h2><p>Book Manager is a full CRUD book catalog integrated with MockAPI. Users can add, edit, and delete books, as well as search by title, author, and filter by genre.</p><ul><li>Full CRUD operations (Fetch API + MockAPI)</li><li>Real-time search by title and author</li><li>Genre filtering and sorting</li></ul>',
      },
      coverImageUrl: '/images/p-books.jpg',
      galleryUrls: ['/images/p-books.jpg', '/images/desk.png', '/images/work.png'],
      liveUrl: 'https://nomonjon-alisherov-portfolio1.vercel.app/projects/books-manager.html',
      githubUrl: null,
      techStack: ['JavaScript', 'Fetch API', 'MockAPI', 'CRUD'],
      order: 1,
      isFeatured: true,
    },
    {
      slug: 'student-management',
      title: {
        uz: 'Student Management',
        ru: 'Student Management',
        en: 'Student Management',
      },
      shortDescription: {
        uz: "Talabalar boshqaruvi: karta ko'rinishidagi ro'yxat, yangi talaba qo'shish, tahrirlash, o'chirish va ism bo'yicha qidiruv.",
        ru: 'Управление студентами: список карточек, добавление, редактирование и удаление, поиск по имени.',
        en: 'Student management: a card list, adding, editing and deleting students, and search by name.',
      },
      fullDescription: {
        uz: "<h2>Loyiha haqida</h2><p>Talabalar ma'lumotlarini karta ko'rinishida boshqarish tizimi. Yangi talabalarni qo'shish, tahrirlash, o'chirish va ism bo'yicha tez izlash imkoniyatiga ega.</p>",
        ru: '<h2>О проекте</h2><p>Система управления данными студентов в виде карточек с возможностью добавления, редактирования, удаления и поиска по имени.</p>',
        en: '<h2>About the Project</h2><p>A card-based student management system featuring adding, editing, deleting, and instant search by name.</p>',
      },
      coverImageUrl: '/images/p-students.jpg',
      galleryUrls: ['/images/p-students.jpg', '/images/desk2.png'],
      liveUrl: 'https://nomonjon-alisherov-portfolio1.vercel.app/projects/students.html',
      githubUrl: null,
      techStack: ['JavaScript', 'Fetch API', 'MockAPI', 'CRUD'],
      order: 2,
      isFeatured: true,
    },
    {
      slug: 'todo-list',
      title: {
        uz: 'Todo List',
        ru: 'Todo List',
        en: 'Todo List',
      },
      shortDescription: {
        uz: "Vazifalar ro'yxati: qo'shish, tahrirlash, o'chirish va Hammasi / Faol / Bajarilgan bo'yicha filtr.",
        ru: 'Список задач: добавление, редактирование, удаление и фильтр Все / Активные / Выполненные.',
        en: 'A task list: add, edit and delete tasks and filter by All / Active / Completed.',
      },
      fullDescription: {
        uz: "<h2>Loyiha haqida</h2><p>REST API bilan ishlaydigan kundalik vazifalar menejeri. Vazifalarni qo'shish, tahrirlash, bajarilgan deb belgilash va holat bo'yicha filtrlash mumkin.</p>",
        ru: '<h2>О проекте</h2><p>Менеджер задач на основе REST API с добавлением, редактированием, отметкой выполнения и фильтрацией по статусу.</p>',
        en: '<h2>About the Project</h2><p>A REST API-powered task manager supporting creating, editing, completing, and filtering tasks by status.</p>',
      },
      coverImageUrl: '/images/p-todo.jpg',
      galleryUrls: ['/images/p-todo.jpg'],
      liveUrl: 'https://nomonjon-alisherov-portfolio1.vercel.app/projects/todo.html',
      githubUrl: null,
      techStack: ['JavaScript', 'Fetch API', 'REST'],
      order: 3,
      isFeatured: true,
    },
    {
      slug: 'comments-panel',
      title: {
        uz: 'Comments',
        ru: 'Comments',
        en: 'Comments',
      },
      shortDescription: {
        uz: "Izohlar paneli: izoh qo'shish, tahrirlash, o'chirish va ism yoki email bo'yicha qidiruv.",
        ru: 'Панель комментариев: добавление, редактирование, удаление и поиск по имени или email.',
        en: 'A comments panel: add, edit and delete comments, and search by name or email.',
      },
      fullDescription: {
        uz: "<h2>Loyiha haqida</h2><p>REST API orqali izohlarni boshqarish paneli: yangi izoh qo'shish, tahrirlash, o'chirish hamda ism yoki email bo'yicha tez qidiruv.</p>",
        ru: '<h2>О проекте</h2><p>Панель управления комментариями через REST API: добавление, редактирование, удаление и быстрый поиск по имени или email.</p>',
        en: '<h2>About the Project</h2><p>A REST API comments management panel supporting adding, editing, deleting, and searching by name or email.</p>',
      },
      coverImageUrl: '/images/p-comments.jpg',
      galleryUrls: ['/images/p-comments.jpg'],
      liveUrl: 'https://nomonjon-alisherov-portfolio1.vercel.app/projects/comments.html',
      githubUrl: null,
      techStack: ['JavaScript', 'Fetch API', 'REST'],
      order: 4,
      isFeatured: false,
    },
    {
      slug: 'albums-catalog',
      title: {
        uz: 'Albums',
        ru: 'Albums',
        en: 'Albums',
      },
      shortDescription: {
        uz: "Albomlar ro'yxati: yangi albom qo'shish, nomini tahrirlash, o'chirish va qidirish.",
        ru: 'Список альбомов: добавление, переименование, удаление и поиск.',
        en: 'An album list: add new albums, rename, delete and search.',
      },
      fullDescription: {
        uz: "<h2>Loyiha haqida</h2><p>Albomlar ro'yxatini boshqarish ilovasi: yangi albom qo'shish, nomini yangilash, o'chirish va sarlavha bo'yicha qidirish.</p>",
        ru: '<h2>О проекте</h2><p>Приложение для управления списком альбомов: добавление, переименование, удаление и поиск по названию.</p>',
        en: '<h2>About the Project</h2><p>An albums list application allowing users to add, rename, delete, and search albums.</p>',
      },
      coverImageUrl: '/images/p-albums.jpg',
      galleryUrls: ['/images/p-albums.jpg'],
      liveUrl: 'https://nomonjon-alisherov-portfolio1.vercel.app/projects/albums.html',
      githubUrl: null,
      techStack: ['JavaScript', 'Fetch API', 'REST'],
      order: 5,
      isFeatured: false,
    },
    {
      slug: 'user-management',
      title: {
        uz: 'User Management',
        ru: 'User Management',
        en: 'User Management',
      },
      shortDescription: {
        uz: "Foydalanuvchilar ro'yxati: nom bo'yicha qo'shish hamda ID orqali o'chirish va tahrirlash.",
        ru: 'Список пользователей: добавление по имени, а также редактирование и удаление по ID.',
        en: 'User list: add by name, as well as edit and delete by ID.',
      },
      fullDescription: {
        uz: "<h2>Loyiha haqida</h2><p>Foydalanuvchilar ro'yxatini REST API orqali boshqarish tizimi: yangi foydalanuvchi qo'shish, ID orqali tahrirlash va o'chirish.</p>",
        ru: '<h2>О проекте</h2><p>Система управления списком пользователей через REST API: добавление, редактирование и удаление по ID.</p>',
        en: '<h2>About the Project</h2><p>A REST API user management interface supporting adding users and editing or deleting by ID.</p>',
      },
      coverImageUrl: '/images/p-users.jpg',
      galleryUrls: ['/images/p-users.jpg'],
      liveUrl: 'https://nomonjon-alisherov-portfolio1.vercel.app/projects/user-management.html',
      githubUrl: null,
      techStack: ['JavaScript', 'Fetch API', 'REST'],
      order: 6,
      isFeatured: false,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: {
        ...project,
        isPublished: true,
      },
    });
  }
  console.log(`${projects.length} ta loyiha tayyor.`);

  // 5. Xizmatlar (eski saytdagi 6 ta xizmat)
  const existingServicesCount = await prisma.service.count();
  if (existingServicesCount === 0) {
    const services = [
      {
        title: { uz: 'Landing page', ru: 'Лендинг', en: 'Landing page' },
        description: {
          uz: 'Mahsulot yoki xizmatingiz uchun bir sahifali, aniq maqsadli sayt.',
          ru: 'Одностраничный сайт с чёткой целью для вашего продукта или услуги.',
          en: 'A focused single-page website for your product or service.',
        },
        iconName: 'Layout',
        order: 1,
      },
      {
        title: { uz: 'Biznes sayt', ru: 'Сайт для бизнеса', en: 'Business website' },
        description: {
          uz: "Kompaniyangizni ishonchli ko'rsatadigan zamonaviy sayt.",
          ru: 'Современный сайт, который уверенно представляет вашу компанию.',
          en: 'A modern site that presents your company with confidence.',
        },
        iconName: 'Briefcase',
        order: 2,
      },
      {
        title: { uz: "Onlayn do'kon", ru: 'Интернет-магазин', en: 'Online store' },
        description: {
          uz: "Katalog, savat va buyurtmalar bilan ishlaydigan do'kon.",
          ru: 'Магазин с каталогом, корзиной и оформлением заказов.',
          en: 'A shop with catalog, cart, and orders.',
        },
        iconName: 'ShoppingBag',
        order: 3,
      },
      {
        title: { uz: "Ko'p sahifali sayt", ru: 'Многостраничный сайт', en: 'Multipage website' },
        description: {
          uz: "Tuzilmasi aniq, keyin kengaytirish oson bo'lgan sayt.",
          ru: 'Сайт с понятной структурой, который легко расширять в будущем.',
          en: 'A clearly structured site that is easy to extend later.',
        },
        iconName: 'Layers',
        order: 4,
      },
      {
        title: { uz: 'Figma dan kodga', ru: 'Вёрстка из Figma', en: 'Figma to code' },
        description: {
          uz: 'Figma dizaynini piksel aniqligida kodga aylantiraman.',
          ru: 'Перевожу дизайн из Figma в чистый код с точностью до пикселя.',
          en: 'I convert Figma designs into pixel-accurate clean code.',
        },
        iconName: 'Figma',
        order: 5,
      },
      {
        title: { uz: 'Tilda saytlar', ru: 'Сайты на Tilda', en: 'Tilda websites' },
        description: {
          uz: "Tilda da tez yig'iladigan va o'zingiz boshqara oladigan sayt.",
          ru: 'Быстрые сайты на Tilda, которыми вы сможете управлять самостоятельно.',
          en: 'Fast Tilda websites that you can easily manage yourself.',
        },
        iconName: 'Globe',
        order: 6,
      },
    ];

    await prisma.service.createMany({ data: services });
    console.log(`${services.length} ta xizmat tayyor.`);
  }

  console.log('Seed muvaffaqiyatli yakunlandi!');
}

main()
  .catch((e) => {
    console.error('Seed xatoligi:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
