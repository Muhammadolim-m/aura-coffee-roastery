// Ko'p tilli menyu ma'lumotlari (UZ, RU, EN)
export const MENU_CATEGORIES = [
  { 
    id: 'all', 
    name: { uz: 'Barchasi', ru: 'Все', en: 'All' }, 
    icon: 'fa-mug-hot',
    description: {
      uz: 'Sara qahvalar, muzdek kokteyllar va har tong yangi pishirilgan fransuz desertlari',
      ru: 'Коллекция авторского кофе, прохладных напитков и утренней свежей выпечки',
      en: 'Curated collection of specialty coffees, chilled drinks, and sunrise pastries'
    },
    badges: [
      { icon: 'fa-star', text: { uz: 'Sara taomnoma', ru: 'Отборное меню', en: 'Curated menu' } },
      { icon: 'fa-truck', text: { uz: '25 daq yetkazish', ru: 'Доставка 25 мин', en: '25 min delivery' } },
      { icon: 'fa-award', text: { uz: 'Specialty sifat', ru: 'Спешелти качество', en: 'Specialty quality' } }
    ]
  },
  { 
    id: 'hot-coffee', 
    name: { uz: 'Issiq Qahvalar', ru: 'Горячий Кофе', en: 'Hot Coffee' }, 
    icon: 'fa-coffee',
    description: {
      uz: 'Efiopiya va Kolumbiya 100% Arabika donalaridan yangi qovurilib damlangan issiq qahvalar',
      ru: 'Свежеобжаренная высокогорная 100% Арабика из Эфиопии и Колумбии с идеальной пенкой',
      en: 'High-altitude 100% Arabica from Ethiopia and Colombia freshly roasted and extracted'
    },
    badges: [
      { icon: 'fa-check-circle', text: { uz: '100% Specialty Arabika', ru: '100% Спешелти Арабика', en: '100% Specialty Arabica' } },
      { icon: 'fa-fire', text: { uz: 'Yangi qovurilgan donalar', ru: 'Свежая обжарка зерен', en: 'Freshly roasted beans' } },
      { icon: 'fa-temperature-high', text: { uz: 'Optimal 92°C ekstraksiya', ru: 'Экстракция при 92°C', en: 'Optimal 92°C extraction' } }
    ]
  },
  { 
    id: 'cold-coffee', 
    name: { uz: 'Sovuq Qahva & Frappe', ru: 'Холодный Кофе & Фраппе', en: 'Cold Coffee & Frappe' }, 
    icon: 'fa-glass-whiskey',
    description: {
      uz: 'Muzdek tetiklik, 18 soat damlangan Cold Brew, tabiiy apelsinli Bumble va kremli frappelar',
      ru: 'Освежающий холод, 18-часовой Колд Брю, апельсиновый Бамбл и густые фраппучино',
      en: 'Refreshing chill, 18-hour cold steeped brew, orange Bumble, and velvety frappes'
    },
    badges: [
      { icon: 'fa-snowflake', text: { uz: '18 soatlik Cold Brew', ru: '18-часовой Cold Brew', en: '18-hour Cold Brew' } },
      { icon: 'fa-lemon', text: { uz: 'Tabiiy apelsin sharbati', ru: 'Свежевыжатый сок', en: 'Fresh orange juice' } },
      { icon: 'fa-bolt', text: { uz: 'Kun bo‘yi tetiklik', ru: 'Заряд бодрости', en: 'All-day energy' } }
    ]
  },
  { 
    id: 'tea-special', 
    name: { uz: 'Choy & Maxsus Ichimliklar', ru: 'Чай & Авторские Напитки', en: 'Tea & Special Drinks' }, 
    icon: 'fa-leaf',
    description: {
      uz: 'Yaponiyadan keltirilgan Ceremonial Matcha, mevali choynak choylar va issiq Belgiya shokoladi',
      ru: 'Церемониальная матча из Удзи, витаминные ягодные чаи и горячий бельгийский шоколад',
      en: 'Ceremonial matcha from Uji, vitamin-rich herbal teapots, and Belgian hot chocolate'
    },
    badges: [
      { icon: 'fa-seedling', text: { uz: 'Uji Yapon Matchasi', ru: 'Матча из Удзи (Япония)', en: 'Uji Japanese Matcha' } },
      { icon: 'fa-apple-alt', text: { uz: 'Tabiiy rezavor mevalar', ru: 'Натуральные ягоды', en: 'Wild forest berries' } },
      { icon: 'fa-heart', text: { uz: 'Vitaminlarga boy', ru: 'Богат антиоксидантами', en: 'Antioxidants & vitamins' } }
    ]
  },
  { 
    id: 'desserts', 
    name: { uz: 'Desert & Shirinliklar', ru: 'Десерты & Выпечка', en: 'Desserts & Bakery' }, 
    icon: 'fa-cookie-bite',
    description: {
      uz: 'Fransuz sariyog‘idan 72 qatlamli kruassanlar, San Sebastian chizkeyki va nozik pista eklerlari',
      ru: 'Круассаны на французском сливочном масле, нежнейший Сан-Себастьян и фисташковые эклеры',
      en: '72-layer French butter croissants, San Sebastian cheesecake, and pistachio eclairs'
    },
    badges: [
      { icon: 'fa-bread-slice', text: { uz: 'Fransuz sariyog‘i (72 qatlam)', ru: 'Французское масло (72 слоя)', en: 'French butter pastry' } },
      { icon: 'fa-candy-cane', text: { uz: 'Belgiya shokoladi', ru: 'Бельгийский шоколад', en: 'Belgian chocolate' } },
      { icon: 'fa-sun', text: { uz: 'Har tong yangi pishiriladi', ru: 'Свежая выпечка каждое утро', en: 'Baked fresh every morning' } }
    ]
  },
  { 
    id: 'breakfast', 
    name: { uz: 'Nonushta & Toastlar', ru: 'Завтраки & Тосты', en: 'Breakfast & Toasts' }, 
    icon: 'fa-bread-slice',
    description: {
      uz: 'Yangi pishgan briosh toastlar, dudlangan losos, avokado va 9% li tvorogli mazali sirniklar',
      ru: 'Теплые бриошь-тосты, слабосоленый лосось, авокадо Хасс и нежные фермерские сырники',
      en: 'Warm brioche toasts, smoked salmon, Hass avocado, and artisanal cottage cheese syrniki'
    },
    badges: [
      { icon: 'fa-egg', text: { uz: 'Pashtet tuxum & Losos', ru: 'Яйца пашот и лосось', en: 'Poached eggs & salmon' } },
      { icon: 'fa-leaf', text: { uz: 'Yangi Hass avokado', ru: 'Свежее авокадо Хасс', en: 'Fresh Hass avocado' } },
      { icon: 'fa-cheese', text: { uz: 'Toza 9% li tvorog', ru: 'Фермерский 9% творог', en: '9% farm cottage cheese' } }
    ]
  }
];

