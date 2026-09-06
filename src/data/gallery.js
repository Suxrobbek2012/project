export const galleryCategories = [
  { value: 'all',        label: { uz: 'Barchasi',           ru: 'Все',          en: 'All'           } },
  { value: 'rooms',      label: { uz: 'Xonalar',            ru: 'Номера',       en: 'Rooms'         } },
  { value: 'restaurant', label: { uz: 'Restoran',           ru: 'Ресторан',     en: 'Restaurant'    } },
  { value: 'exterior',   label: { uz: "Tashqi ko'rinish",   ru: 'Экстерьер',    en: 'Exterior'      } },
  { value: 'lobby',      label: { uz: 'Qabulxona',          ru: 'Ресепшн',      en: 'Reception'     } },
  { value: 'facilities', label: { uz: 'Xizmatlar',          ru: 'Удобства',     en: 'Facilities'    } },
];

export const galleryImages = [
  // Xonalar
  { id: 1,  url: '/img/double1.JPG',       alt: 'Ikki kishilik xona',         category: 'rooms'      },
  { id: 2,  url: '/img/double2.JPG',       alt: 'Deluxe xona',                category: 'rooms'      },
  { id: 3,  url: '/img/double3.JPG',       alt: 'Standart ikki kishilik',     category: 'rooms'      },
  { id: 4,  url: '/img/airoom.jpg',        alt: 'Suite xona',                 category: 'rooms'      },
  { id: 5,  url: '/img/single1.jpg',       alt: 'Bir kishilik xona',          category: 'rooms'      },
  { id: 6,  url: '/img/single2.jpg',       alt: 'Single standart',            category: 'rooms'      },
  { id: 7,  url: '/img/triple1.jpg',       alt: 'Uch kishilik xona',          category: 'rooms'      },
  { id: 8,  url: '/img/triple2.jpg',       alt: 'Triple deluxe',              category: 'rooms'      },
  { id: 9,  url: '/img/twin1.jpg',         alt: 'Twin xona',                  category: 'rooms'      },
  { id: 10, url: '/img/twin2.jpg',         alt: 'Twin standart',              category: 'rooms'      },
  { id: 11, url: '/img/roomfamily.jpg',    alt: 'Oilaviy xona',               category: 'rooms'      },
  { id: 12, url: '/img/double5.JPG',       alt: 'Hashamatli xona',            category: 'rooms'      },
  { id: 13, url: '/img/double6.JPG',       alt: 'Premium xona',               category: 'rooms'      },
  { id: 14, url: '/img/double7.jpg',       alt: 'Zamonaviy xona',             category: 'rooms'      },
  { id: 15, url: '/img/double9.JPG',       alt: 'Komfortli xona',             category: 'rooms'      },
  
  // Restoran
  { id: 16, url: '/img/breakfast.jpg',     alt: 'Nonushta',                   category: 'restaurant' },
  { id: 17, url: '/img/restarant1.JPG',    alt: 'Restoran zali',              category: 'restaurant' },
  { id: 18, url: '/img/restarant2.JPG',    alt: 'Ovqatlanish joyi',           category: 'restaurant' },
  { id: 19, url: '/img/restarant3.JPG',    alt: 'Restoran interyeri',         category: 'restaurant' },
  { id: 20, url: '/img/restarant6.jpg',    alt: 'Taomlar',                    category: 'restaurant' },
  { id: 21, url: '/img/restarant7.jpg',    alt: 'Oshxona',                    category: 'restaurant' },
  { id: 22, url: '/img/bar2.PNG',          alt: 'Bar',                        category: 'restaurant' },
  { id: 23, url: '/img/hall1.jpg',         alt: 'Banket zali',                category: 'restaurant' },
  { id: 24, url: '/img/hall2.jpg',         alt: 'Tadbir zali',                category: 'restaurant' },
  
  // Tashqi ko'rinish
  { id: 25, url: '/img/hero.jpg',          alt: "Mehmonxona tashqi ko'rinishi", category: 'exterior' },
  { id: 26, url: '/img/exterior1.jpg',     alt: 'Bino fasadi',                category: 'exterior'   },
  { id: 27, url: '/img/exterior2.jpg',     alt: 'Kirish',                     category: 'exterior'   },
  { id: 28, url: '/img/exterior3.jpg',     alt: 'Tashqi ko\'rinish',          category: 'exterior'   },
  { id: 29, url: '/img/exterior4.JPG',     alt: 'Binoning frontali',          category: 'exterior'   },
  { id: 30, url: '/img/aboutus.jpg',       alt: 'Mehmonxona',                 category: 'exterior'   },
  
  // Qabulxona / Lobby
  { id: 31, url: '/img/reception1.JPG',    alt: 'Qabulxona',                  category: 'lobby'      },
  { id: 32, url: '/img/reception3.JPG',    alt: 'Reception',                  category: 'lobby'      },
  { id: 33, url: '/img/interior.JPG',      alt: 'Ichki interyeri',            category: 'lobby'      },
  { id: 34, url: '/img/interior2.JPG',     alt: 'Lobby',                      category: 'lobby'      },
  
  // Xizmatlar
  { id: 35, url: '/img/housemaid1.JPG',    alt: 'Xona tozalash xizmati',      category: 'facilities' },
  { id: 36, url: '/img/housemaid2.JPG',    alt: 'Tozalik',                    category: 'facilities' },
  { id: 37, url: '/img/towelbird.JPG',     alt: 'Sochiq bezagi',              category: 'facilities' },
  { id: 38, url: '/img/towelbird2.JPG',    alt: 'Dekor',                      category: 'facilities' },
];
