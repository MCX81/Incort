// Mock data for InCort.ro e-commerce store

export const categories = [
  { id: 1, name: 'Accesorii', slug: 'accesorii', count: 1452, icon: 'Wrench' },
  { id: 2, name: 'Alpinism', slug: 'alpinism', count: 5, icon: 'Mountain' },
  { id: 3, name: 'Army', slug: 'army', count: 57, icon: 'Shield' },
  { id: 4, name: 'Arzătoare & Aprinderea Focului', slug: 'arzatoare', count: 125, icon: 'Flame' },
  { id: 5, name: 'Cutite & Bricege & Unelte', slug: 'cutite', count: 3161, icon: 'Sword' },
  { id: 6, name: 'Iluminare & Accesorii', slug: 'iluminare', count: 37, icon: 'Lightbulb' },
  { id: 7, name: 'Corturi', slug: 'corturi', count: 67, icon: 'Tent' },
  { id: 8, name: 'Rucsacuri', slug: 'rucsacuri', count: 141, icon: 'Backpack' },
  { id: 9, name: 'Îmbrăcăminte', slug: 'imbracaminte', count: 255, icon: 'Shirt' },
  { id: 10, name: 'Încălțăminte', slug: 'incaltaminte', count: 100, icon: 'Boot' },
  { id: 11, name: 'Mobilier Camping', slug: 'mobilier', count: 35, icon: 'Armchair' },
  { id: 12, name: 'Saci de Dormit & Saltele', slug: 'dormit', count: 47, icon: 'BedDouble' },
  { id: 13, name: 'Snow', slug: 'snow', count: 179, icon: 'Snowflake' },
  { id: 14, name: 'Barci', slug: 'barci', count: 12, icon: 'Ship' },
];

export const brands = [
  'Victorinox', 'Vango', 'Tashev', 'Opinel', 'MFH', 'Esbit',
  'OutyMan', 'Raven', 'Zippo', 'Albainox', 'Gerber', 'Leatherman'
];

