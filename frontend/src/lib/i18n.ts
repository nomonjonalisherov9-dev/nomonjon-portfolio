import { Locale } from './types';

export const LOCALES: Locale[] = ['uz', 'en', 'ru'];

export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export const UI_DICT: Record<
  Locale,
  {
    nav: {
      home: string;
      tech: string;
      experience: string;
      projects: string;
      services: string;
      contact: string;
    };
    hero: {
      viewProjects: string;
      contactMe: string;
      telegram: string;
      email: string;
    };
    sections: {
      techBadge: string;
      techTitle: string;
      techSubtitle: string;
      expBadge: string;
      expTitle: string;
      expSubtitle: string;
      present: string;
      projectsBadge: string;
      projectsTitle: string;
      projectsSubtitle: string;
      liveSite: string;
      github: string;
      details: string;
      servicesBadge: string;
      servicesTitle: string;
      servicesSubtitle: string;
      orderNow: string;
      contactBadge: string;
      contactTitle: string;
      contactSubtitle: string;
    };
    contactForm: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      directTelegram: string;
      directPhone: string;
      directEmail: string;
    };
    projectDetail: {
      backToProjects: string;
      visitLive: string;
      viewGithub: string;
      gallery: string;
      prevProject: string;
      nextProject: string;
      notFound: string;
    };
  }
> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      tech: 'Texnologiyalar',
      experience: 'Ish joyim',
      projects: 'Loyihalarim',
      services: 'Xizmatlarim',
      contact: "Bog'lanish",
    },
    hero: {
      viewProjects: "Loyihalarimni ko'rish",
      contactMe: "Bog'lanish",
      telegram: 'Telegram',
      email: 'Email',
    },
    sections: {
      techBadge: 'Texnologiyalar',
      techTitle: 'Ishlatadigan texnologiyalarim',
      techSubtitle: 'Kundalik ishda zamonaviy va ishonchli vositalardan foydalanaman.',
      expBadge: 'Tajriba',
      expTitle: 'Ish joylarim',
      expSubtitle: 'Amaliy tajribam va jamoalardagi faoliyatim.',
      present: 'Hozirgacha',
      projectsBadge: 'Portfolio',
      projectsTitle: 'Loyihalarim',
      projectsSubtitle: 'Amaliy veb-ilovalar va biznes uchun yaratilgan loyihalar.',
      liveSite: 'Sayt',
      github: 'GitHub',
      details: 'Batafsil',
      servicesBadge: 'Xizmatlar',
      servicesTitle: 'Sizga nima qilib bera olaman',
      servicesSubtitle: "G'oyadan tayyor mahsulotgacha sifatli veb-yechimlar.",
      orderNow: 'Buyurtma berish',
      contactBadge: 'Aloqa',
      contactTitle: "Keling, birga loyiha quramiz",
      contactSubtitle: "Xabar qoldiring yoki o'zingizga qulay kanal orqali bog'laning.",
    },
    contactForm: {
      name: 'Ismingiz',
      namePlaceholder: 'Masalan: Jasur Karimov',
      email: 'Email',
      emailPlaceholder: 'email@example.com',
      phone: 'Telefon (ixtiyoriy)',
      phonePlaceholder: '+998 90 123 45 67',
      message: 'Xabaringiz',
      messagePlaceholder: 'Loyihangiz haqida qisqacha yozing...',
      submit: 'Xabar yuborish',
      sending: 'Yuborilmoqda...',
      success: "Rahmat! Xabaringiz qabul qilindi, tez orada bog'lanaman.",
      error: "Xabar yuborishda xatolik yuz berdi. Qayta urinib ko'ring.",
      directTelegram: 'Telegram orqali yozish',
      directPhone: "Qo'ng'iroq qilish",
      directEmail: 'Email yozish',
    },
    projectDetail: {
      backToProjects: 'Loyihalarga qaytish',
      visitLive: "Jonli saytni ko'rish",
      viewGithub: 'GitHub kodi',
      gallery: 'Loyiha galereyasi',
      prevProject: 'Oldingi loyiha',
      nextProject: 'Keyingi loyiha',
      notFound: 'Loyiha topilmadi',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      tech: 'Технологии',
      experience: 'Опыт',
      projects: 'Проекты',
      services: 'Услуги',
      contact: 'Контакты',
    },
    hero: {
      viewProjects: 'Смотреть проекты',
      contactMe: 'Связаться',
      telegram: 'Telegram',
      email: 'Email',
    },
    sections: {
      techBadge: 'Технологии',
      techTitle: 'Технологии, с которыми работаю',
      techSubtitle: 'Современные и надёжные инструменты для веб-разработки.',
      expBadge: 'Опыт работы',
      expTitle: 'Места работы',
      expSubtitle: 'Мой практический опыт и участие в командах.',
      present: 'По настоящее время',
      projectsBadge: 'Портфолио',
      projectsTitle: 'Мои проекты',
      projectsSubtitle: 'Реальные веб-приложения и проекты для бизнеса.',
      liveSite: 'Сайт',
      github: 'GitHub',
      details: 'Подробнее',
      servicesBadge: 'Услуги',
      servicesTitle: 'Что я могу сделать для вас',
      servicesSubtitle: 'Качественные веб-решения от идеи до запуска.',
      orderNow: 'Заказать',
      contactBadge: 'Контакты',
      contactTitle: 'Давайте создадим проект вместе',
      contactSubtitle: 'Оставьте сообщение или свяжитесь удобным способом.',
    },
    contactForm: {
      name: 'Ваше имя',
      namePlaceholder: 'Например: Алексей Иванов',
      email: 'Email',
      emailPlaceholder: 'email@example.com',
      phone: 'Телефон (необязательно)',
      phonePlaceholder: '+998 90 123 45 67',
      message: 'Сообщение',
      messagePlaceholder: 'Кратко расскажите о вашем проекте...',
      submit: 'Отправить сообщение',
      sending: 'Отправка...',
      success: 'Спасибо! Ваше сообщение принято, скоро свяжусь с вами.',
      error: 'Ошибка при отправке. Попробуйте снова.',
      directTelegram: 'Написать в Telegram',
      directPhone: 'Позвонить',
      directEmail: 'Написать на Email',
    },
    projectDetail: {
      backToProjects: 'Назад к проектам',
      visitLive: 'Открыть сайт',
      viewGithub: 'Код на GitHub',
      gallery: 'Галерея проекта',
      prevProject: 'Предыдущий проект',
      nextProject: 'Следующий проект',
      notFound: 'Проект не найден',
    },
  },
  en: {
    nav: {
      home: 'Home',
      tech: 'Technologies',
      experience: 'Experience',
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      viewProjects: 'View my projects',
      contactMe: 'Get in touch',
      telegram: 'Telegram',
      email: 'Email',
    },
    sections: {
      techBadge: 'Tech Stack',
      techTitle: 'Technologies I work with',
      techSubtitle: 'Modern, reliable tools I use every day to build web products.',
      expBadge: 'Experience',
      expTitle: 'Work Experience',
      expSubtitle: 'My professional journey and roles.',
      present: 'Present',
      projectsBadge: 'Portfolio',
      projectsTitle: 'Featured Projects',
      projectsSubtitle: 'Practical web applications and real-world client projects.',
      liveSite: 'Live Site',
      github: 'GitHub',
      details: 'Details',
      servicesBadge: 'Services',
      servicesTitle: 'What I can build for you',
      servicesSubtitle: 'End-to-end web solutions from concept to production.',
      orderNow: 'Order now',
      contactBadge: 'Contact',
      contactTitle: "Let's build something great together",
      contactSubtitle: 'Send a message or reach out directly through any channel.',
    },
    contactForm: {
      name: 'Your name',
      namePlaceholder: 'e.g. John Doe',
      email: 'Email',
      emailPlaceholder: 'email@example.com',
      phone: 'Phone (optional)',
      phonePlaceholder: '+998 90 123 45 67',
      message: 'Message',
      messagePlaceholder: 'Tell me briefly about your project...',
      submit: 'Send message',
      sending: 'Sending...',
      success: 'Thank you! Your message has been received.',
      error: 'Something went wrong. Please try again.',
      directTelegram: 'Write on Telegram',
      directPhone: 'Call directly',
      directEmail: 'Send an email',
    },
    projectDetail: {
      backToProjects: 'Back to projects',
      visitLive: 'Visit Live Site',
      viewGithub: 'View on GitHub',
      gallery: 'Project gallery',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      notFound: 'Project not found',
    },
  },
};