export const MENU_ITEMS = [
  // Issiq Qahvalar
  {
    id: 'cappuccino-classic',
    name: {
      uz: 'Klassik Kapuchino',
      ru: 'Классический Капучино',
      en: 'Classic Cappuccino'
    },
    category: 'hot-coffee',
    price: 28000,
    oldPrice: 32000,
    description: {
      uz: 'Yangi maydalangan 100% Arabika espresso va ipakdek mayin ko‘pirtirilgan issiq sut uyg‘unligi.',
      ru: 'Идеальный баланс свежемолотого эспрессо из 100% Арабики и шелковистой молочной пены.',
      en: 'Freshly ground 100% Arabica espresso blended with silky smooth steamed milk foam.'
    },
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 142,
    badge: { uz: 'Xit Savdo', ru: 'Хит Продаж', en: 'Bestseller' },
    volume: '300 ml',
    calories: '135 kkal',
    customizable: true,
    tags: ['arabica', 'sutli', 'klassik']
  },
  {
    id: 'spanish-latte',
    name: {
      uz: 'Ispancha Latte (Spanish Latte)',
      ru: 'Испанский Латте (Spanish Latte)',
      en: 'Spanish Caramel Latte'
    },
    category: 'hot-coffee',
    price: 34000,
    oldPrice: null,
    description: {
      uz: 'Quyuqlashtirilgan karamelli sut va boy espresso asosi. Shirin qahvasevarlar uchun eng sevimli tanlov.',
      ru: 'Нежное карамельное сгущенное молоко и насыщенный двойной эспрессо. Фаворит ценителей сладкого кофе.',
      en: 'Sweetened condensed milk infused with rich espresso and velvet milk. A true sweet coffee lover favorite.'
    },
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviews: 98,
    badge: { uz: 'Tavsiya', ru: 'Выбор Шефа', en: 'Specialty' },
    volume: '350 ml',
    calories: '220 kkal',
    customizable: true,
    tags: ['shirin', 'latte', 'karamel']
  },
  {
    id: 'flat-white',
    name: {
      uz: 'Flat White (Avstraliya uslubi)',
      ru: 'Флэт Уайт (Flat White)',
      en: 'Australian Flat White'
    },
    category: 'hot-coffee',
    price: 30000,
    oldPrice: null,
    description: {
      uz: 'Ikki hissa kuchli espresso (Doppio) va nozik mikro-ko‘pik qatlami bilan boy qahva lazzati.',
      ru: 'Двойная порция крепкого эспрессо и тонкий слой нежной микропены с выраженным кофейным вкусом.',
      en: 'Double shot of bold espresso blended with velvety microfoam milk for an intense coffee punch.'
    },
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 84,
    badge: { uz: 'Kuchli', ru: 'Крепкий', en: 'Strong' },
    volume: '220 ml',
    calories: '110 kkal',
    customizable: true,
    tags: ['doppio', 'kuchli', 'arabica']
  },
  {
    id: 'caramel-raf',
    name: {
      uz: 'Karamelli Raf Kofe',
      ru: 'Карамельный Раф Кофе',
      en: 'Salted Caramel Raf'
    },
    category: 'hot-coffee',
    price: 36000,
    oldPrice: 40000,
    description: {
      uz: 'Espresso, 10% li qaymoq va tabiiy vanil-karamel sousi birgalikda bug‘da ko‘pirtiriladi.',
      ru: 'Эспрессо, взбитый паром вместе с 10% сливками и натуральным карамельно-ванильным соусом.',
      en: 'Espresso, fresh 10% cream, and homemade vanilla caramel whipped together into a heavenly texture.'
    },
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 115,
    badge: { uz: 'Trend', ru: 'Тренд', en: 'Trending' },
    volume: '320 ml',
    calories: '260 kkal',
    customizable: true,
    tags: ['qaymoqli', 'raf', 'shirin']
  },
  {
    id: 'americano-special',
    name: {
      uz: 'Americano Specialty (Efiopiya)',
      ru: 'Американо Спешелти (Эфиопия)',
      en: 'Ethiopian Specialty Americano'
    },
    category: 'hot-coffee',
    price: 22000,
    oldPrice: null,
    description: {
      uz: 'Efiopiya yuvilgan donalaridan tayyorlangan tiniq, mevali notalarga boy haqiqiy qora qahva.',
      ru: 'Чистый черный кофе из мытой Эфиопии с яркими ягодными и цветочными нотами.',
      en: 'Clean, floral and berry-noted black coffee brewed from washed Ethiopian single-origin beans.'
    },
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 73,
    badge: null,
    volume: '300 ml',
    calories: '5 kkal',
    customizable: true,
    tags: ['qora', 'dieta', 'efiopiya']
  },
  {
    id: 'mocha-dark-choco',
    name: {
      uz: 'Dark Choco Mokko',
      ru: 'Темный Шоколадный Мокко',
      en: 'Belgian Dark Mocha'
    },
    category: 'hot-coffee',
    price: 35000,
    oldPrice: null,
    description: {
      uz: 'Belgiya qora shokoladi, espresso va issiq sut. Ustiga kakao sepilgan.',
      ru: 'Настоящий бельгийский темный шоколад, насыщенный эспрессо и горячее молоко.',
      en: 'Real Belgian dark chocolate melted with espresso and hot milk, dusted with cocoa.'
    },
    image: 'https://images.unsplash.com/photo-1607681034540-2c46cc71896d?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 67,
    badge: null,
    volume: '350 ml',
    calories: '290 kkal',
    customizable: true,
    tags: ['shokolad', 'mocha', 'qishki']
  },

  // Sovuq Qahvalar
  {
    id: 'bumble-coffee',
    name: {
      uz: 'Bumble Kofe (Apelsinli Espresso)',
      ru: 'Бамбл Кофе (Апельсиновый Эспрессо)',
      en: 'Fresh Orange Bumble Coffee'
    },
    category: 'cold-coffee',
    price: 36000,
    oldPrice: 42000,
    description: {
      uz: 'Yangi siqilgan tabiiy apelsin sharbati, karamel siropi, muz va espresso qatlami.',
      ru: 'Свежевыжатый апельсиновый фреш, карамельный сироп, лед и слой крепкого эспрессо.',
      en: 'Freshly squeezed orange juice layered with ice, caramel syrup, and rich espresso.'
    },
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviews: 180,
    badge: { uz: 'Yozgi Xit', ru: 'Летний Хит', en: 'Summer Hit' },
    volume: '400 ml',
    calories: '150 kkal',
    customizable: true,
    tags: ['sovuq', 'apelsin', 'tetiklashtiruvchi']
  },
  {
    id: 'iced-salted-caramel',
    name: {
      uz: 'Iced Sho‘r Karamelli Latte',
      ru: 'Айс Соленая Карамель Латте',
      en: 'Iced Salted Caramel Latte'
    },
    category: 'cold-coffee',
    price: 35000,
    oldPrice: null,
    description: {
      uz: 'Muzli sut, dengiz tuzi va eritilgan karamel bilan to‘ldirilgan espresso.',
      ru: 'Холодное молоко, морская соль, домашняя тягучая карамель и эспрессо.',
      en: 'Chilled milk, sea salt caramel swirl, espresso, and crisp ice cubes.'
    },
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 130,
    badge: { uz: 'Ommabop', ru: 'Популярно', en: 'Popular' },
    volume: '420 ml',
    calories: '240 kkal',
    customizable: true,
    tags: ['karamel', 'sho‘r', 'iced']
  },
  {
    id: 'cold-brew-tonic',
    name: {
      uz: 'Cold Brew & Tonic Sitrus',
      ru: 'Колд Брю Тоник Цитрус',
      en: 'Citrus Cold Brew & Tonic'
    },
    category: 'cold-coffee',
    price: 32000,
    oldPrice: null,
    description: {
      uz: '18 soat davomida sovuq usulda damlangan Cold Brew, gazli tonik va laym bo‘laklari.',
      ru: 'Холодное настаивание в течение 18 часов, премиальный тоник и долька лайма.',
      en: '18-hour cold steeped coffee topped with premium botanical tonic and fresh lime.'
    },
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 59,
    badge: { uz: 'Premium', ru: 'Премиум', en: 'Special' },
    volume: '380 ml',
    calories: '35 kkal',
    customizable: false,
    tags: ['coldbrew', 'tonik', 'tetiklik']
  },
  {
    id: 'frappuccino-pistachio',
    name: {
      uz: 'Pista (Pistachio) Frappuccino',
      ru: 'Фисташковый Фраппучино',
      en: 'Pistachio Creme Frappuccino'
    },
    category: 'cold-coffee',
    price: 40000,
    oldPrice: 45000,
    description: {
      uz: 'Eritilgan pista pastasi, muz, sut va kofe kremi bilan maydalangan quyuq kokteyl.',
      ru: 'Натуральная фисташковая паста, молоко, лед и кофейный крем, взбитые в густой десерт.',
      en: 'Real pistachio paste blended with chilled milk, ice, and espresso cream.'
    },
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 92,
    badge: { uz: 'Yangi', ru: 'Новинка', en: 'New' },
    volume: '450 ml',
    calories: '380 kkal',
    customizable: true,
    tags: ['pista', 'frappe', 'shirin']
  },

  // Choy & Maxsus
  {
    id: 'ceremonial-matcha-latte',
    name: {
      uz: 'Yapon Ceremonial Matcha Latte',
      ru: 'Японский Церемониальный Матча Латте',
      en: 'Japanese Ceremonial Matcha Latte'
    },
    category: 'tea-special',
    price: 36000,
    oldPrice: null,
    description: {
      uz: 'Uji (Yaponiya) dan keltirilgan yashil choy kukuni, o‘simlik suti va nozik vanil.',
      ru: 'Премиальный зеленый чай из Удзи (Япония), нежное растительное молоко и ваниль.',
      en: 'Grade A ceremonial matcha from Uji, Japan, with warm steamed milk and touch of vanilla.'
    },
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 110,
    badge: { uz: 'Superfood', ru: 'Суперфуд', en: 'Superfood' },
    volume: '350 ml',
    calories: '120 kkal',
    customizable: true,
    tags: ['matcha', 'yaponiya', 'antioksidant']
  },
  {
    id: 'berry-hibiscus-tea',
    name: {
      uz: 'O‘rmon Mevalari va Karkade Choyi',
      ru: 'Лесные Ягоды & Каркаде (Чайник)',
      en: 'Wild Berry & Hibiscus Herbal Tea'
    },
    category: 'tea-special',
    price: 28000,
    oldPrice: null,
    description: {
      uz: 'Malina, qorag‘at, yalpiz va quritilgan atirgul yaproqlari bilan damlangan xushbo‘y choy.',
      ru: 'Ароматный чайник с малиной, смородиной, мятой и лепестками суданской розы.',
      en: 'A fragrant teapot infused with raspberries, blackcurrants, mint, and hibiscus petals.'
    },
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 75,
    badge: null,
    volume: '600 ml',
    calories: '45 kkal',
    customizable: false,
    tags: ['choynak', 'mevali', 'vitamin']
  },
  {
    id: 'hot-belgian-chocolate',
    name: {
      uz: 'Issiq Belgiya Shokoladi Marshmallow bilan',
      ru: 'Горячий Бельгийский Шоколад с Маршмеллоу',
      en: 'Hot Belgian Chocolate & Marshmallows'
    },
    category: 'tea-special',
    price: 34000,
    oldPrice: null,
    description: {
      uz: 'Quyuq shokolad, qaynoq sut va ustiga mini-marshmallow bilan qishki iliqlik.',
      ru: 'Густой молочный шоколад, горячее молоко и пышная шапка из мини-маршмеллоу.',
      en: 'Thick melted Belgian chocolate with steamed whole milk and mini marshmallows.'
    },
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 88,
    badge: { uz: 'Iliq Qish', ru: 'Уют', en: 'Cozy' },
    volume: '300 ml',
    calories: '310 kkal',
    customizable: true,
    tags: ['shokolad', 'marshmallow', 'desert']
  },

  // Desertlar
  {
    id: 'san-sebastian-cheesecake',
    name: {
      uz: 'San Sebastian Cheesecake',
      ru: 'Сан-Себастьян Чизкейк',
      en: 'San Sebastian Burnt Cheesecake'
    },
    category: 'desserts',
    price: 38000,
    oldPrice: 44000,
    description: {
      uz: 'Ispancha kuydirilgan kremli chizkeyk. Ustiga issiq Belgiya sutli shokoladi quyiladi.',
      ru: 'Знаменитый баскский сожженный чизкейк. Подается с теплым бельгийским шоколадом.',
      en: 'Iconic Spanish Basque burnt cheesecake served with warm Belgian melted milk chocolate.'
    },
    image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviews: 215,
    badge: { uz: 'Top Desert', ru: 'Топ Десерт', en: 'Chef Choice' },
    volume: '180 g',
    calories: '410 kkal',
    customizable: false,
    tags: ['chizkeyk', 'shokoladli', 'ispancha']
  },
  {
    id: 'almond-croissant',
    name: {
      uz: 'Bodomli Fransuz Kruassani',
      ru: 'Миндальный Французский Круассан',
      en: 'French Almond Croissant'
    },
    category: 'desserts',
    price: 29000,
    oldPrice: null,
    description: {
      uz: 'Fransuz sariyog‘idan 72 qatlamli qarsildoq kruassan, ichida bodom kremi (frangipane).',
      ru: '72 хрустящих слоя на сливочном французском масле с нежным миндальным кремом франжипан.',
      en: '72-layer flaky French butter croissant stuffed with rich almond frangipane cream.'
    },
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 160,
    badge: { uz: 'Yangi Pishirilgan', ru: 'Свежая Выпечка', en: 'Fresh' },
    volume: '140 g',
    calories: '350 kkal',
    customizable: false,
    tags: ['bodom', 'kruassan', 'fransuz']
  },
  {
    id: 'classic-tiramisu',
    name: {
      uz: 'Venetsiya Usulidagi Tiramisu',
      ru: 'Венецианский Тирамису',
      en: 'Classic Venetian Tiramisu'
    },
    category: 'desserts',
    price: 36000,
    oldPrice: null,
    description: {
      uz: 'Savoyardi pechenyelari, espresso shimdirilgan, Mascarpone kremi va yuqori navli kakao.',
      ru: 'Печенье Савоярди, пропитанное эспрессо, крем из сыра Маскарпоне и горькое какао.',
      en: 'Espresso-soaked Savoiardi ladyfingers layered with velvety Mascarpone and cocoa.'
    },
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 135,
    badge: { uz: 'Klassika', ru: 'Классика', en: 'Classic' },
    volume: '160 g',
    calories: '320 kkal',
    customizable: false,
    tags: ['tiramisu', 'italiya', 'kofe']
  },
  {
    id: 'pistachio-eclair',
    name: {
      uz: 'Pistachio & Malina Ekler',
      ru: 'Фисташковый Эклер с Малиной',
      en: 'Pistachio & Raspberry Eclair'
    },
    category: 'desserts',
    price: 25000,
    oldPrice: null,
    description: {
      uz: 'Haqiqiy pista kremi, malina konfisi va ustida pista qirindilari bilan nozik pishiriq.',
      ru: 'Настоящий фисташковый заварной крем, малиновое кули и хрустящие дробленые фисташки.',
      en: 'Delicate choux pastry filled with Sicilian pistachio cream and tangy raspberry coulis.'
    },
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 79,
    badge: null,
    volume: '110 g',
    calories: '280 kkal',
    customizable: false,
    tags: ['ekler', 'malina', 'pista']
  },

  // Nonushta & Yengil taomlar
  {
    id: 'avocado-salmon-toast',
    name: {
      uz: 'Avokado va Lososli Briosh Toast',
      ru: 'Бриошь Тост с Авокадо и Лососем',
      en: 'Avocado & Smoked Salmon Brioche Toast'
    },
    category: 'breakfast',
    price: 48000,
    oldPrice: 55000,
    description: {
      uz: 'Qovurilgan shirin briosh noni, guacamole sousi, nozik dudlangan losos va pashtet (poached) tuxum.',
      ru: 'Хрустящая теплая бриошь, нежное гуакамоле, ломтики слабосоленого лосося и яйцо пашот.',
      en: 'Golden toasted brioche, fresh guacamole, Scottish smoked salmon, and poached farm egg.'
    },
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviews: 140,
    badge: { uz: 'Bestseller', ru: 'Бестселлер', en: 'Bestseller' },
    volume: '260 g',
    calories: '390 kkal',
    customizable: false,
    tags: ['nonushta', 'avokado', 'losos']
  },
  {
    id: 'tvorog-syrniki',
    name: {
      uz: 'Klassik Sirniklar Qulupnay Murabbosi Bilan',
      ru: 'Сырники из Фермерского Творога',
      en: 'Traditional Cottage Cheese Syrniki'
    },
    category: 'breakfast',
    price: 32000,
    oldPrice: null,
    description: {
      uz: 'Toza tvorogdan tayyorlangan yumshoq sirniklar, quyuq smetana va mevali murabbo bilan.',
      ru: 'Нежнейшие сырники из 9% творога, подаются с густой сметаной и домашним джемом.',
      en: 'Fluffy golden cottage cheese pancakes served with thick sour cream and strawberry jam.'
    },
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 104,
    badge: { uz: 'Xonadon Ta’mi', ru: 'По-домашнему', en: 'Comfort Food' },
    volume: '220 g',
    calories: '310 kkal',
    customizable: false,
    tags: ['sirnik', 'tvorog', 'nonushta']
  },
  {
    id: 'berry-granola-bowl',
    name: {
      uz: 'Aronia & Granola Yogourt Bowl',
      ru: 'Йогурт Боул с Гранолой и Ягодами',
      en: 'Greek Yogurt & Crunchy Granola Bowl'
    },
    category: 'breakfast',
    price: 30000,
    oldPrice: null,
    description: {
      uz: 'Yunon yogurti, qovurilgan yong‘oqli granola, yangi qulupnay va chia urug‘lari.',
      ru: 'Густой греческий йогурт, хрустящая медовая гранола, свежие ягоды и семена чиа.',
      en: 'Thick Greek yogurt, honey baked nut granola, fresh strawberries, and chia seeds.'
    },
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 62,
    badge: { uz: 'Sog‘lom Hayot', ru: 'Здоровье', en: 'Healthy' },
    volume: '240 g',
    calories: '260 kkal',
    customizable: false,
    tags: ['granola', 'fitnes', 'yogurt']
  }
];

