const F = '?auto=format&fit=crop';

export const galleryCategories = [
  { value: 'all',        label: { uz: 'Barchasi',           ru: 'Все',          en: 'All'           } },
  { value: 'rooms',      label: { uz: 'Xonalar',            ru: 'Номера',       en: 'Rooms'         } },
  { value: 'restaurant', label: { uz: 'Restoran',           ru: 'Ресторан',     en: 'Restaurant'    } },
  { value: 'spa',        label: { uz: 'Spa & Wellness',     ru: 'Spa & Велнес', en: 'Spa & Wellness'} },
  { value: 'pool',       label: { uz: 'Basseyn',            ru: 'Бассейн',      en: 'Pool'          } },
  { value: 'lobby',      label: { uz: 'Lobby',              ru: 'Лобби',        en: 'Lobby'         } },
  { value: 'exterior',   label: { uz: "Tashqi ko'rinish",   ru: 'Экстерьер',    en: 'Exterior'      } },
];

export const galleryImages = [
  { id: 1,  url: `https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800${F}`, alt: 'Hashamatli lobby',           category: 'lobby'      },
  { id: 2,  url: `https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800${F}`, alt: 'Standard xona',             category: 'rooms'      },
  { id: 3,  url: `https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800${F}`,    alt: 'Restoran zali',             category: 'restaurant' },
  { id: 4,  url: `https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800${F}`, alt: 'Tashqi basseyn',            category: 'pool'       },
  { id: 5,  url: `https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800${F}`, alt: 'Spa markazi',               category: 'spa'        },
  { id: 6,  url: `https://images.unsplash.com/photo-1590490360182-c33d955bc50c?w=800${F}`, alt: 'Deluxe xona',               category: 'rooms'      },
  { id: 7,  url: `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800${F}`, alt: "Mehmonxona tashqi ko'rinishi", category: 'exterior' },
  { id: 8,  url: `https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800${F}`, alt: 'Suite xona',                category: 'rooms'      },
  { id: 9,  url: `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800${F}`, alt: 'Mehmonxona binosi',         category: 'exterior'   },
  { id: 10, url: `https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800${F}`, alt: 'Yotoqxona interyeri',       category: 'rooms'      },
  { id: 11, url: `https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800${F}`,    alt: 'Jacuzzi',                   category: 'spa'        },
  { id: 12, url: `https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800${F}`, alt: 'Premium yotoqxona',         category: 'rooms'      },
  { id: 13, url: `https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800${F}`, alt: 'Oilaviy xona',              category: 'rooms'      },
  { id: 14, url: `https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800${F}`, alt: 'Zamonaviy hammom',          category: 'rooms'      },
  { id: 15, url: `https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800${F}`, alt: 'Penthouse xona',            category: 'rooms'      },
  { id: 16, url: `https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800${F}`,    alt: 'Restoran taomlar',          category: 'restaurant' },
  { id: 17, url: `https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800${F}`, alt: 'Banket zali',               category: 'restaurant' },
  { id: 18, url: `https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800${F}`, alt: 'Hashamatli yashash xonasi', category: 'rooms'      },
  { id: 19, url: `https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=800${F}`, alt: 'Ichki basseyn',             category: 'pool'       },
  { id: 20, url: `https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800${F}`, alt: 'Presidential suite',        category: 'rooms'      },
];
