export type Language = 'RU' | 'KY' | 'EN';

export interface Translation {
  nav: {
    home: string;
    about: string;
    tours: string;
    gallery: string;
    reviews: string;
    booking: string;
    contacts: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta_book: string;
    cta_tours: string;
  };
  about: {
    title: string;
    description: string;
    features: string[];
  };
  tours: {
    title: string;
    items: {
      id: string;
      name: string;
      description: string;
      duration: string;
    }[];
  };
  booking: {
    title: string;
    name: string;
    phone: string;
    whatsapp: string;
    date: string;
    people: string;
    route: string;
    submit: string;
    success: string;
  };
  contacts: {
    title: string;
    address: string;
    email: string;
    instagram: string;
    location: string;
  };
}

export const translations: Record<Language, Translation> = {
  RU: {
    nav: {
      home: 'Главная',
      about: 'О нас',
      tours: 'Туры',
      gallery: 'Галерея',
      reviews: 'Отзывы',
      booking: 'Бронирование',
      contacts: 'Контакты',
    },
    hero: {
      title: 'Премиальные конные туры в сердце Кыргызстана',
      subtitle: 'Откройте красоту Иссык-Куля верхом на лошади',
      cta_book: 'Забронировать тур',
      cta_tours: 'Посмотреть маршруты',
    },
    about: {
      title: 'О нашем клубе',
      description: 'Мы предлагаем эксклюзивный опыт погружения в природу Кыргызстана. Наши маршруты пролегают через нетронутые джайлоо, величественные ущелья и берега лазурного Иссык-Куля.',
      features: [
        'Опытные гиды-инструкторы',
        'Ухоженные породистые лошади',
        'VIP-обслуживание и комфорт',
        'Индивидуальный подход к каждому клиенту',
        'Безопасность на высшем уровне',
      ],
    },
    tours: {
      title: 'Наши маршруты',
      items: [
        { id: '1', name: 'Тур на Джайлоо', description: 'Погружение в жизнь высокогорных пастбищ.', duration: '5-6 часов' },
        { id: '2', name: 'Прогулка по берегу озера', description: 'Романтическая поездка вдоль берега Иссык-Куля.', duration: '2-3 часа' },
        { id: '3', name: 'Горное ущелье', description: 'Сложный, но вознаграждающий маршрут в горы.', duration: 'Полный день' },
        { id: '4', name: 'Закат в седле', description: 'Встречайте самые красивые закаты на лошадях.', duration: '2 часа' },
      ],
    },
    booking: {
      title: 'Онлайн-бронирование',
      name: 'Ваше имя',
      phone: 'Номер телефона',
      whatsapp: 'WhatsApp (необязательно)',
      date: 'Дата тура',
      people: 'Количество человек',
      route: 'Выберите маршрут',
      submit: 'Отправить заявку',
      success: 'Спасибо! Мы свяжемся с вами в ближайшее время.',
    },
    contacts: {
      title: 'Свяжитесь с нами',
      address: 'Иссык-Кульская обл., село Тамга',
      email: 'info@kungeyheritage.kg',
      instagram: '@kungey_heritage',
      location: 'Местоположение на карте',
    },
  },
  KY: {
    nav: {
      home: 'Башкы бет',
      about: 'Биз жөнүндө',
      tours: 'Турлар',
      gallery: 'Галерея',
      reviews: 'Пикирлер',
      booking: 'Брондоо',
      contacts: 'Байланыш',
    },
    hero: {
      title: 'Кыргызстандын жүрөгүндөгү премиум ат турлары',
      subtitle: 'Ысык-Көлдүн сулуулугун ат үстүндө ачыңыз',
      cta_book: 'Турду брондоо',
      cta_tours: 'Маршруттарды көрүү',
    },
    about: {
      title: 'Биздин клуб жөнүндө',
      description: 'Биз Кыргызстандын табиятына чөмүлүү боюнча эксклюзивдүү тажрыйба сунуштайбыз. Биздин маршруттар тийилбеген жайлоолор, заңгыраган капчыгайлар жана көгүлтүр Ысык-Көлдүн жээктери аркылуу өтөт.',
      features: [
        'Тажрыйбалуу гид-инструкторлор',
        'Кам көрүлгөн асыл тукум аттар',
        'VIP-тейлөө жана комфорт',
        'Ар бир кардарга жеке мамиле',
        'Жогорку деңгээлдеги коопсуздук',
      ],
    },
    tours: {
      title: 'Биздин маршруттар',
      items: [
        { id: '1', name: 'Жайлоо туру', description: 'Бийик тоолуу жайлоолордун жашоосуна чөмүлүү.', duration: '5-6 саат' },
        { id: '2', name: 'Көл жээгинде сейилдөө', description: 'Ысык-Көлдүн жээгиндеги романтикалык сапар.', duration: '2-3 саат' },
        { id: '3', name: 'Тоо капчыгайы', description: 'Тоолорго татаал, бирок кызыктуу маршрут.', duration: 'Толук күн' },
        { id: '4', name: 'Ат үстүндөгү күн батыш', description: 'Эң кооз күн батыштарды ат үстүндө тосуңуз.', duration: '2 саат' },
      ],
    },
    booking: {
      title: 'Онлайн брондоо',
      name: 'Атыңыз',
      phone: 'Телефон номери',
      whatsapp: 'WhatsApp (милдеттүү эмес)',
      date: 'Турдун күнү',
      people: 'Адамдардын саны',
      route: 'Маршрутту тандаңыз',
      submit: 'Билдирме жөнөтүү',
      success: 'Рахмат! Биз сиз менен тез арада байланышабыз.',
    },
    contacts: {
      title: 'Биз менен байланышыңыз',
      address: 'Ысык-Көл обл., Тамга айылы',
      email: 'info@kungeyheritage.kg',
      instagram: '@kungey_heritage',
      location: 'Картадагы орду',
    },
  },
  EN: {
    nav: {
      home: 'Home',
      about: 'About',
      tours: 'Tours',
      gallery: 'Gallery',
      reviews: 'Reviews',
      booking: 'Booking',
      contacts: 'Contacts',
    },
    hero: {
      title: 'Premium Horse Riding Tours in the Heart of Kyrgyzstan',
      subtitle: 'Discover the beauty of Issyk-Kul on horseback',
      cta_book: 'Book a Tour',
      cta_tours: 'View Routes',
    },
    about: {
      title: 'Our Club',
      description: 'We offer an exclusive experience of immersion in the nature of Kyrgyzstan. Our routes pass through untouched jailoos, majestic canyons, and the shores of the azure Issyk-Kul.',
      features: [
        'Experienced guide instructors',
        'Well-groomed thoroughbred horses',
        'VIP service and comfort',
        'Individual approach to each client',
        'Top-level safety',
      ],
    },
    tours: {
      title: 'Our Routes',
      items: [
        { id: '1', name: 'Jailoo Tour', description: 'Immersion in the life of high mountain pastures.', duration: '5-6 hours' },
        { id: '2', name: 'Lake Shore Ride', description: 'A romantic trip along the shore of Issyk-Kul.', duration: '2-3 hours' },
        { id: '3', name: 'Mountain Canyon', description: 'A challenging but rewarding mountain route.', duration: 'Full Day' },
        { id: '4', name: 'Sunset in the Saddle', description: 'Catch the most beautiful sunsets on horseback.', duration: '2 hours' },
      ],
    },
    booking: {
      title: 'Online Booking',
      name: 'Your Name',
      phone: 'Phone Number',
      whatsapp: 'WhatsApp (optional)',
      date: 'Tour Date',
      people: 'Number of People',
      route: 'Select Route',
      submit: 'Send Request',
      success: 'Thank you! We will contact you shortly.',
    },
    contacts: {
      title: 'Contact Us',
      address: 'Tamga Village, Issyk-Kul Region',
      email: 'info@kungeyheritage.kg',
      instagram: '@kungey_heritage',
      location: 'Location on Map',
    },
  },
};