// Qahva sozlash variantlari
export const CUSTOMIZATION_OPTIONS = {
  sizes: [
    { id: 'standard', name: { uz: 'Standart (250 ml)', ru: 'Стандарт (250 мл)', en: 'Standard (250 ml)' }, price: 0 },
    { id: 'medium', name: { uz: 'Katta (350 ml)', ru: 'Средний (350 мл)', en: 'Medium (350 ml)' }, price: 4000 },
    { id: 'large', name: { uz: 'Grand (450 ml)', ru: 'Большой (450 мл)', en: 'Grand (450 ml)' }, price: 8000 }
  ],
  milks: [
    { id: 'classic', name: { uz: 'Klassik sigir suti', ru: 'Классическое коровье', en: 'Whole Cow Milk' }, price: 0 },
    { id: 'almond', name: { uz: 'Bodom suti (Almond)', ru: 'Миндальное молоко', en: 'Almond Milk' }, price: 6000 },
    { id: 'oat', name: { uz: 'Suli suti (Oat)', ru: 'Овсяное молоко (Oat)', en: 'Oat Milk' }, price: 6000 },
    { id: 'coconut', name: { uz: 'Kokos suti (Coconut)', ru: 'Кокосовое молоко', en: 'Coconut Milk' }, price: 7000 },
    { id: 'lactose-free', name: { uz: 'Laktozasiz sut', ru: 'Безлактозное молоко', en: 'Lactose-Free Milk' }, price: 5000 }
  ],
  syrups: [
    { id: 'none', name: { uz: 'Sirop kerak emas', ru: 'Без сиропа', en: 'No syrup' }, price: 0 },
    { id: 'vanilla', name: { uz: 'Madagaskar vanili', ru: 'Мадагаскарская ваниль', en: 'Madagascar Vanilla' }, price: 5000 },
    { id: 'caramel', name: { uz: 'Sho‘r karamel', ru: 'Соленая карамель', en: 'Salted Caramel' }, price: 5000 },
    { id: 'hazelnut', name: { uz: 'O‘rmon yong‘og‘i (Findiq)', ru: 'Лесной орех (Фундук)', en: 'Roasted Hazelnut' }, price: 5000 },
    { id: 'lavender', name: { uz: 'Lavanda gul siropi', ru: 'Лавандовый сироп', en: 'French Lavender' }, price: 6000 }
  ],
  extras: [
    { id: 'extra-shot', name: { uz: 'Qo‘shimcha espresso shot', ru: 'Дополнительный шот эспрессо', en: 'Extra Espresso Shot' }, price: 8000 },
    { id: 'marshmallow', name: { uz: 'Mini-marshmallow', ru: 'Мини-маршмеллоу', en: 'Mini Marshmallows' }, price: 4000 },
    { id: 'cinnamon', name: { uz: 'Seylon dolchini (koritsa)', ru: 'Цейлонская корица', en: 'Ceylon Cinnamon' }, price: 0 }
  ],
  sweetness: [
    { id: '0', name: { uz: '0% (Shakarsiz)', ru: '0% (Без сахара)', en: '0% (Unsweetened)' } },
    { id: '50', name: { uz: '50% (O‘rtacha)', ru: '50% (Умеренно)', en: '50% (Medium)' } },
    { id: '100', name: { uz: '100% (Klassik)', ru: '100% (Классика)', en: '100% (Sweet)' } }
  ]
};

