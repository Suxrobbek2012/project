// ============================================================
//  South Hotel Tashkent — Translations
//  Supported: uz | ru | en
// ============================================================

export const translations = {

  // ── Navigation ──────────────────────────────────────────
  nav: {
    home:    { uz: 'Bosh sahifa',   ru: 'Главная',   en: 'Home'    },
    rooms:   { uz: 'Xonalar',       ru: 'Номера',    en: 'Rooms'   },
    gallery: { uz: 'Galereya',      ru: 'Галерея',   en: 'Gallery' },
    about:   { uz: 'Biz haqimizda', ru: 'О нас',     en: 'About'   },
    contact: { uz: 'Aloqa',         ru: 'Контакты',  en: 'Contact' },
    bookNow: { uz: 'Bron qilish',   ru: 'Забронировать', en: 'Book Now' },
    login:   { uz: 'Kirish',        ru: 'Войти',     en: 'Login'   },
    logout:  { uz: 'Chiqish',       ru: 'Выход',     en: 'Logout'  },
    profile: { uz: 'Profil',        ru: 'Профиль',   en: 'Profile' },
    register:{ uz: "Ro'yxatdan o'tish", ru: 'Регистрация', en: 'Register' },
    closeMenu: { uz: 'Menyuni yopish', ru: 'Закрыть меню', en: 'Close menu' },
    openMenu:  { uz: 'Menyu ochish',   ru: 'Открыть меню', en: 'Open menu' },
  },

  // ── Languages ────────────────────────────────────────────
  lang: {
    uz: { uz: "O'zbekcha", ru: 'Узбекский', en: 'Uzbek'   },
    ru: { uz: 'Ruscha',    ru: 'Русский',   en: 'Russian' },
    en: { uz: 'Inglizcha', ru: 'Английский',en: 'English' },
    select: { uz: 'Til',   ru: 'Язык',      en: 'Language'},
  },

  // ── Hero ─────────────────────────────────────────────────
  hero: {
    location:  { uz: "Toshkent, O'zbekiston", ru: 'Ташкент, Узбекистан', en: 'Tashkent, Uzbekistan' },
    badge:     { uz: 'Premium 5 yulduzli mehmonxona', ru: '5-звёздочный отель премиум-класса', en: 'Premium 5-Star Hotel' },
    title1:    { uz: 'South Hotel',   ru: 'South Hotel',   en: 'South Hotel'   },
    title2:    { uz: 'Tashkent',      ru: 'Tashkent',      en: 'Tashkent'      },
    subtitle:  { uz: "Sizning qulayligingiz uchun yaratilgan. Eng yuqori darajadagi xizmat va unutilmas tajriba.", ru: "Создан для вашего комфорта. Высочайший уровень сервиса и незабываемые впечатления.", en: "Created for your comfort. The highest level of service and unforgettable experiences." },
    seeRooms:  { uz: "Xonalarni ko'rish", ru: 'Смотреть номера', en: 'See Rooms' },
    learnMore: { uz: "Batafsil ma'lumot", ru: 'Подробнее',        en: 'Learn More' },
    rating:    { uz: 'Reyting',      ru: 'Рейтинг',    en: 'Rating'     },
    experience:{ uz: 'Yillik tajriba', ru: 'Лет опыта', en: 'Years of Experience' },
    rooms:     { uz: 'Premium xonalar', ru: 'Премиум номера', en: 'Premium Rooms' },
  },

  // ── Booking Search ───────────────────────────────────────
  search: {
    checkIn:   { uz: 'Kirish sanasi',  ru: 'Дата заезда',     en: 'Check-in'    },
    checkOut:  { uz: 'Chiqish sanasi', ru: 'Дата выезда',     en: 'Check-out'   },
    guests:    { uz: 'Mehmonlar',      ru: 'Гости',           en: 'Guests'      },
    rooms:     { uz: 'Xonalar',        ru: 'Номера',          en: 'Rooms'       },
    search:    { uz: 'Qidirish',       ru: 'Поиск',           en: 'Search'      },
    guestN:    { uz: (n) => `${n} mehmon`,  ru: (n) => `${n} гостей`, en: (n) => `${n} guest${n>1?'s':''}` },
    roomN:     { uz: (n) => `${n} xona`,    ru: (n) => `${n} номера`, en: (n) => `${n} room${n>1?'s':''}` },
  },

  // ── Featured Rooms ───────────────────────────────────────
  featured: {
    tag:       { uz: 'Tanlangan xonalar', ru: 'Избранные номера', en: 'Featured Rooms' },
    title1:    { uz: 'Eng',     ru: 'Лучшие',  en: 'Best'   },
    title2:    { uz: 'Yaxshi',  ru: '',         en: ''       },
    title3:    { uz: 'Xonalar', ru: 'Номера',   en: 'Rooms'  },
    subtitle:  { uz: 'Eng mashhur va yuqori baholangan xonalarimiz bilan tanishing', ru: 'Познакомьтесь с нашими самыми популярными номерами', en: 'Discover our most popular and highly-rated rooms' },
    allRooms:  { uz: 'Barcha xonalar', ru: 'Все номера', en: 'All Rooms' },
    perNight:  { uz: '/ kecha',        ru: '/ ночь',     en: '/ night'   },
    details:   { uz: 'Batafsil',       ru: 'Подробнее',  en: 'Details'   },
    guests:    { uz: 'kishi',          ru: 'гостей',     en: 'guests'    },
    discount:  { uz: 'Tavsiya',        ru: 'Рекомендуем',en: 'Featured'  },
  },

  // ── Services ─────────────────────────────────────────────
  services: {
    tag:      { uz: 'Bizning xizmatlar', ru: 'Наши услуги',    en: 'Our Services'   },
    title1:   { uz: 'Premium',           ru: 'Премиум',         en: 'Premium'        },
    title2:   { uz: 'Xizmatlar',         ru: 'Услуги',          en: 'Services'       },
    subtitle: { uz: "Mehmonlarimizga eng yuqori darajadagi xizmatlarni taqdim etamiz", ru: "Предоставляем услуги высшего класса для наших гостей", en: "We provide the highest class services for our guests" },
  },

  // ── About Hotel (homepage section) ───────────────────────
  aboutSection: {
    tag:     { uz: 'Biz haqimizda',            ru: 'О нас',                    en: 'About Us'             },
    title1:  { uz: 'Hashamatli',               ru: 'Роскошный',                en: 'Luxurious'            },
    title2:  { uz: 'Mehmonxona',               ru: 'Отель',                    en: 'Hotel'                },
    title3:  { uz: 'Tajribasi',                ru: 'Опыт',                     en: 'Experience'           },
    p1:      { uz: "South Hotel Tashkent 2009 yildan buyon mehmonlariga eng yuqori darajadagi xizmat ko'rsatib kelmoqda. Bizning maqsadimiz — har bir mehmon o'zini uyidek his qilishi va unutilmas dam olish tajribasiga ega bo'lishi.", ru: "South Hotel Tashkent с 2009 года предоставляет гостям услуги высочайшего уровня. Наша цель — чтобы каждый гость чувствовал себя как дома и получил незабываемые впечатления.", en: "South Hotel Tashkent has been serving guests with the highest quality service since 2009. Our goal is for every guest to feel at home and have an unforgettable experience." },
    p2:      { uz: "Zamonaviy dizayn, an'anaviy mehmondo'stlik va professional xizmat — bularning barchasi South Hotel Tashkent'da uyg'unlashgan.", ru: "Современный дизайн, традиционное гостеприимство и профессиональный сервис — всё это объединено в South Hotel Tashkent.", en: "Modern design, traditional hospitality and professional service — all united in South Hotel Tashkent." },
    h: [
      { uz: "15 yillik tajriba va an'analar",       ru: "15 лет опыта и традиций",           en: "15 years of experience"         },
      { uz: "200+ hashamatli va zamonaviy xonalar", ru: "200+ роскошных современных номеров", en: "200+ luxurious modern rooms"     },
      { uz: "Dunyoga mashhur oshpazlar va restoran",ru: "Всемирно известные шеф-повара",      en: "World-renowned chefs & restaurant"},
      { uz: "24/7 professional xizmat ko'rsatish",  ru: "Профессиональный сервис 24/7",       en: "Professional 24/7 service"       },
      { uz: "Markaziy joylashuv — shaharga yaqin",  ru: "Центральное расположение",           en: "Central location — near the city"},
      { uz: "Milliy va xalqaro standartlar",        ru: "Национальные и международные стандарты", en: "National & international standards"},
    ],
    learnMore: { uz: "Batafsil ma'lumot", ru: 'Подробнее', en: 'Learn More' },
    years:     { uz: 'Yillik',            ru: 'Лет',       en: 'Years'      },
    experience:{ uz: 'Tajriba',           ru: 'Опыта',     en: 'Experience' },
  },

  // ── Gallery Preview ──────────────────────────────────────
  gallerySection: {
    tag:      { uz: 'Galereya',         ru: 'Галерея',      en: 'Gallery'      },
    title1:   { uz: 'Bizning',          ru: 'Наши',         en: 'Our'          },
    title2:   { uz: 'Manzaralar',       ru: 'Виды',         en: 'Views'        },
    subtitle: { uz: "Mehmonxonamizning go'zal ko'rinishlari bilan tanishing", ru: "Познакомьтесь с красивыми видами нашего отеля", en: "Discover the beautiful views of our hotel" },
    allPhotos:{ uz: 'Barcha rasmlar',   ru: 'Все фото',     en: 'All Photos'   },
  },

  // ── Testimonials ─────────────────────────────────────────
  testimonials: {
    tag:    { uz: 'Sharhlar',        ru: 'Отзывы',    en: 'Reviews'    },
    title1: { uz: 'Mehmonlar',       ru: 'Мнения',    en: 'Guest'      },
    title2: { uz: 'Fikrlari',        ru: 'Гостей',    en: 'Reviews'    },
  },

  // ── Rooms Page ───────────────────────────────────────────
  roomsPage: {
    tag:      { uz: 'South Hotel Tashkent', ru: 'South Hotel Tashkent', en: 'South Hotel Tashkent' },
    title1:   { uz: 'Bizning',              ru: 'Наши',                 en: 'Our'                  },
    title2:   { uz: 'Xonalar',              ru: 'Номера',               en: 'Rooms'                },
    subtitle: { uz: "Har bir did va byudjetga mos hashamatli xonalar. O'zingizga eng mos xonani tanlang.", ru: "Роскошные номера для любого вкуса и бюджета. Выберите самый подходящий для вас.", en: "Luxurious rooms for every taste and budget. Choose the most suitable one for you." },
    found:    { uz: (n) => `${n} ta xona topildi`, ru: (n) => `Найдено ${n} номеров`, en: (n) => `${n} room${n!==1?'s':''} found` },
    notFound: { uz: 'Xona topilmadi',   ru: 'Номера не найдены',    en: 'No rooms found'    },
    notFoundDesc: { uz: "Tanlangan filtrlarga mos xona yo'q. Iltimos, filtrlarni o'zgartiring.", ru: "Нет номеров, соответствующих выбранным фильтрам. Пожалуйста, измените фильтры.", en: "No rooms match the selected filters. Please change the filters." },
    clearFilters: { uz: "Filtrlarni tozalash", ru: "Сбросить фильтры", en: "Clear Filters" },
  },

  // ── Room Filters ─────────────────────────────────────────
  filters: {
    label:    { uz: 'Filterlar:',     ru: 'Фильтры:',   en: 'Filters:'   },
    allRooms: { uz: 'Barcha xonalar', ru: 'Все номера',  en: 'All Rooms'  },
    allPrices:{ uz: 'Barcha narxlar', ru: 'Все цены',    en: 'All Prices' },
    allCap:   { uz: 'Barcha sig\'im', ru: 'Вместимость', en: 'All Capacity'},
    cap2:     { uz: '2 kishigacha',   ru: 'До 2 гостей', en: 'Up to 2'    },
    cap4:     { uz: '4 kishigacha',   ru: 'До 4 гостей', en: 'Up to 4'    },
    cap6:     { uz: '6 kishigacha',   ru: 'До 6 гостей', en: 'Up to 6'    },
    sort:     { uz: 'Saralash:',      ru: 'Сортировка:', en: 'Sort:'      },
    recommended:{ uz: 'Tavsiya etilgan',       ru: 'Рекомендуемые',       en: 'Recommended'     },
    priceLow: { uz: 'Narx: past → yuqori',    ru: 'Цена: по возрастанию',en: 'Price: Low → High'},
    priceHigh:{ uz: 'Narx: yuqori → past',    ru: 'Цена: по убыванию',   en: 'Price: High → Low'},
    rating:   { uz: 'Reyting bo\'yicha',       ru: 'По рейтингу',         en: 'By Rating'       },
    size:     { uz: 'Hajm bo\'yicha',           ru: 'По площади',          en: 'By Size'         },
    up150:    { uz: '$150 gacha',   ru: 'До $150',     en: 'Up to $150'   },
    r150_300: { uz: '$150 — $300', ru: '$150 — $300', en: '$150 — $300'  },
    r300_500: { uz: '$300 — $500', ru: '$300 — $500', en: '$300 — $500'  },
    over500:  { uz: '$500 dan yuqori', ru: 'От $500',  en: 'Over $500'   },
  },

  // ── Room Card ────────────────────────────────────────────
  roomCard: {
    perNight: { uz: '/ kecha',   ru: '/ ночь',    en: '/ night'  },
    details:  { uz: 'Batafsil',  ru: 'Подробнее', en: 'Details'  },
    guests:   { uz: 'kishi',     ru: 'гостей',    en: 'guests'   },
    featured: { uz: 'Tavsiya',   ru: 'Топ',       en: 'Featured' },
  },

  // ── Room Details ─────────────────────────────────────────
  roomDetails: {
    capacity:   { uz: "Sig'im",      ru: 'Вместимость', en: 'Capacity'   },
    size:       { uz: 'Maydon',      ru: 'Площадь',     en: 'Area'       },
    bed:        { uz: 'Karavot',     ru: 'Кровать',     en: 'Bed'        },
    floor:      { uz: 'Qavat',       ru: 'Этаж',        en: 'Floor'      },
    description:{ uz: 'Tavsif',      ru: 'Описание',    en: 'Description'},
    amenities:  { uz: 'Qulayliklar', ru: 'Удобства',    en: 'Amenities'  },
    reviews:    { uz: (n) => `${n} sharh`,  ru: (n) => `${n} отзывов`, en: (n) => `${n} review${n!==1?'s':''}` },
    bookNow:    { uz: 'Bron qilish', ru: 'Забронировать',en: 'Book Now'  },
    perNight:   { uz: '/ kecha',     ru: '/ ночь',       en: '/ night'   },
    freeCancel: { uz: "Bepul bekor qilish • Darhol tasdiqlash", ru: "Бесплатная отмена • Мгновенное подтверждение", en: "Free cancellation • Instant confirmation" },
    relatedTag: { uz: 'Boshqa xonalar', ru: 'Другие номера', en: 'Other Rooms' },
    relatedTitle1:{ uz: "O'xshash",   ru: 'Похожие',    en: 'Similar'   },
    relatedTitle2:{ uz: 'Xonalar',    ru: 'Номера',     en: 'Rooms'     },
    breadHome:  { uz: 'Bosh sahifa',  ru: 'Главная',    en: 'Home'      },
    breadRooms: { uz: 'Xonalar',      ru: 'Номера',     en: 'Rooms'     },
    guests:     { uz: 'kishi',        ru: 'гостей',     en: 'guests'    },
  },

  // ── Gallery Page ─────────────────────────────────────────
  galleryPage: {
    tag:     { uz: 'Fotogalereya',   ru: 'Фотогалерея', en: 'Photo Gallery' },
    title1:  { uz: 'Bizning',        ru: 'Наша',        en: 'Our'           },
    title2:  { uz: 'Galereya',       ru: 'Галерея',     en: 'Gallery'       },
    subtitle:{ uz: "Mehmonxonamizning eng go'zal ko'rinishlarini kashf eting", ru: "Откройте для себя самые красивые виды нашего отеля", en: "Discover the most beautiful views of our hotel" },
    zoom:    { uz: 'Kattalashtirish',ru: 'Увеличить',   en: 'Zoom'          },
    all:     { uz: 'Barchasi',       ru: 'Все',         en: 'All'           },
  },

  // ── About Page ───────────────────────────────────────────
  aboutPage: {
    tag:        { uz: 'Biz haqimizda', ru: 'О нас',     en: 'About Us'     },
    title1:     { uz: 'South Hotel',   ru: 'South Hotel',en: 'South Hotel'  },
    title2:     { uz: 'Tashkent',      ru: 'Tashkent',   en: 'Tashkent'    },
    subtitle:   { uz: "2009 yildan buyon hashamatli mehmondo'stlik an'analari", ru: "Традиции роскошного гостеприимства с 2009 года", en: "Traditions of luxurious hospitality since 2009" },
    ourStoryTag:{ uz: 'Bizning tariximiz', ru: 'Наша история', en: 'Our Story'    },
    storyTitle1:{ uz: 'Hashamat va',   ru: 'Роскошь и', en: 'Luxury &'     },
    storyTitle2:{ uz: "An'analar",     ru: 'Традиции',  en: 'Tradition'    },
    storyP1:    { uz: "South Hotel Tashkent 2009 yilda Toshkent shahrining markazida tashkil etilgan. O'z faoliyati davomida mehmonxona minglab mehmonlarga xizmat ko'rsatib, O'zbekiston mehmonxonachilik sohasida eng yaxshi standartlarni belgilab kelmoqda.", ru: "South Hotel Tashkent был основан в 2009 году в центре Ташкента. За время своей деятельности отель обслужил тысячи гостей и устанавливает лучшие стандарты в сфере гостиничного бизнеса Узбекистана.", en: "South Hotel Tashkent was founded in 2009 in the center of Tashkent. During its operation, the hotel has served thousands of guests and set the best standards in Uzbekistan's hospitality industry." },
    storyP2:    { uz: "Bizning maqsadimiz — har bir mehmonga unutilmas tajriba yaratish. An'anaviy mehmondo'stlik va zamonaviy qulayliklarni uyg'unlashtirgan holda, biz doimo mukammallikka intilamiz.", ru: "Наша цель — создать незабываемые впечатления для каждого гостя. Сочетая традиционное гостеприимство с современными удобствами, мы всегда стремимся к совершенству.", en: "Our goal is to create an unforgettable experience for every guest. Combining traditional hospitality with modern amenities, we always strive for excellence." },
    highlights: [
      { uz: "15 yillik tajriba va an'analar",   ru: "15 лет опыта и традиций",       en: "15 years of experience"          },
      { uz: "200+ hashamatli xonalar",           ru: "200+ роскошных номеров",         en: "200+ luxurious rooms"            },
      { uz: "Xalqaro standartlar",               ru: "Международные стандарты",        en: "International standards"         },
      { uz: "24/7 professional xizmat",          ru: "Профессиональный сервис 24/7",   en: "Professional 24/7 service"       },
      { uz: "Markaziy joylashuv",                ru: "Центральное расположение",       en: "Central location"                },
      { uz: "Milliy va xalqaro oshxona",         ru: "Национальная и международная кухня", en: "National & international cuisine"},
    ],
    valuesTag:  { uz: 'Bizning qadriyatlar', ru: 'Наши ценности',   en: 'Our Values'     },
    valuesTitle1:{ uz: 'Nima uchun',         ru: 'Почему',           en: 'Why Choose'    },
    valuesTitle2:{ uz: "Biz",               ru: 'нас',              en: 'Us'            },
    valuesTitle3:{ uz: "ni tanlashadi",     ru: 'выбирают',         en: ''              },
    values: [
      { title: { uz: 'Hashamat va qulaylik', ru: 'Роскошь и комфорт', en: 'Luxury & Comfort' },
        desc:  { uz: "Har bir xonamiz mehmonlar uchun eng yuqori darajadagi qulaylik va hashamatni taqdim etadi.", ru: "Каждый наш номер предоставляет максимальный комфорт и роскошь для гостей.", en: "Each of our rooms provides the highest level of comfort and luxury for guests." }},
      { title: { uz: 'Professional xizmat',  ru: 'Профессиональный сервис', en: 'Professional Service' },
        desc:  { uz: "Bizning tajribali jamoamiz har bir mehmonga individual yondashadi.", ru: "Наша опытная команда подходит к каждому гостю индивидуально.", en: "Our experienced team takes an individual approach to each guest." }},
      { title: { uz: 'Zamonaviy texnologiyalar', ru: 'Современные технологии', en: 'Modern Technology' },
        desc:  { uz: "Smart xonalar, tezkor Wi-Fi va zamonaviy jihozlar bilan jihozlangan.", ru: "Оснащены умными номерами, быстрым Wi-Fi и современным оборудованием.", en: "Equipped with smart rooms, fast Wi-Fi and modern equipment." }},
      { title: { uz: 'Ekologik yondashuv',    ru: 'Экологичный подход',       en: 'Eco-Friendly Approach' },
        desc:  { uz: "Barqaror rivojlanish va atrof-muhitni muhofaza qilishga alohida e'tibor beramiz.", ru: "Уделяем особое внимание устойчивому развитию и охране окружающей среды.", en: "We pay special attention to sustainable development and environmental protection." }},
    ],
    teamTag:    { uz: 'Bizning jamoa',   ru: 'Наша команда',  en: 'Our Team'     },
    teamTitle1: { uz: 'Professional',    ru: 'Профессиональная', en: 'Professional' },
    teamTitle2: { uz: 'Jamoa',           ru: 'Команда',       en: 'Team'         },
    teamSubtitle:{ uz: "Tajribali va mehribon jamoamiz sizga eng yuqori darajadagi xizmat ko'rsatadi", ru: "Наша опытная и дружелюбная команда предоставит вам сервис высочайшего уровня", en: "Our experienced and friendly team will provide you with the highest level of service" },
    team: [
      { name: 'Abdulloh Karimov', role: { uz: 'Bosh direktor',          ru: 'Генеральный директор', en: 'General Manager'   }},
      { name: 'Sevara Rahimova',  role: { uz: 'Mehmonxona menejeri',    ru: 'Менеджер отеля',       en: 'Hotel Manager'     }},
      { name: 'Rustam Azimov',    role: { uz: 'Bosh oshpaz',            ru: 'Шеф-повар',            en: 'Head Chef'         }},
    ],
    statsRating:    { uz: 'Reyting',           ru: 'Рейтинг',       en: 'Rating'           },
    statsExp:       { uz: 'Yillik tajriba',     ru: 'Лет опыта',     en: 'Years Experience' },
    statsRooms:     { uz: 'Hashamatli xonalar', ru: 'Номеров люкс',  en: 'Luxury Rooms'     },
    statsGuests:    { uz: 'Mamnun mehmonlar',   ru: 'Довольных гостей', en: 'Happy Guests'  },
    ctaTitle1:      { uz: "Hayotingizning eng yaxshi", ru: "Запланируйте лучший", en: "Plan the best"             },
    ctaTitle2:      { uz: "dam olishini",              ru: "отдых в вашей жизни", en: "vacation of your life"    },
    ctaTitle3:      { uz: "rejalashtiring",            ru: "",                    en: ""                         },
    ctaSubtitle:    { uz: "South Hotel Tashkent'da hashamatli dam olish tajribasini bugundan boshlang", ru: "Начните роскошный отдых в South Hotel Tashkent уже сегодня", en: "Start your luxury vacation experience at South Hotel Tashkent today" },
    ctaBtn1:        { uz: "Xonalarni ko'rish",  ru: "Смотреть номера",    en: "See Rooms"   },
    ctaBtn2:        { uz: "Bog'lanish",          ru: "Связаться с нами",   en: "Contact Us"  },
  },

  // ── Contact Page ─────────────────────────────────────────
  contactPage: {
    tag:        { uz: 'Aloqa',               ru: 'Контакты',             en: 'Contact'                },
    title1:     { uz: 'Biz bilan',           ru: 'Свяжитесь',            en: 'Get in'                 },
    title2:     { uz: "Bog'laning",          ru: 'с нами',               en: 'Touch'                  },
    subtitle:   { uz: "Savollaringiz bormi? Biz sizga yordam berishdan mamnunmiz", ru: "Есть вопросы? Мы рады помочь вам", en: "Have questions? We're happy to help" },
    infoTag:    { uz: "Aloqa ma'lumotlari",  ru: 'Контактная информация', en: 'Contact Information'    },
    infoTitle1: { uz: "Bog'lanish",          ru: 'Способы',              en: 'Contact'                },
    infoTitle2: { uz: "Yo'llari",            ru: "связи",                en: 'Ways'                   },
    infoDesc:   { uz: "Biz bilan istalgan vaqtda bog'lanishingiz mumkin. Jamoamiz sizning barcha savollaringizga javob berishga tayyor.", ru: "Вы можете связаться с нами в любое время. Наша команда готова ответить на все ваши вопросы.", en: "You can contact us at any time. Our team is ready to answer all your questions." },
    address:    { uz: 'Manzil',              ru: 'Адрес',                en: 'Address'                },
    addressVal: { uz: "Toshkent sh., Sergeli tumani, Saadi ko'chasi 87", ru: "г. Ташкент, Сергелийский р-н, ул. Саади 87", en: "87 Saadi St., Sergeli district, Tashkent, Uzbekistan" },
    phone:      { uz: 'Telefon',             ru: 'Телефон',              en: 'Phone'                  },
    email:      { uz: 'Email',               ru: 'Email',                en: 'Email'                  },
    workHours:  { uz: 'Ish vaqti',           ru: 'Часы работы',          en: 'Working Hours'          },
    workHoursVal:{ uz: '24/7 — Doimo ochiq',ru: '24/7 — Всегда открыто',en: '24/7 — Always Open'     },
    formTitle:  { uz: 'Xabar yuborish',      ru: 'Отправить сообщение',  en: 'Send Message'           },
    name:       { uz: 'Ism',                 ru: 'Имя',                  en: 'Name'                   },
    namePH:     { uz: 'Ismingizni kiriting', ru: 'Введите ваше имя',     en: 'Enter your name'        },
    emailPH:    { uz: 'email@example.com',   ru: 'email@example.com',    en: 'email@example.com'      },
    phonePH:    { uz: '+998 90 123 45 67',   ru: '+998 90 123 45 67',    en: '+998 90 123 45 67'      },
    subject:    { uz: 'Mavzu',               ru: 'Тема',                 en: 'Subject'                },
    subjectPH:  { uz: 'Xabar mavzusi',       ru: 'Тема сообщения',       en: 'Message subject'        },
    message:    { uz: 'Xabar',              ru: 'Сообщение',            en: 'Message'                },
    messagePH:  { uz: 'Xabaringizni yozing...', ru: 'Напишите ваше сообщение...', en: 'Write your message...' },
    send:       { uz: 'Xabar yuborish',      ru: 'Отправить',            en: 'Send Message'           },
    successTitle:{ uz: 'Xabar yuborildi!',  ru: 'Сообщение отправлено!',en: 'Message Sent!'          },
    successMsg: { uz: "Rahmat! Sizning xabaringiz muvaffaqiyatli yuborildi. Biz tez orada siz bilan bog'lanamiz.", ru: "Спасибо! Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.", en: "Thank you! Your message was sent successfully. We'll contact you soon." },
    newMessage: { uz: 'Yangi xabar yuborish',ru: 'Новое сообщение',     en: 'Send New Message'       },
    mapTitle:   { uz: 'South Hotel Tashkent joylashuvi', ru: 'Расположение South Hotel Tashkent', en: 'South Hotel Tashkent Location' },
    required:   { uz: '*',                   ru: '*',                    en: '*'                      },
  },

  // ── Auth pages ───────────────────────────────────────────
  auth: {
    loginTitle:   { uz: 'Kirish',                        ru: 'Вход',                    en: 'Login'               },
    loginSubtitle:{ uz: "Hisobingizga kirish uchun ma'lumotlaringizni kiriting", ru: "Введите данные для входа в аккаунт", en: "Enter your credentials to sign in" },
    regTitle:     { uz: "Ro'yxatdan o'tish",             ru: 'Регистрация',             en: 'Register'            },
    regSubtitle:  { uz: 'Yangi hisob yarating',          ru: 'Создайте новый аккаунт',  en: 'Create a new account'},
    email:        { uz: 'Email',                         ru: 'Email',                   en: 'Email'               },
    password:     { uz: 'Parol',                         ru: 'Пароль',                  en: 'Password'            },
    confirmPwd:   { uz: 'Parolni tasdiqlang',            ru: 'Подтвердите пароль',      en: 'Confirm Password'    },
    name:         { uz: 'Ism',                           ru: 'Имя',                     en: 'Full Name'           },
    phone:        { uz: 'Telefon',                       ru: 'Телефон',                 en: 'Phone'               },
    passwordPH:   { uz: 'Kamida 6 ta belgi',             ru: 'Минимум 6 символов',      en: 'At least 6 chars'    },
    confirmPH:    { uz: 'Parolni qayta kiriting',        ru: 'Повторите пароль',        en: 'Repeat password'     },
    namePH:       { uz: 'Aziz Karimov',                  ru: 'Иван Иванов',             en: 'John Smith'          },
    phonePH:      { uz: '+998 90 123 45 67',             ru: '+998 90 123 45 67',       en: '+998 90 123 45 67'   },
    loginBtn:     { uz: 'Kirish',                        ru: 'Войти',                   en: 'Sign In'             },
    registerBtn:  { uz: "Ro'yxatdan o'tish",             ru: 'Зарегистрироваться',      en: 'Register'            },
    noAccount:    { uz: "Hisob yo'qmi?",                 ru: 'Нет аккаунта?',           en: "Don't have an account?" },
    hasAccount:   { uz: 'Hisob bormi?',                  ru: 'Уже есть аккаунт?',       en: 'Already have an account?' },
    showPwd:      { uz: "Parolni ko'rsatish",            ru: 'Показать пароль',         en: 'Show password'       },
    hidePwd:      { uz: 'Parolni yashirish',             ru: 'Скрыть пароль',           en: 'Hide password'       },
  },

  // ── Booking ──────────────────────────────────────────────
  booking: {
    title:       { uz: 'Xona Bronlash',           ru: 'Бронирование',              en: 'Room Booking'         },
    back:        { uz: 'Orqaga',                  ru: 'Назад',                     en: 'Back'                 },
    roomPreview: { uz: 'Bron',                    ru: 'Бронирование',              en: 'Booking'              },
    perNight:    { uz: '/ kecha',                 ru: '/ ночь',                    en: '/ night'              },
    requireLogin:{ uz: 'Kirish talab etiladi',    ru: 'Требуется авторизация',     en: 'Login Required'       },
    requireMsg:  { uz: 'Bron qilish uchun avval hisobingizga kiring.', ru: 'Войдите в аккаунт для бронирования.', en: 'Please sign in to book a room.' },
    noRoom:      { uz: 'Xona tanlanmagan',        ru: 'Номер не выбран',           en: 'No Room Selected'     },
    noRoomMsg:   { uz: 'Bron qilish uchun avval xona tanlang.', ru: 'Выберите номер для бронирования.', en: 'Please select a room first.' },
    seeRooms:    { uz: "Xonalarni ko'rish",       ru: 'Смотреть номера',           en: 'See Rooms'            },
    step1:       { uz: 'Sanalar',                 ru: 'Даты',                      en: 'Dates'                },
    step2:       { uz: 'Mehmonlar',               ru: 'Гости',                     en: 'Guests'               },
    step3:       { uz: 'Xulosa',                  ru: 'Итог',                      en: 'Summary'              },
    step4:       { uz: "To'lov",                  ru: 'Оплата',                    en: 'Payment'              },
    next:        { uz: 'Davom etish',             ru: 'Продолжить',                en: 'Continue'             },
    prev:        { uz: 'Orqaga',                  ru: 'Назад',                     en: 'Back'                 },
    checkIn:     { uz: 'Kirish sanasi',           ru: 'Дата заезда',               en: 'Check-in'             },
    checkOut:    { uz: 'Chiqish sanasi',          ru: 'Дата выезда',               en: 'Check-out'            },
    nights:      { uz: 'kecha',                   ru: 'ночей',                     en: 'nights'               },
    adults:      { uz: 'Kattalar',                ru: 'Взрослые',                  en: 'Adults'               },
    children:    { uz: 'Bolalar',                 ru: 'Дети',                      en: 'Children'             },
    adultDesc:   { uz: '18 yoshdan katta',        ru: 'Старше 18 лет',             en: 'Ages 18+'             },
    childDesc:   { uz: '0-17 yosh',               ru: '0-17 лет',                  en: 'Ages 0-17'            },
    maxCap:      { uz: (n) => `Xonaning maksimal sig'imi: ${n} kishi`, ru: (n) => `Макс. вместимость: ${n} гостей`, en: (n) => `Max capacity: ${n} guests` },
    capReached:  { uz: "⚠️ Xonaning maksimal sig'imiga yetdingiz", ru: "⚠️ Достигнута максимальная вместимость", en: "⚠️ Maximum room capacity reached" },
    summary:     { uz: 'Bron xulosasi',           ru: 'Итог бронирования',         en: 'Booking Summary'      },
    priceBreak:  { uz: 'Narx tafsiloti',          ru: 'Детализация цены',          en: 'Price Breakdown'      },
    extraGuest:  { uz: "Qo'shimcha mehmon to'lovi",ru: 'Доплата за гостей',        en: 'Extra guest fee'      },
    total:       { uz: 'Jami',                    ru: 'Итого',                     en: 'Total'                },
    specialReq:  { uz: 'Maxsus so\'rovlar (ixtiyoriy)', ru: 'Особые пожелания (необязательно)', en: 'Special Requests (optional)' },
    specialPH:   { uz: 'Masalan: yuqori qavatdagi xona...', ru: 'Например: номер на верхнем этаже...', en: 'E.g.: high floor room...' },
    payTitle:    { uz: "To'lov ma'lumotlari",     ru: 'Платёжные данные',          en: 'Payment Details'      },
    paySubtitle: { uz: "Karta ma'lumotlarini kiriting", ru: 'Введите данные карты', en: 'Enter card details'   },
    cardNumber:  { uz: 'Karta raqami',            ru: 'Номер карты',               en: 'Card Number'          },
    cardHolder:  { uz: 'Karta egasi',             ru: 'Имя держателя',             en: 'Card Holder'          },
    expiry:      { uz: 'Muddat',                  ru: 'Срок действия',             en: 'Expiry'               },
    cvv:         { uz: 'CVV',                     ru: 'CVV',                       en: 'CVV'                  },
    secure:      { uz: "Sizning ma'lumotlaringiz 256-bit SSL shifrlash bilan himoyalangan", ru: "Ваши данные защищены 256-битным шифрованием SSL", en: "Your data is protected with 256-bit SSL encryption" },
    payBtn:      { uz: "To'lovni amalga oshirish",ru: 'Оплатить',                  en: 'Complete Payment'     },
  },

  // ── Booking Success ──────────────────────────────────────
  bookingSuccess: {
    title:      { uz: 'Bron muvaffaqiyatli!',     ru: 'Бронирование выполнено!',    en: 'Booking Confirmed!'  },
    subtitle:   { uz: "Sizning bronlash so'rovingiz qabul qilindi", ru: "Ваш запрос на бронирование принят", en: "Your booking request has been accepted" },
    bookingId:  { uz: 'Bron ID',                  ru: 'ID брони',                   en: 'Booking ID'          },
    checkIn:    { uz: 'Kirish',                    ru: 'Заезд',                      en: 'Check-in'            },
    checkOut:   { uz: 'Chiqish',                   ru: 'Выезд',                      en: 'Check-out'           },
    nights:     { uz: 'Kechalar',                  ru: 'Ночей',                      en: 'Nights'              },
    guests:     { uz: 'Mehmonlar',                 ru: 'Гости',                      en: 'Guests'              },
    total:      { uz: "Jami to'lov",               ru: 'Итого к оплате',             en: 'Total Payment'       },
    adults:     { uz: 'katta',                     ru: 'взрослых',                   en: 'adult(s)'            },
    children:   { uz: 'bola',                      ru: 'детей',                      en: 'child(ren)'          },
    toHome:     { uz: 'Bosh sahifa',               ru: 'Главная',                    en: 'Home'                },
    toProfile:  { uz: 'Profil',                    ru: 'Профиль',                    en: 'Profile'             },
    notFound:   { uz: "Ma'lumot topilmadi",         ru: 'Данные не найдены',          en: 'No Data Found'       },
    notFoundMsg:{ uz: "Bron ma'lumotlari mavjud emas.", ru: 'Данные о бронировании недоступны.', en: 'Booking data is unavailable.' },
  },

  // ── Profile Page ─────────────────────────────────────────
  profilePage: {
    title:        { uz: 'Profil',                    ru: 'Профиль',                  en: 'Profile'             },
    guest:        { uz: 'Mehmon',                    ru: 'Гость',                    en: 'Guest'               },
    edit:         { uz: 'Tahrirlash',                ru: 'Редактировать',            en: 'Edit'                },
    save:         { uz: 'Saqlash',                   ru: 'Сохранить',                en: 'Save'                },
    cancel:       { uz: 'Bekor',                     ru: 'Отмена',                   en: 'Cancel'              },
    logout:       { uz: 'Chiqish',                   ru: 'Выйти',                    en: 'Logout'              },
    email:        { uz: 'Email',                     ru: 'Email',                    en: 'Email'               },
    phone:        { uz: 'Telefon',                   ru: 'Телефон',                  en: 'Phone'               },
    memberSince:  { uz: "A'zo bo'lgan",              ru: 'Участник с',               en: 'Member since'        },
    notEntered:   { uz: 'Kiritilmagan',              ru: 'Не указан',                en: 'Not entered'         },
    totalBookings:{ uz: 'Jami bronlar',              ru: 'Всего броней',             en: 'Total Bookings'      },
    activeBookings:{ uz: 'Faol bronlar',             ru: 'Активные брони',           en: 'Active Bookings'     },
    completed:    { uz: 'Yakunlangan',               ru: 'Завершённые',              en: 'Completed'           },
    tabBookings:  { uz: (n) => `Bronlar (${n})`,     ru: (n) => `Брони (${n})`,      en: (n) => `Bookings (${n})` },
    tabInfo:      { uz: "Ma'lumotlar",               ru: 'Данные',                   en: 'Information'         },
    noBookings:   { uz: "Bronlar yo'q",              ru: 'Броней нет',               en: 'No Bookings'         },
    noBookingsMsg:{ uz: 'Hali hech qanday bron qilinmagan.', ru: 'Бронирований ещё нет.', en: 'No bookings yet.'  },
    seeRooms:     { uz: "Xonalarni ko'rish",         ru: 'Смотреть номера',          en: 'See Rooms'           },
    cancelBook:   { uz: 'Bekor qilish',              ru: 'Отменить',                 en: 'Cancel'              },
    cancelConfirm:{ uz: 'Bronlashni bekor qilishni tasdiqlaysizmi?', ru: 'Подтвердите отмену бронирования?', en: 'Confirm booking cancellation?' },
    fullName:     { uz: "To'liq ism",                ru: 'Полное имя',               en: 'Full Name'           },
    registered:   { uz: "Ro'yxatdan o'tgan",         ru: 'Дата регистрации',         en: 'Registered'          },
    loginRequired:{ uz: 'Kirish talab etiladi',      ru: 'Требуется авторизация',    en: 'Login Required'      },
    loginMsg:     { uz: 'Profilni ko\'rish uchun tizimga kiring.', ru: 'Войдите для просмотра профиля.', en: 'Please sign in to view your profile.' },
    statusConfirmed:  { uz: 'Tasdiqlangan',    ru: 'Подтверждено',  en: 'Confirmed'  },
    statusPending:    { uz: 'Kutilmoqda',      ru: 'В ожидании',    en: 'Pending'    },
    statusCancelled:  { uz: 'Bekor qilingan',  ru: 'Отменено',      en: 'Cancelled'  },
    statusCompleted:  { uz: 'Yakunlangan',     ru: 'Завершено',     en: 'Completed'  },
    nights:       { uz: 'kecha',               ru: 'ночей',         en: 'nights'     },
    adults:       { uz: 'katta',               ru: 'взрослых',      en: 'adult(s)'   },
    children:     { uz: 'bola',                ru: 'детей',         en: 'child(ren)' },
  },

  // ── Footer ───────────────────────────────────────────────
  footer: {
    about:    { uz: "South Hotel Tashkent — hashamatli dam olish va biznes mehmonxonasi. Eng yuqori darajadagi xizmat va qulayliklar.", ru: "South Hotel Tashkent — отель класса люкс для отдыха и бизнеса. Сервис и удобства высочайшего класса.", en: "South Hotel Tashkent — luxury hotel for leisure and business. Highest class service and amenities." },
    quickLinks:{ uz: 'Tezkor Havolalar', ru: 'Быстрые ссылки',  en: 'Quick Links'  },
    services: { uz: 'Xizmatlar',         ru: 'Услуги',           en: 'Services'     },
    contact:  { uz: 'Aloqa',             ru: 'Контакты',         en: 'Contact'      },
    address:  { uz: "Toshkent sh., Sergeli tumani, Saadi ko'chasi 87", ru: "г. Ташкент, Сергелийский р-н, ул. Саади 87", en: "87 Saadi St., Sergeli district, Tashkent" },
    alwaysOpen:{ uz: '24/7 — Doimo ochiq', ru: '24/7 — Всегда открыто', en: '24/7 — Always Open' },
    copyright:{ uz: (y) => `© ${y} South Hotel Tashkent. Barcha huquqlar himoyalangan.`, ru: (y) => `© ${y} South Hotel Tashkent. Все права защищены.`, en: (y) => `© ${y} South Hotel Tashkent. All rights reserved.` },
    privacy:  { uz: 'Maxfiylik siyosati',  ru: 'Политика конфиденциальности', en: 'Privacy Policy' },
    terms:    { uz: 'Foydalanish shartlari', ru: 'Условия использования',     en: 'Terms of Use'   },
  },

  // ── NotFound ─────────────────────────────────────────────
  notFound: {
    code:     { uz: '404',                    ru: '404',                    en: '404'                  },
    title:    { uz: 'Sahifa topilmadi',       ru: 'Страница не найдена',    en: 'Page Not Found'       },
    subtitle: { uz: "Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.", ru: "Страница, которую вы ищете, не существует или была перемещена.", en: "The page you're looking for doesn't exist or has been moved." },
    goHome:   { uz: 'Bosh sahifaga',          ru: 'На главную',             en: 'Go Home'              },
    goRooms:  { uz: "Xonalarni ko'rish",      ru: 'Смотреть номера',        en: 'See Rooms'            },
  },

  // ── Common ───────────────────────────────────────────────
  common: {
    perNight: { uz: '/ kecha',    ru: '/ ночь',    en: '/ night'   },
    guests:   { uz: 'kishi',      ru: 'гостей',    en: 'guests'    },
    nights:   { uz: 'kecha',      ru: 'ночей',     en: 'nights'    },
    from:     { uz: 'Dan',        ru: 'От',        en: 'From'      },
    total:    { uz: 'Jami',       ru: 'Итого',     en: 'Total'     },
    loading:  { uz: 'Yuklanmoqda...', ru: 'Загрузка...', en: 'Loading...' },
    error:    { uz: 'Xatolik yuz berdi', ru: 'Произошла ошибка', en: 'An error occurred' },
    required: { uz: 'majburiy',   ru: 'обязательно', en: 'required' },
    backHome: { uz: 'Bosh sahifaga qaytish', ru: 'Вернуться на главную', en: 'Back to Home' },
  },
};

// Helper — access translation: tr(translations.nav.home, 'uz')
export const tr = (obj, lang = 'uz') => {
  if (!obj) return '';
  return obj[lang] ?? obj['uz'] ?? '';
};