export const products = [
  {
    id: 1,
    name: 'Briceag Victorinox Classic SD Red',
    slug: 'briceag-victorinox-classic-sd-red',
    price: 99.00,
    oldPrice: 129.00,
    category: 'Cutite & Bricege & Unelte',
    categorySlug: 'cutite',
    brand: 'Victorinox',
    image: 'https://images.unsplash.com/photo-1616277434249-1ea8218f973e?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1616277434249-1ea8218f973e?w=500&q=80',
      'https://images.unsplash.com/photo-1611260423293-c3e8c45c5f10?w=500&q=80'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 127,
    description: 'Briceag clasic Victorinox cu 7 functii: lama mica, foarfece, pila de unghii, sapa, inel cheie, penset si scobitori. Dimensiuni compacte: 58mm.',
    features: ['Lama inox', '7 functii', 'Garantie pe viata', 'Made in Switzerland'],
    specifications: {
      'Lungime': '58mm',
      'Greutate': '21g',
      'Material lama': 'Otel inoxidabil',
      'Culoare': 'Rosu',
      'Garantie': 'Viata'
    }
  },
  {
    id: 2,
    name: 'Cort Vango Pulsar Pro 300',
    slug: 'cort-vango-pulsar-pro-300',
    price: 1299.00,
    oldPrice: null,
    category: 'Corturi',
    categorySlug: 'corturi',
    brand: 'Vango',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&q=80',
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&q=80'
    ],
    inStock: true,
    rating: 4.6,
    reviews: 89,
    description: 'Cort tunel pentru 3 persoane, perfect pentru expeditii montane. Structura robusta, rezistent la vant si ploaie.',
    features: ['3 persoane', 'Impermeabil 5000mm', 'Usor 3.5kg', 'Doua intrari'],
    specifications: {
      'Capacitate': '3 persoane',
      'Greutate': '3.5kg',
      'Impermeabilitate': '5000mm',
      'Dimensiuni': '440 x 215 x 125cm',
      'Sezon': '3 sezoane'
    }
  },
  {
    id: 3,
    name: 'Rucsac Tashev Mount 100L',
    slug: 'rucsac-tashev-mount-100l',
    price: 749.00,
    oldPrice: 899.00,
    category: 'Rucsacuri',
    categorySlug: 'rucsacuri',
    brand: 'Tashev',
    image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=500&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80'
    ],
    inStock: true,
    rating: 4.7,
    reviews: 156,
    description: 'Rucsac de trekking 100L cu sistem de sustinere ergonomic, ideal pentru expeditii lungi. Multiple compartimente si buzunare.',
    features: ['100L capacitate', 'Suport lombar', 'Husa ploaie', 'Sistem hidratare'],
    specifications: {
      'Capacitate': '100L',
      'Greutate': '2.8kg',
      'Material': 'Poliester 600D',
      'Dimensiuni': '75 x 35 x 30cm',
      'Culoare': 'Verde/Gri'
    }
  },
  {
    id: 4,
    name: 'Snowboard Raven Pale Palmer 158cm',
    slug: 'snowboard-raven-pale-palmer-158',
    price: 899.00,
    oldPrice: 1199.00,
    category: 'Snow',
    categorySlug: 'snow',
    brand: 'Raven',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
      'https://images.unsplash.com/photo-1522056615691-da7b8106c665?w=500&q=80'
    ],
    inStock: true,
    rating: 4.5,
    reviews: 73,
    description: 'Snowboard all-mountain versatil, perfect pentru intermediari si avansati. Profil rocker-camber-rocker.',
    features: ['All-mountain', 'Rocker-camber', 'True Twin', 'Flex 5/10'],
    specifications: {
      'Lungime': '158cm',
      'Latime': '25.4cm',
      'Profil': 'Rocker-Camber-Rocker',
      'Nivel': 'Intermediar/Avansat',
      'Flex': '5/10'
    }
  },
  {
    id: 5,
    name: 'Sac Dormit Mountain Equipment Glacier 450',
    slug: 'sac-dormit-glacier-450',
    price: 549.00,
    oldPrice: null,
    category: 'Saci de Dormit & Saltele',
    categorySlug: 'dormit',
    brand: 'Mountain Equipment',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=500&q=80'
    ],
    inStock: true,
    rating: 4.9,
    reviews: 203,
    description: 'Sac de dormit cu puf 450g, temperatura confort -10°C. Perfect pentru expeditii montane.',
    features: ['Puf 450g', '-10°C confort', 'Ultrausor 1.2kg', 'Compresibil'],
    specifications: {
      'Temperatura confort': '-10°C',
      'Greutate': '1.2kg',
      'Umplutură': 'Puf 450g',
      'Lungime': '215cm',
      'Sezon': '3-4 sezoane'
    }
  },
  {
    id: 6,
    name: 'Lanterna LED Fenix PD36R 1600 Lumeni',
    slug: 'lanterna-fenix-pd36r',
    price: 399.00,
    oldPrice: 499.00,
    category: 'Iluminare & Accesorii',
    categorySlug: 'iluminare',
    brand: 'Fenix',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 94,
    description: 'Lanterna tactica LED profesionala, 1600 lumeni, reincarcabila USB-C. Rezistenta la apa si socuri.',
    features: ['1600 lumeni', 'USB-C', 'IPX8 waterproof', '5 moduri'],
    specifications: {
      'Lumeni': '1600lm',
      'Distanta': '283m',
      'Autonomie': '115h',
      'Baterie': '5000mAh Li-ion',
      'Rezistenta': 'IPX8'
    }
  },
  {
    id: 7,
    name: 'Arzator Multifuel Primus OmniFuel',
    slug: 'arzator-primus-omnifuel',
    price: 679.00,
    oldPrice: null,
    category: 'Arzătoare & Aprinderea Focului',
    categorySlug: 'arzatoare',
    brand: 'Primus',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&q=80'
    ],
    inStock: true,
    rating: 4.7,
    reviews: 67,
    description: 'Arzator multifuel profesional pentru expeditii. Functioneaza cu gaz, benzina, motorina si parafina.',
    features: ['Multi-combustibil', 'Presurizat', 'Compact', 'Fierbere rapida'],
    specifications: {
      'Putere': '3000W',
      'Greutate': '341g',
      'Combustibili': 'Gaz/Benzina/Motorina',
      'Timp fierbere': '3.5 min/L',
      'Temperatura minima': '-40°C'
    }
  },
  {
    id: 8,
    name: 'Bocanci Montane Salomon Quest 4D GTX',
    slug: 'bocanci-salomon-quest-4d',
    price: 1099.00,
    oldPrice: 1299.00,
    category: 'Încălțăminte',
    categorySlug: 'incaltaminte',
    brand: 'Salomon',
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80'
    ],
    inStock: true,
    rating: 4.9,
    reviews: 289,
    description: 'Bocanci profesionali de trekking cu membrana Gore-Tex, suport glezna 4D, ideal pentru drumetii grele.',
    features: ['Gore-Tex', 'Suport 4D', 'Contagrip', 'Ortholite'],
    specifications: {
      'Membrana': 'Gore-Tex',
      'Talpa': 'Contagrip',
      'Greutate': '620g',
      'Suport': '4D Advanced Chassis',
      'Sezon': '4 sezoane'
    }
  },
  {
    id: 9,
    name: 'Jacheta Hardshell North Face Summit L5',
    slug: 'jacheta-north-face-summit-l5',
    price: 1899.00,
    oldPrice: null,
    category: 'Îmbrăcăminte',
    categorySlug: 'imbracaminte',
    brand: 'The North Face',
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&q=80'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 145,
    description: 'Jacheta hardshell profesionala pentru alpinism extrem. Gore-Tex Pro, rezistenta maxima.',
    features: ['Gore-Tex Pro', 'Summit Series', 'Ventilatie', 'Hood ajustabil'],
    specifications: {
      'Material': 'Gore-Tex Pro 3L',
      'Greutate': '440g',
      'Impermeabilitate': '28000mm',
      'Respirabilitate': '40000g/m²/24h',
      'Utilizare': 'Alpinism extrem'
    }
  },
  {
    id: 10,
    name: 'Cutit Supravietuire Gerber Bear Grylls Ultimate',
    slug: 'cutit-gerber-bear-grylls',
    price: 299.00,
    oldPrice: 379.00,
    category: 'Cutite & Bricege & Unelte',
    categorySlug: 'cutite',
    brand: 'Gerber',
    image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?w=500&q=80'
    ],
    inStock: true,
    rating: 4.6,
    reviews: 178,
    description: 'Cutit fix de supravietuire cu lama serrated, kit emergency in maner. Design Bear Grylls.',
    features: ['Lama serrated', 'Kit emergency', 'Fire starter', 'Teaca nylon'],
    specifications: {
      'Lungime lama': '12cm',
      'Lungime totala': '24cm',
      'Material lama': '7Cr17MoV',
      'Maner': 'Rubber TPE',
      'Greutate': '230g'
    }
  },
  {
    id: 11,
    name: 'Saltea Autogonflabila Therm-a-Rest NeoAir',
    slug: 'saltea-thermarest-neoair',
    price: 649.00,
    oldPrice: null,
    category: 'Saci de Dormit & Saltele',
    categorySlug: 'dormit',
    brand: 'Therm-a-Rest',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=500&q=80'
    ],
    inStock: true,
    rating: 4.8,
    reviews: 134,
    description: 'Saltea autogonflabila ultralight cu izolatie termica R-value 4.2. Perfecta pentru 4 sezoane.',
    features: ['R-value 4.2', 'Autogonflabila', 'Ultralight 430g', 'Compacta'],
    specifications: {
      'R-value': '4.2',
      'Greutate': '430g',
      'Dimensiuni': '183 x 51 x 6.4cm',
      'Pachet': '23 x 10cm',
      'Sezon': '4 sezoane'
    }
  },
  {
    id: 12,
    name: 'Scaun Pliant Camping Helinox Chair One',
    slug: 'scaun-helinox-chair-one',
    price: 449.00,
    oldPrice: 529.00,
    category: 'Mobilier Camping',
    categorySlug: 'mobilier',
    brand: 'Helinox',
    image: 'https://images.unsplash.com/photo-1510035768711-c9b5ec55f2f3?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1510035768711-c9b5ec55f2f3?w=500&q=80'
    ],
    inStock: true,
    rating: 4.9,
    reviews: 267,
    description: 'Scaun pliant ultralight pentru camping. Structura aluminiu aeronautic, suporta 145kg.',
    features: ['Ultralight 960g', 'Suporta 145kg', 'Compact', 'Durabil'],
    specifications: {
      'Greutate': '960g',
      'Capacitate': '145kg',
      'Inaltime': '66cm',
      'Material cadru': 'Aluminiu TH72M',
      'Dimensiuni pachet': '35 x 10cm'
    }
  }
];