// Sharhlar
export const TESTIMONIALS = [
  {
    name: 'Sardor Rahimiy',
    role: { uz: 'Dasturchi', ru: 'IT-специалист', en: 'Software Engineer' },
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    comment: {
      uz: 'Toshkentdagi eng mazali Spanish Latte aynan shu yerda! Har kuni ertalab yetkazib berish xizmatidan foydalanaman, juda tez va issiq yetib keladi.',
      ru: 'Лучший Испанский Латте в Ташкенте именно здесь! Заказываю доставку каждое утро в офис — привозят горячим за 25 минут.',
      en: 'The most authentic Spanish Latte in Tashkent! I order delivery to my office every morning, arrives piping hot within 25 minutes.'
    },
    rating: 5
  },
  {
    name: 'Malika Karimova',
    role: { uz: 'Dizayner', ru: 'Арт-директор', en: 'Creative Designer' },
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    comment: {
      uz: 'San Sebastian chizkeyki shunchaki mo‘jiza! Ustiga quyiladigan issiq shokolad va yangi qovurilgan qahva ifori meni doimiy mijozga aylantirdi.',
      ru: 'Чизкейк Сан-Себастьян — просто восторг! Горячий шоколад и аромат свежей обжарки кофе сделали меня постоянным гостем.',
      en: 'The San Sebastian cheesecake is simply incredible! The melted chocolate and rich coffee aroma make this my daily sanctuary.'
    },
    rating: 5
  },
  {
    name: 'Bobur Mirzayev',
    role: { uz: 'Tadbirkor', ru: 'Предприниматель', en: 'Entrepreneur' },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    comment: {
      uz: 'Sayt orqali buyurtma berish juda qulay ekan. Stolga o‘tiriboq menyudan tanlab zakaz berdim, 5 daqiqada tayyor bo‘ldi. Baristalarga rahmat!',
      ru: 'Очень удобный заказ через сайт прямо к столику. Выбрал, оплатил, через 5 минут заказ был на столе. Отличный сервис!',
      en: 'Seamless website ordering directly to table. Selected my favorite blend and it was served in 5 minutes. Top-tier service!'
    },
    rating: 5
  }
];