export const reviews = [
  {
    id: 1,
    productId: 1,
    userName: 'Alexandru Popescu',
    rating: 5,
    date: '2025-01-15',
    comment: 'Briceag excelent! Calitate Victorinox de top, il folosesc zilnic de 6 luni.'
  },
  {
    id: 2,
    productId: 1,
    userName: 'Maria Ionescu',
    rating: 5,
    date: '2025-01-10',
    comment: 'Cadou perfect! Compact, functional, calitate superioara.'
  },
  {
    id: 3,
    productId: 2,
    userName: 'Andrei Dumitrescu',
    rating: 5,
    date: '2024-12-20',
    comment: 'Cort fantastic pentru trekking. Rezistent la vant puternic in Fagaras.'
  },
  {
    id: 4,
    productId: 3,
    userName: 'Elena Stanciu',
    rating: 4,
    date: '2025-01-05',
    comment: 'Rucsac foarte spatios si confortabil. Sistemul de sustinere este excelent.'
  },
  {
    id: 5,
    productId: 8,
    userName: 'Cristian Popa',
    rating: 5,
    date: '2024-12-28',
    comment: 'Cei mai buni bocanci pe care i-am avut! Confort maxim si grip excelent.'
  }
];

export const featuredProducts = products.slice(0, 8);

export const newArrivals = products.slice(0, 4);

export const bestSellers = [products[0], products[2], products[7], products[11]];

export const saleProducts = products.filter(p => p.oldPrice);