export const BUILDER_OPTIONS = {
  base: {
    espresso: { name: { uz: 'Klassik Espresso (1 shot)', ru: 'Классический Эспрессо (1 шот)', en: 'Classic Single Espresso' }, price: 18000, cal: 5, color: '#321c10', height: 25, shortLabel: { uz: 'Espresso', ru: 'Эспрессо', en: 'Espresso' } },
    doppio: { name: { uz: 'Doppio (2x Espresso)', ru: 'Доппио (2x Эспрессо)', en: 'Doppio (Double Shot)' }, price: 24000, cal: 10, color: '#24140b', height: 35, shortLabel: { uz: 'Doppio (2x)', ru: 'Доппио (2x)', en: 'Doppio (2x)' } },
    coldbrew: { name: { uz: 'Cold Brew Asosi', ru: 'Основа Колд Брю', en: 'Cold Brew Base' }, price: 22000, cal: 5, color: '#3a2113', height: 40, shortLabel: { uz: 'Cold Brew', ru: 'Колд Брю', en: 'Cold Brew' } },
    matcha: { name: { uz: 'Yapon Matchasi', ru: 'Японская Матча', en: 'Japanese Ceremonial Matcha' }, price: 28000, cal: 25, color: '#4d7c0f', height: 30, shortLabel: { uz: 'Matcha', ru: 'Матча', en: 'Matcha' } }
  },
  milk: {
    none: { name: { uz: 'Sutsiz (Qora)', ru: 'Без молока (Черный)', en: 'No milk (Black)' }, price: 0, cal: 0, color: 'transparent', height: 0 },
    whole: { name: { uz: 'Klassik sigir suti', ru: 'Классическое молоко', en: 'Whole Cow Milk' }, price: 6000, cal: 110, color: '#f5ebe0', height: 45 },
    oat: { name: { uz: 'Suli suti (Oat)', ru: 'Овсяное молоко (Oat)', en: 'Oat Milk' }, price: 9000, cal: 90, color: '#e8dcbe', height: 45 },
    almond: { name: { uz: 'Bodom suti (Almond)', ru: 'Миндальное молоко', en: 'Almond Milk' }, price: 9000, cal: 60, color: '#ede0d4', height: 45 },
    cream: { name: { uz: '10% li Qaymoq', ru: '10% Сливки (Раф)', en: '10% Sweet Cream' }, price: 10000, cal: 180, color: '#fff1d6', height: 50 }
  },
  syrup: {
    none: { name: { uz: 'Sirop yo‘q', ru: 'Без сиропа', en: 'No syrup' }, price: 0, cal: 0, color: 'transparent' },
    caramel: { name: { uz: 'Karamel', ru: 'Карамель', en: 'Caramel' }, price: 5000, cal: 50, color: '#b45309' },
    vanilla: { name: { uz: 'Vanil', ru: 'Ваниль', en: 'Vanilla' }, price: 5000, cal: 45, color: '#d97706' },
    hazelnut: { name: { uz: 'Findiq', ru: 'Фундук', en: 'Hazelnut' }, price: 5000, cal: 50, color: '#78350f' }
  },
  topping: {
    cinnamon: { name: { uz: 'Dolchin', ru: 'Корица', en: 'Cinnamon' }, price: 0, cal: 5, icon: 'fa-mortar-pestle' },
    chocolate: { name: { uz: 'Shokolad', ru: 'Шоколад', en: 'Chocolate' }, price: 3000, cal: 30, icon: 'fa-cookie' },
    marshmallows: { name: { uz: 'Marshmallow', ru: 'Маршмеллоу', en: 'Marshmallow' }, price: 5000, cal: 40, icon: 'fa-cloud' },
    ice: { name: { uz: 'Muz', ru: 'Лед', en: 'Ice' }, price: 0, cal: 0, icon: 'fa-snowflake' }
  }
};
