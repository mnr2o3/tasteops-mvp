const coffees = [
  {
    id: "kenya-vamuguma",
    name: "Кения Вамугума",
    country: "Кения",
    region: "Гатунду, Киамбу",
    producer: "Кооператив Ритхо, станция Вамугума",
    process: "Мытая",
    varieties: "sl28, sl34, руиру11, батиан",
    altitude: "1700-1900 м",
    harvest: "2025",
    roastDate: "2026-05-26",
    score: "86,75",
    importer: "Перископ",
    image: "assets/kenya-vamuguma-origin.jpeg",
    images: ["assets/kenya-vamuguma-origin.jpeg", "assets/kenya-vamuguma-recipe.jpeg"],
    bouquet: [
      "малина",
      "брусника",
      "черная смородина",
      "вишня",
      "грейпфрут",
      "лимон",
      "персик",
      "сухофрукты",
      "шиповник",
      "гибискус",
    ],
    aroma: ["гибискус", "черная смородина", "цитрус", "ягодный чай"],
    finish: ["ягодный чай", "лимон", "шиповник", "легкая сухофруктовая сладость"],
    baseProfile: {
      acidity: 5,
      sweetness: 5,
      body: 3,
      bitterness: 1,
      bodyText: "гладкое",
    },
    recipes: [
      {
        id: "v60-pulse",
        method: "V60",
        name: "V60 импульсами",
        dose: "16 г",
        water: "270 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "2:30-2:40",
        note: "Предсмачивание 40 г, затем импульсы до 105 / 215 / 245 / 270 г.",
      },
      {
        id: "v60-one-pour",
        method: "V60",
        name: "V60 одним вливанием",
        dose: "16 г",
        water: "270 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "2:20-2:30",
        note: "После предсмачивания влить оставшуюся воду по спирали до 1:10.",
      },
      {
        id: "wilfa",
        method: "Wilfa",
        name: "Wilfa",
        dose: "16 г",
        water: "270 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "5:50",
        note: "Залить воду за 25 секунд, через 3 минуты провернуть воронку.",
      },
      {
        id: "aeropress",
        method: "aeropress",
        name: "Aeropress прямой",
        dose: "16 г",
        water: "230 г",
        temperature: "94°",
        grind: "EK43s 5 / EK43 5",
        time: "1:30",
        note: "Влить воду, перемешать, закрыть, не сливать до начала давления.",
      },
    ],
    story:
      "Мытая Кения со станции Вамугума: чистый ягодно-чайный профиль, высокая цитрусово-ягодная кислотность, гладкое тело и высокая сладость. Хорошо подходит для фильтра, когда гостю хочется яркий, но понятный кофе.",
    guestMetaphor: "ягодный чай с лимоном",
    offerAngle: "яркий ягодный фильтр с чайным послевкусием",
  },
  {
    id: "kenya-ruera",
    name: "Кения Руера Перископ",
    country: "Кения",
    region: "Джуджа, Киамбу",
    producer: "Руера Истейт + Перископ",
    process: "Натуральная полуаэробная",
    varieties: "sl28",
    altitude: "1577 м",
    harvest: "2025",
    roastDate: "уточнить",
    score: "86,75",
    importer: "Перископ",
    image: "assets/kenya-ruera-origin.jpg",
    images: ["assets/kenya-ruera-origin.jpg", "assets/kenya-ruera-recipe.jpg"],
    bouquet: [
      "вишневый джем",
      "барбарис",
      "крыжовник",
      "красная смородина",
      "гуава",
      "помело",
      "юдзу",
      "сидр",
      "зеленое яблоко",
      "ириска",
    ],
    aroma: ["вишневый джем", "барбарис", "красная смородина", "сидр"],
    finish: ["юдзу", "зеленое яблоко", "ириска", "винная кислотность"],
    baseProfile: {
      acidity: 4,
      sweetness: 4,
      body: 3,
      bitterness: 1,
      bodyText: "гладкое",
    },
    recipes: [
      {
        id: "ruera-v60-pulse",
        method: "V60",
        name: "V60 импульсами",
        dose: "16 г",
        water: "270 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "2:40-2:50",
        note: "Предсмачивание 45 г, затем импульсы до 105 / 210 / 240 / 270 г.",
      },
      {
        id: "ruera-v60-one-pour",
        method: "V60",
        name: "V60 одним вливанием",
        dose: "16 г",
        water: "265 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "2:30-2:40",
        note: "После предсмачивания влить оставшуюся воду по спирали до 1:10.",
      },
      {
        id: "ruera-wilfa",
        method: "Wilfa",
        name: "Wilfa",
        dose: "16 г",
        water: "265 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "5:50",
        note: "Залить воду за 25 секунд, через 3 минуты провернуть воронку.",
      },
      {
        id: "ruera-aeropress",
        method: "aeropress",
        name: "Aeropress прямой",
        dose: "16 г",
        water: "225 г",
        temperature: "94°",
        grind: "EK43s 5 / EK43 5",
        time: "1:30",
        note: "Открыть в 50 секунд, помешать и давить до 1:30.",
      },
    ],
    story:
      "Натуральная полуаэробная Кения от проекта Перископ: вишневый джем, красная смородина, цитрусы и ириска. Профиль яркий, гладкий и более ферментированный, чем классическая мытая Кения.",
    guestMetaphor: "вишневый джем и цитрусовый сидр",
    offerAngle: "сочную Кению с джемовым, винно-ягодным профилем",
  },
  {
    id: "ethiopia-shanta-golba",
    name: "Эфиопия Шанта Голба",
    country: "Эфиопия",
    region: "Сидама",
    producer: "Компания Ардент",
    process: "Натуральная",
    varieties: "местные разновидности",
    altitude: "высокая",
    harvest: "2024/25",
    roastDate: "уточнить",
    score: "87,25",
    importer: "Колибри Кофе",
    image: "assets/ethiopia-shanta-golba-origin.jpg",
    images: ["assets/ethiopia-shanta-golba-origin.jpg", "assets/ethiopia-shanta-golba-recipe.jpg"],
    bouquet: [
      "голубика",
      "виноград",
      "ирга",
      "крыжовник",
      "апельсин",
      "яблоко",
      "абрикос",
      "персик",
      "можжевельник",
      "черный чай",
    ],
    aroma: ["голубика", "виноград", "апельсин", "черный чай"],
    finish: ["черный чай", "яблочная кислотность", "персик", "можжевельник"],
    baseProfile: {
      acidity: 4,
      sweetness: 3,
      body: 2,
      bitterness: 1,
      bodyText: "шелковистое",
    },
    recipes: [
      {
        id: "golba-v60-pulse",
        method: "V60",
        name: "V60 импульсами",
        dose: "16 г",
        water: "265 г",
        temperature: "94°",
        grind: "EK43s 8.7 / EK43 6.7",
        time: "2:40-2:50",
        note: "Предсмачивание 50 г, затем импульсы до 100 / 200 / 235 / 265 г.",
      },
      {
        id: "golba-v60-one-pour",
        method: "V60",
        name: "V60 одним вливанием",
        dose: "16 г",
        water: "270 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "2:30",
        note: "После предсмачивания влить оставшуюся воду по спирали до 1:15.",
      },
      {
        id: "golba-wilfa",
        method: "Wilfa",
        name: "Wilfa",
        dose: "16 г",
        water: "270 г",
        temperature: "94°",
        grind: "EK43s 9 / EK43 7",
        time: "5:50",
        note: "Залить воду за 25 секунд, через 2:55 провернуть воронку.",
      },
      {
        id: "golba-aeropress",
        method: "aeropress",
        name: "Aeropress прямой",
        dose: "16 г",
        water: "225 г",
        temperature: "94°",
        grind: "EK43s 5 / EK43 5",
        time: "1:30",
        note: "Открыть в 55 секунд, помешать и давить до 1:30.",
      },
    ],
    story:
      "Натуральная Эфиопия из Сидамо с ягодно-фруктовым и чайным профилем: голубика, виноград, апельсин, косточковые фрукты и черный чай. Тело ниже среднего, текстура гладкая и шелковистая.",
    guestMetaphor: "ягодный компот с черным чаем и апельсином",
    offerAngle: "легкий натуральный фильтр с ягодами, фруктами и чайностью",
  },
  {
    id: "laos-bolaven",
    name: "Лаос Болавен",
    country: "Лаос",
    region: "Плато Болавен",
    producer: "Множество мелких фермеров",
    process: "Мытая",
    varieties: "катимор",
    altitude: "1000-1350 м",
    harvest: "2024/25",
    roastDate: "уточнить",
    score: "84,5",
    importer: "-",
    image: "assets/laos-bolaven-origin.jpg",
    images: ["assets/laos-bolaven-origin.jpg", "assets/laos-bolaven-recipe.jpg"],
    bouquet: [
      "желтое яблоко",
      "абрикос",
      "желтый манго",
      "лимонная цедра",
      "лемонграсс",
      "тимьян",
      "зеленый чай",
      "кешью",
      "фундук",
      "карамель",
      "ириска",
    ],
    aroma: ["лимонная цедра", "лемонграсс", "зеленый чай", "карамель"],
    finish: ["зеленый чай", "кешью", "карамель", "сливочная текстура"],
    baseProfile: {
      acidity: 3,
      sweetness: 4,
      body: 4,
      bitterness: 2,
      bodyText: "обволакивающее",
    },
    recipes: [
      {
        id: "bolaven-espresso",
        method: "эспрессо",
        name: "Стартовый эспрессо",
        dose: "17-17,5 г",
        water: "46-51 г",
        temperature: "92-93°",
        grind: "под эспрессо",
        time: "25-27 сек",
        note: "Молочные напитки можно готовить на укороченной версии рецепта: минус 2-3 г на выходе.",
      },
    ],
    story:
      "Классическая мытая обработка с плато Болавен: желтые фрукты, лимонная цедра, зеленый чай, орехи и карамель. Тело выше среднего, текстура обволакивающая, сливочная и бархатистая.",
    guestMetaphor: "желтые фрукты, зеленый чай и карамель",
    offerAngle: "мягкий, сливочный кофе с фруктами и орехово-карамельной сладостью",
  },
  {
    id: "brazil-comosim",
    name: "Бразилия Камосим",
    country: "Бразилия",
    region: "Эспириту Санту",
    producer: "Ферма Камосим",
    process: "Натуральная",
    varieties: "икату",
    altitude: "высокая",
    harvest: "2025/26",
    roastDate: "уточнить",
    score: "86",
    importer: "Колибри кофе",
    image: "assets/brazil-comosim-origin.jpg",
    images: ["assets/brazil-comosim-origin.jpg", "assets/brazil-comosim-recipe.jpg"],
    bouquet: [
      "абрикос",
      "вишня",
      "апельсин",
      "красное яблоко",
      "груша",
      "шиповник",
      "лимонад дюшес",
      "черный чай",
      "пекан",
      "грецкий орех",
      "карамель",
    ],
    aroma: ["абрикос", "вишня", "апельсин", "карамель", "черный чай"],
    finish: ["черный чай", "пекан", "грецкий орех", "карамельная сладость"],
    baseProfile: {
      acidity: 2,
      sweetness: 4,
      body: 4,
      bitterness: 2,
      bodyText: "гладкое, округлое",
    },
    recipes: [
      {
        id: "comosim-v60-pulse",
        method: "V60",
        name: "V60 импульсами",
        dose: "16,5 г",
        water: "265 г",
        temperature: "93°",
        grind: "EK43s 9 / EK43 7",
        time: "2:50-3:00",
        note: "Предсмачивание 40 г, затем импульсы до 100 / 200 / 235 / 265 г.",
      },
      {
        id: "comosim-v60-one-pour",
        method: "V60",
        name: "V60 одним вливанием",
        dose: "16,5 г",
        water: "260 г",
        temperature: "93°",
        grind: "EK43s 9 / EK43 7",
        time: "2:30-2:40",
        note: "После предсмачивания влить оставшуюся воду по спирали до 1:10.",
      },
      {
        id: "comosim-wilfa",
        method: "Wilfa",
        name: "Wilfa",
        dose: "16 г",
        water: "260 г",
        temperature: "93°",
        grind: "EK43s 9 / EK43 7",
        time: "5:50",
        note: "Залить воду за 25 секунд, через 3 минуты провернуть воронку.",
      },
      {
        id: "comosim-aeropress",
        method: "aeropress",
        name: "Aeropress прямой",
        dose: "16 г",
        water: "220 г",
        temperature: "93°",
        grind: "EK43s 5 / EK43 5",
        time: "1:30",
        note: "Открыть в 50 секунд, помешать и давить до 1:30.",
      },
    ],
    story:
      "Натуральная Бразилия с фермы Камосим: абрикос, вишня, апельсин, красное яблоко, чай, орехи и карамель. Кислотность ниже средней, сладость выше средней, вес выше среднего, текстура гладкая и округлая.",
    guestMetaphor: "абрикос, вишня и карамельный чай",
    offerAngle: "мягкий сладкий фильтр с фруктами, орехами и карамелью",
  },
  {
    id: "brazil-conilon-sidney",
    name: "Бразилия конилон Сидней да Сильва",
    country: "Бразилия",
    region: "Эспириту Санту, Афонсу-Клаудиу",
    producer: "Семья да Сильва",
    process: "Полумытая",
    varieties: "конилон: клоны 02, LB1, A1, P1, T2, 153, Verdinho",
    altitude: "500-600 м",
    harvest: "2025/26",
    roastDate: "уточнить",
    score: "уточнить",
    importer: "Колибри кофе",
    image: "assets/brazil-conilon-origin.jpg",
    images: ["assets/brazil-conilon-origin.jpg", "assets/brazil-conilon-recipe.jpg"],
    bouquet: [
      "чернослив",
      "вишня",
      "изюм",
      "ягодный джем",
      "гвоздика",
      "черный чай",
      "темный шоколад",
      "орехи",
      "доктор пеппер",
      "бурбон из хересной бочки",
    ],
    aroma: ["чернослив", "темный шоколад", "гвоздика", "черный чай"],
    finish: ["темный шоколад", "орехи", "пряность", "винная кислотность"],
    baseProfile: {
      acidity: 2,
      sweetness: 4,
      body: 4,
      bitterness: 3,
      bodyText: "бархатистое",
    },
    recipes: [
      {
        id: "conilon-v60-pulse",
        method: "V60",
        name: "V60 импульсами",
        dose: "16 г",
        water: "265 г",
        temperature: "93°",
        grind: "EK43s 8.5 / EK43 6.5",
        time: "3:30",
        note: "Конилон нужно долго и тщательно вываривать. Предсмачивание 50 г, затем импульсы до 95 / 165 / 235 / 265 г.",
      },
      {
        id: "conilon-wilfa",
        method: "Wilfa",
        name: "Wilfa",
        dose: "16 г",
        water: "270 г",
        temperature: "93°",
        grind: "EK43s 9 / EK43 7",
        time: "6:30",
        note: "Залить воду за 25 секунд, через 3:30 провернуть воронку.",
      },
      {
        id: "conilon-aeropress",
        method: "aeropress",
        name: "Aeropress обратный",
        dose: "16 г",
        water: "245 г",
        temperature: "93°",
        grind: "EK43s 5 / EK43 5",
        time: "4:00",
        note: "Обратный аэропресс: предсмачивание 50 г, перемешивания на 1:40 и 2:15, давить до 4:00.",
      },
    ],
    story:
      "Полумытый конилон из Бразилии: плотный, сладкий и пряный профиль с черносливом, вишней, темным шоколадом, орехами и чайной текстурой. Важно объяснять гостям, что это не арабика, а другой вид кофе со своим характером.",
    guestMetaphor: "темный шоколад, сухофрукты и пряная вишня",
    offerAngle: "плотный необычный кофе с шоколадом, сухофруктами и мягкой горчинкой",
  },
  {
    id: "brazil-flavio-reis",
    name: "Бразилия Флавио Рейс",
    country: "Бразилия",
    region: "Трес-Понтас, Минас-Жерайс",
    producer: "Fazenda Rancho Grande, Флавио Рейс",
    process: "TWIST F-2",
    varieties: "топазио, катуаи",
    altitude: "уточнить",
    harvest: "июнь-июль 2025",
    roastDate: "уточнить",
    score: "87,25",
    importer: "Перископ",
    image: "assets/brazil-flavio-reis-origin.jpeg",
    images: ["assets/brazil-flavio-reis-origin.jpeg", "assets/brazil-flavio-reis-recipe.jpeg"],
    bouquet: [
      "ферментированный профиль",
      "алкогольные ноты",
      "сладость",
      "плотное тело",
      "чистая ферментация",
      "солнечная сушка",
    ],
    aroma: ["ферментированный профиль", "сладость", "алкогольные ноты"],
    finish: ["алкогольные ноты", "сладкое послевкусие", "ферментированный профиль"],
    baseProfile: {
      acidity: 3,
      sweetness: 4,
      body: 4,
      bitterness: 1,
      bodyText: "плотное",
    },
    recipes: [
      {
        id: "flavio-v60-pulse",
        method: "V60",
        name: "V60 импульсами",
        dose: "16 г",
        water: "265 г",
        temperature: "93°",
        grind: "EK43s 9 / EK43 9",
        time: "1:40",
        note: "Предсмачивание 40 г. В 0:30 долить до 105 г, в 1:00 до 210 г, в 1:30 до 235 г, в 1:40 до 265 г.",
      },
      {
        id: "flavio-v60-one-pour",
        method: "V60",
        name: "V60 одно вливание",
        dose: "16 г",
        water: "270 г",
        temperature: "93°",
        grind: "EK43s 9 / EK43 9",
        time: "1:10",
        note: "Предсмачивание 40 г. В 0:30 влить до 270 г за 1:10.",
      },
      {
        id: "flavio-aeropress",
        method: "aeropress",
        name: "Aeropress прямой",
        dose: "16 г",
        water: "220 г",
        temperature: "93°",
        grind: "EK43s 5 / EK43 5",
        time: "1:25",
        note: "Влить всю воду, помешать, закрыть в 25 секунд. Не сливать то, что накапало. Настаивать до 0:55, открыть, помешать, давить до 1:25. Пробовали 16 г / 225 г по тому же времени: во вкусе появляется больше алкогольных нот.",
      },
    ],
    story:
      "Бразилия с фермы Rancho Grande в Трес-Понтас, Минас-Жерайс. Лот TWIST F-2 от Перископа: ягоды провели 168 часов в нейлоновом полотне под солнцем. Профиль строится вокруг контролируемой ферментации, сладости, плотного тела и алкогольных нот.",
    guestMetaphor: "ферментированная сладкая Бразилия с алкогольными нотами",
    offerAngle: "необычную Бразилию с плотным телом и аккуратной ферментацией",
  },
];

const state = {
  coffeeId: coffees[0].id,
  recipeId: coffees[0].recipes[0].id,
  tab: localStorage.getItem("tasteops-active-tab") || "daily",
  editingDailyId: null,
  sharedRows: [],
};

const syncConfig = {
  googleSheetsWebAppUrl: "https://script.google.com/macros/s/AKfycbxy4_pjo8erN0BrtYxxhfgA2g9YEyab_yRKdt1-0Y_gkbEmQilr44YB7b1uAm1C8KjCqg/exec",
};

const dailySlotConfig = [
  { key: "espresso", title: "Эспрессо", method: "эспрессо" },
  { key: "filter1", title: "Фильтр 1", method: "фильтр" },
  { key: "filter2", title: "Фильтр 2", method: "фильтр" },
];

const methodOrder = ["эспрессо", "batch-фильтр", "V60", "Wilfa", "aeropress"];

const elements = {
  searchInput: document.querySelector("#searchInput"),
  coffeeList: document.querySelector("#coffeeList"),
  cardSearchInput: document.querySelector("#cardSearchInput"),
  cardCoffeeList: document.querySelector("#cardCoffeeList"),
  coffeeMeta: document.querySelector("#coffeeMeta"),
  coffeeTitle: document.querySelector("#coffeeTitle"),
  regionValue: document.querySelector("#regionValue"),
  processValue: document.querySelector("#processValue"),
  altitudeValue: document.querySelector("#altitudeValue"),
  harvestValue: document.querySelector("#harvestValue"),
  descriptorRow: document.querySelector("#descriptorRow"),
  coffeeImage: document.querySelector("#coffeeImage"),
  methodSelect: document.querySelector("#methodSelect"),
  recipeSelect: document.querySelector("#recipeSelect"),
  recipeBox: document.querySelector("#recipeBox"),
  roastDateLabel: document.querySelector("#roastDateLabel"),
  acidityInput: document.querySelector("#acidityInput"),
  sweetnessInput: document.querySelector("#sweetnessInput"),
  bodyInput: document.querySelector("#bodyInput"),
  bitternessInput: document.querySelector("#bitternessInput"),
  acidityValue: document.querySelector("#acidityValue"),
  sweetnessValue: document.querySelector("#sweetnessValue"),
  bodyValue: document.querySelector("#bodyValue"),
  bitternessValue: document.querySelector("#bitternessValue"),
  baristaNote: document.querySelector("#baristaNote"),
  bouquetOutput: document.querySelector("#bouquetOutput"),
  aromaOutput: document.querySelector("#aromaOutput"),
  finishOutput: document.querySelector("#finishOutput"),
  guestOutput: document.querySelector("#guestOutput"),
  sellingOutput: document.querySelector("#sellingOutput"),
  copyGuestButton: document.querySelector("#copyGuestButton"),
  saveLogButton: document.querySelector("#saveLogButton"),
  cardCoffeeName: document.querySelector("#cardCoffeeName"),
  producerValue: document.querySelector("#producerValue"),
  factList: document.querySelector("#factList"),
  storyOutput: document.querySelector("#storyOutput"),
  imageGrid: document.querySelector("#imageGrid"),
  dailyDateLabel: document.querySelector("#dailyDateLabel"),
  dailyPointInput: document.querySelector("#dailyPointInput"),
  dailyPointOtherInput: document.querySelector("#dailyPointOtherInput"),
  dailyBaristaInput: document.querySelector("#dailyBaristaInput"),
  dailyDateInput: document.querySelector("#dailyDateInput"),
  dailySlots: document.querySelector("#dailySlots"),
  saveDailyButton: document.querySelector("#saveDailyButton"),
  syncStatus: document.querySelector("#syncStatus"),
  resetDailyButton: document.querySelector("#resetDailyButton"),
  clearDailyButton: document.querySelector("#clearDailyButton"),
  dailyLogList: document.querySelector("#dailyLogList"),
  sharedTotal: document.querySelector("#sharedTotal"),
  sharedBaristas: document.querySelector("#sharedBaristas"),
  sharedPoints: document.querySelector("#sharedPoints"),
  refreshSharedButton: document.querySelector("#refreshSharedButton"),
  sharedPointFilter: document.querySelector("#sharedPointFilter"),
  sharedBaristaFilter: document.querySelector("#sharedBaristaFilter"),
  sharedCoffeeFilter: document.querySelector("#sharedCoffeeFilter"),
  sharedDateFilter: document.querySelector("#sharedDateFilter"),
  sharedStatus: document.querySelector("#sharedStatus"),
  sharedLogList: document.querySelector("#sharedLogList"),
  lightbox: document.querySelector("#lightbox"),
  lightboxImage: document.querySelector("#lightboxImage"),
  lightboxClose: document.querySelector("#lightboxClose"),
  logCount: document.querySelector("#logCount"),
  lastPhrase: document.querySelector("#lastPhrase"),
  logList: document.querySelector("#logList"),
  clearLogButton: document.querySelector("#clearLogButton"),
};

function getCoffee() {
  return coffees.find((coffee) => coffee.id === state.coffeeId) || coffees[0];
}

function getRecipes(coffee = getCoffee()) {
  const recipes = [...coffee.recipes];
  if (!recipes.some((recipe) => recipe.method === "batch-фильтр")) {
    recipes.push({
      id: `${coffee.id}-batch-filter`,
      method: "batch-фильтр",
      name: "Batch-фильтр по факту",
      dose: "ввести",
      water: "ввести",
      temperature: "ввести",
      grind: "ввести",
      time: "ввести",
      note: "Для ежедневной записи: внесите фактические параметры batch-фильтра на точке.",
      generated: true,
    });
  }
  return recipes;
}

function getRecipe(coffee = getCoffee()) {
  const recipes = getRecipes(coffee);
  return recipes.find((recipe) => recipe.id === state.recipeId) || recipes[0];
}

function compactList(items, limit = 5) {
  return items.filter(Boolean).slice(0, limit).join(", ");
}

function intensityLabel(value, type) {
  const labels = {
    acidity: ["очень мягкая", "мягкая", "средняя", "яркая", "высокая"],
    sweetness: ["низкая", "спокойная", "средняя", "высокая", "высокая"],
    body: ["легкое", "легкое", "среднее", "округлое", "плотное"],
    bitterness: ["низкая", "низкая", "средняя", "заметная", "высокая"],
  };
  return labels[type][Number(value) - 1];
}

function acidityPhrase(value) {
  const labels = {
    1: "очень мягкая кислотность",
    2: "мягкая кислотность",
    3: "средняя кислотность",
    4: "яркая кислотность",
    5: "высокая кислотность",
  };
  return labels[Number(value)] || "сбалансированная кислотность";
}

function score() {
  return {
    acidity: Number(elements.acidityInput.value),
    sweetness: Number(elements.sweetnessInput.value),
    body: Number(elements.bodyInput.value),
    bitterness: Number(elements.bitternessInput.value),
  };
}

function setSlidersFromCoffee(coffee) {
  elements.acidityInput.value = coffee.baseProfile.acidity;
  elements.sweetnessInput.value = coffee.baseProfile.sweetness;
  elements.bodyInput.value = coffee.baseProfile.body;
  elements.bitternessInput.value = coffee.baseProfile.bitterness;
}

const descriptorFamilies = {
  berry: [
    "малина",
    "брусника",
    "черная смородина",
    "красная смородина",
    "вишня",
    "голубика",
    "виноград",
    "ирга",
    "крыжовник",
    "ягодный джем",
    "вишневый джем",
    "барбарис",
  ],
  citrus: ["грейпфрут", "лимон", "помело", "юдзу", "апельсин", "лимонная цедра", "лемонграсс"],
  fruit: ["персик", "абрикос", "яблоко", "красное яблоко", "зеленое яблоко", "желтое яблоко", "груша", "желтый манго", "гуава"],
  tea: ["гибискус", "черный чай", "зеленый чай", "сидр", "ягодный чай"],
  sweet: ["сухофрукты", "ириска", "карамель", "изюм", "чернослив"],
  nut: ["кешью", "фундук", "орехи", "пекан", "грецкий орех"],
  chocolate: ["темный шоколад"],
  spice: ["тимьян", "гвоздика", "можжевельник", "доктор пеппер", "бурбон из хересной бочки"],
};

function familyItems(coffee, family) {
  const dictionary = descriptorFamilies[family] || [];
  return coffee.bouquet.filter((item) => dictionary.includes(item));
}

function pickDescriptors(coffee, values) {
  const result = [];
  if (values.acidity >= 4) {
    result.push(...familyItems(coffee, "berry").slice(0, 3), ...familyItems(coffee, "citrus").slice(0, 2));
  }
  if (values.sweetness >= 4) {
    result.push(...familyItems(coffee, "fruit").slice(0, 3), ...familyItems(coffee, "sweet").slice(0, 3));
  }
  if (values.body >= 4) {
    result.push(...familyItems(coffee, "nut").slice(0, 2), ...familyItems(coffee, "chocolate").slice(0, 2));
  }
  if (values.body <= 3) {
    result.push(...familyItems(coffee, "tea").slice(0, 3));
  }
  if (values.bitterness >= 3) {
    result.push(...familyItems(coffee, "spice").slice(0, 3), ...familyItems(coffee, "chocolate").slice(0, 2));
  }
  if (values.bitterness <= 2) {
    result.push("чистое послевкусие");
  }

  return [...new Set(result)].filter(Boolean).concat(coffee.bouquet).slice(0, 8);
}

function buildGuestLanguage(coffee, recipe, values, descriptors) {
  const acidity = acidityPhrase(values.acidity);
  const sweetness = intensityLabel(values.sweetness, "sweetness");
  const body = intensityLabel(values.body, "body");
  const descriptorText = compactList(descriptors, 4);
  const metaphor = coffee.guestMetaphor || descriptorText;

  if (values.acidity >= 4 && values.sweetness >= 4) {
    return `${coffee.name} — ${metaphor}: ${descriptorText}. В чашке ${acidity}, ${sweetness} сладость и ${body} тело.`;
  }

  if (values.acidity <= 3 && values.body >= 4) {
    return `${coffee.name} — ${metaphor}: ${descriptorText}. Хороший вариант, если гость хочет насыщенный ${recipe.method}, но без резкой кислотности.`;
  }

  return `${coffee.name} — ${metaphor}: ${descriptorText}. В чашке ${acidity}, ${sweetness} сладость и ${body} тело.`;
}

function buildSellingPhrase(coffee, recipe, values) {
  if (values.acidity >= 4) {
    return `Если гость хочет ${coffee.offerAngle}, предложите ${coffee.name}: он выразительный, но его можно объяснить простыми вкусовыми образами.`;
  }

  if (values.body >= 4) {
    return `Если хочется более плотную чашку, попробуйте ${coffee.name} в ${recipe.name}: ${coffee.offerAngle}.`;
  }

  return `Можно предложить ${coffee.name} как понятный ${recipe.method}: ${coffee.offerAngle}.`;
}

function generate() {
  const coffee = getCoffee();
  const recipe = getRecipe(coffee);
  const values = score();
  const descriptors = pickDescriptors(coffee, values);
  const noteWords = elements.baristaNote.value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const bouquet = [...new Set([...noteWords, ...descriptors])].slice(0, 8);

  elements.acidityValue.textContent = values.acidity;
  elements.sweetnessValue.textContent = values.sweetness;
  elements.bodyValue.textContent = values.body;
  elements.bitternessValue.textContent = values.bitterness;
  elements.bouquetOutput.textContent = compactList(bouquet, 8);
  elements.aromaOutput.textContent = compactList(coffee.aroma, 5);
  elements.finishOutput.textContent = compactList(coffee.finish, 5);
  elements.guestOutput.textContent = buildGuestLanguage(coffee, recipe, values, bouquet);
  elements.sellingOutput.textContent = buildSellingPhrase(coffee, recipe, values);
}

function coffeeListMarkup(query) {
  const filtered = coffees.filter((coffee) =>
    [coffee.name, coffee.country, coffee.region, coffee.process, coffee.bouquet.join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );

  return filtered
    .map(
      (coffee) => `
        <button class="coffee-item ${coffee.id === state.coffeeId ? "is-active" : ""}" type="button" data-coffee-id="${coffee.id}">
          <strong>${coffee.name}</strong>
          <span>${coffee.country} · ${coffee.process} · ${coffee.region}</span>
          <span class="mini-tags">
            ${coffee.bouquet.slice(0, 4).map((item) => `<em>${item}</em>`).join("")}
          </span>
        </button>
      `
    )
    .join("");
}

function renderCoffeeList() {
  elements.coffeeList.innerHTML = coffeeListMarkup(elements.searchInput.value.trim().toLowerCase());
  elements.cardCoffeeList.innerHTML = coffeeListMarkup(elements.cardSearchInput.value.trim().toLowerCase());
}

function renderProfile() {
  const coffee = getCoffee();
  elements.coffeeMeta.textContent = `${coffee.country} / ${coffee.process.toLowerCase()} обработка`;
  elements.coffeeTitle.textContent = coffee.name;
  elements.regionValue.textContent = coffee.region;
  elements.processValue.textContent = coffee.process;
  elements.altitudeValue.textContent = coffee.altitude;
  elements.harvestValue.textContent = coffee.harvest;
  elements.coffeeImage.src = coffee.image;
  elements.coffeeImage.alt = `Карточка кофе ${coffee.name}`;
  elements.roastDateLabel.textContent = `обжарка: ${coffee.roastDate}`;
  elements.cardCoffeeName.textContent = coffee.name;
  elements.producerValue.textContent = coffee.producer;
  elements.storyOutput.textContent = coffee.story;
  elements.imageGrid.innerHTML = coffee.images
    .map(
      (image) => `
        <button class="zoom-image" type="button" data-image-src="${image}">
          <img src="${image}" alt="Карточка кофе ${coffee.name}">
          <span>Открыть</span>
        </button>
      `
    )
    .join("");
  elements.descriptorRow.innerHTML = coffee.bouquet
    .slice(0, 10)
    .map((item) => `<span>${item}</span>`)
    .join("");
  elements.factList.innerHTML = [
    ["Производитель", coffee.producer],
    ["Регион", coffee.region],
    ["Импортер", coffee.importer],
    ["Оценка", coffee.score],
    ["Обработка", coffee.process],
    ["Разновидность", coffee.varieties],
    ["Высота", coffee.altitude],
    ["Урожай", coffee.harvest],
  ]
    .map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`)
    .join("");
}

function renderRecipes() {
  const coffee = getCoffee();
  const recipes = getRecipes(coffee);
  const methods = [...new Set(recipes.map((recipe) => recipe.method))].sort(
    (a, b) => methodOrder.indexOf(a) - methodOrder.indexOf(b)
  );
  const activeRecipe = getRecipe(coffee);

  elements.methodSelect.innerHTML = methods
    .map((method) => `<option value="${method}" ${method === activeRecipe.method ? "selected" : ""}>${method}</option>`)
    .join("");

  const recipesForMethod = recipes.filter((recipe) => recipe.method === elements.methodSelect.value);
  if (!recipesForMethod.some((recipe) => recipe.id === state.recipeId)) {
    state.recipeId = recipesForMethod[0].id;
  }

  elements.recipeSelect.innerHTML = recipesForMethod
    .map((recipe) => `<option value="${recipe.id}" ${recipe.id === state.recipeId ? "selected" : ""}>${recipe.name}</option>`)
    .join("");

  const recipe = getRecipe(coffee);
  elements.recipeBox.innerHTML = [
    ["Доза", recipe.dose],
    ["Вода/выход", recipe.water],
    ["Температура", recipe.temperature],
    ["Время", recipe.time],
    ["Помол", recipe.grind],
    ["Комментарий", recipe.note],
  ]
    .map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function makeId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function recipesForMethod(coffee, method) {
  return getRecipes(coffee).filter((recipe) => recipe.method === method);
}

function methodOptions() {
  return methodOrder;
}

function ratingOptions() {
  return ["", "1", "2", "3", "4", "5"]
    .map((value) => `<option value="${value}">${value || "—"}</option>`)
    .join("");
}

const weightChoices = ["", "легкий", "ниже среднего", "средний", "выше среднего", "плотный"];
const textureChoices = ["", "гладкая", "округлая", "шелковистая", "обволакивающая", "бархатистая", "шершавая", "водянистая", "вяжущая", "другое"];
const balanceChoices = ["", "низкая", "ниже средней", "средняя", "выше средней", "высокая"];
const grinderChoices = ["", "EK43", "EK43s"];
const finishIntensityChoices = ["", "низкая", "ниже средней", "средняя", "выше средней", "высокая"];
const finishLengthChoices = ["", "короткая", "ниже средней", "средняя", "выше средней", "долгая"];

function weightOptions() {
  return weightChoices.map((value) => `<option value="${value}">${value || "—"}</option>`).join("");
}

function textureOptions() {
  return textureChoices.map((value) => `<option value="${value}">${value || "—"}</option>`).join("");
}

function balanceOptions() {
  return balanceChoices.map((value) => `<option value="${value}">${value || "—"}</option>`).join("");
}

function grinderOptions() {
  return grinderChoices.map((value) => `<option value="${value}">${value || "—"}</option>`).join("");
}

function finishIntensityOptions() {
  return finishIntensityChoices.map((value) => `<option value="${value}">${value || "—"}</option>`).join("");
}

function finishLengthOptions() {
  return finishLengthChoices.map((value) => `<option value="${value}">${value || "—"}</option>`).join("");
}

function isEspressoMethod(method) {
  return method === "эспрессо";
}

function hasEspressoRecipe(coffee) {
  return coffee.recipes.some((recipe) => recipe.method === "эспрессо");
}

function coffeesForDailyMethod(method) {
  if (isEspressoMethod(method)) return coffees.filter(hasEspressoRecipe);
  return coffees.filter((coffee) => !hasEspressoRecipe(coffee));
}

function defaultCoffeeForMethod(method) {
  return coffeesForDailyMethod(method)[0] || coffees[0];
}

function recipeFallback(method) {
  return {
    id: "custom",
    method,
    name: method === "фильтр" ? "фильтре" : "Своя запись",
    dose: "",
    water: "",
    temperature: "",
    grind: "",
    time: "",
    note: "",
  };
}

function batchDailyRecipe() {
  return {
    id: "batch-filter-none",
    method: "batch-фильтр",
    name: "—",
    dose: "",
    water: "",
    temperature: "",
    grind: "",
    time: "",
    note: "",
  };
}

function dailyRecipeOptions(coffee, method) {
  if (method === "batch-фильтр") return [batchDailyRecipe()];
  const recipes = recipesForMethod(coffee, method);
  return recipes.length ? recipes : [recipeFallback(method)];
}

function renderDailySlots() {
  elements.dailySlots.innerHTML = dailySlotConfig
    .map((slot) => {
      const coffee = defaultCoffeeForMethod(slot.method);
      return `
        <section class="daily-slot" data-slot="${slot.key}">
          <div class="daily-slot-head">
            <h4>${slot.title}</h4>
            <span class="slot-status">${slot.method}</span>
          </div>
          <div class="slot-grid">
            <label class="slot-field slot-wide">
              Зерно
              <select data-daily="coffee"></select>
            </label>
            <input data-daily="method" type="hidden" value="${slot.method}">
            <label class="slot-field" data-recipe-field>
              Рецепт
              <select data-daily="recipe"></select>
            </label>
            <label class="slot-field date-field">
              Дата обжарки
              <input data-daily="roastDate" type="date">
            </label>
            <label class="slot-field">
              Дозировка
              <input data-daily="dose" type="text" inputmode="decimal" autocomplete="off">
            </label>
            <label class="slot-field">
              <span data-water-label>Выход</span>
              <input data-daily="water" type="text" inputmode="decimal" autocomplete="off">
            </label>
            <label class="slot-field" data-temperature-field>
              Температура
              <input data-daily="temperature" type="text" inputmode="decimal" autocomplete="off">
            </label>
            <label class="slot-field" data-time-field>
              Время
              <input data-daily="time" type="text" inputmode="decimal" autocomplete="off">
            </label>
            <label class="slot-field" data-grinder-field>
              Кофемолка
              <select data-daily="grinder">${grinderOptions()}</select>
            </label>
            <label class="slot-field" data-grind-field>
              Помол
              <input data-daily="grind" type="text" inputmode="decimal" autocomplete="off">
            </label>
          </div>

          <div class="sensory-section">
            <h5>1. Аромат</h5>
            <label class="slot-note">
              Дескрипторы аромата
              <textarea data-daily="aroma" rows="2"></textarea>
            </label>
          </div>

          <div class="sensory-section">
            <h5>2. Букет</h5>
            <label class="slot-note">
              Дескрипторы вкуса
              <textarea data-daily="bouquet" rows="2"></textarea>
            </label>
          </div>

          <div class="sensory-section">
            <h5>3. Баланс вкуса</h5>
            <div class="slot-grid">
              <label class="slot-field">
                Сладость
                <select data-daily="sweetness">${balanceOptions()}</select>
              </label>
              <label class="slot-field">
                Кислотность
                <select data-daily="acidity">${balanceOptions()}</select>
              </label>
              <label class="slot-field">
                Горечь
                <select data-daily="bitterness">${balanceOptions()}</select>
              </label>
            </div>
          </div>

          <div class="sensory-section">
            <h5>4. Тело</h5>
            <div class="slot-grid">
              <label class="slot-field">
                Вес
                <select data-daily="weight">${weightOptions()}</select>
              </label>
              <label class="slot-field">
                Текстура
                <select data-daily="texture">${textureOptions()}</select>
              </label>
              <label class="slot-field is-hidden" data-texture-other-field>
                Своя текстура
                <input data-daily="textureOther" type="text">
              </label>
            </div>
          </div>

          <div class="sensory-section">
            <h5>5. Финиш</h5>
            <div class="slot-grid">
              <label class="slot-field">
                Интенсивность
                <select data-daily="finishIntensity">${finishIntensityOptions()}</select>
              </label>
              <label class="slot-field">
                Продолжительность
                <select data-daily="finishLength">${finishLengthOptions()}</select>
              </label>
              <label class="slot-field slot-wide">
                Дескрипторы финиша
                <input data-daily="finishDescriptors" type="text">
              </label>
            </div>
          </div>

          <label class="slot-note">
            Комментарий
            <textarea data-daily="note" rows="2" placeholder="Что получилось во вкусе, что поправить"></textarea>
          </label>
        </section>
      `;
    })
    .join("");

  elements.dailySlots.querySelectorAll(".daily-slot").forEach((slotEl) => updateDailySlot(slotEl, { clearFields: true }));
}

function getDailySlotControls(slotEl) {
  return {
    coffee: slotEl.querySelector('[data-daily="coffee"]'),
    method: slotEl.querySelector('[data-daily="method"]'),
    recipeField: slotEl.querySelector("[data-recipe-field]"),
    recipe: slotEl.querySelector('[data-daily="recipe"]'),
    roastDate: slotEl.querySelector('[data-daily="roastDate"]'),
    dose: slotEl.querySelector('[data-daily="dose"]'),
    water: slotEl.querySelector('[data-daily="water"]'),
    waterLabel: slotEl.querySelector("[data-water-label]"),
    temperatureField: slotEl.querySelector("[data-temperature-field]"),
    temperature: slotEl.querySelector('[data-daily="temperature"]'),
    timeField: slotEl.querySelector("[data-time-field]"),
    time: slotEl.querySelector('[data-daily="time"]'),
    grinderField: slotEl.querySelector("[data-grinder-field]"),
    grinder: slotEl.querySelector('[data-daily="grinder"]'),
    grindField: slotEl.querySelector("[data-grind-field]"),
    grind: slotEl.querySelector('[data-daily="grind"]'),
    aroma: slotEl.querySelector('[data-daily="aroma"]'),
    bouquet: slotEl.querySelector('[data-daily="bouquet"]'),
    acidity: slotEl.querySelector('[data-daily="acidity"]'),
    sweetness: slotEl.querySelector('[data-daily="sweetness"]'),
    weight: slotEl.querySelector('[data-daily="weight"]'),
    texture: slotEl.querySelector('[data-daily="texture"]'),
    textureOtherField: slotEl.querySelector("[data-texture-other-field]"),
    textureOther: slotEl.querySelector('[data-daily="textureOther"]'),
    bitterness: slotEl.querySelector('[data-daily="bitterness"]'),
    finishIntensity: slotEl.querySelector('[data-daily="finishIntensity"]'),
    finishLength: slotEl.querySelector('[data-daily="finishLength"]'),
    finishDescriptors: slotEl.querySelector('[data-daily="finishDescriptors"]'),
    note: slotEl.querySelector('[data-daily="note"]'),
  };
}

function updateDailySlot(slotEl, options = {}) {
  const controls = getDailySlotControls(slotEl);
  const method = controls.method.value;
  const allowedCoffees = coffeesForDailyMethod(method);
  const coffee = allowedCoffees.find((item) => item.id === controls.coffee.value) || allowedCoffees[0] || coffees[0];
  controls.coffee.innerHTML = allowedCoffees
    .map((item) => `<option value="${item.id}" ${item.id === coffee.id ? "selected" : ""}>${item.name}</option>`)
    .join("");
  controls.coffee.value = coffee.id;

  const recipes = dailyRecipeOptions(coffee, method);
  const currentRecipeId = controls.recipe.value;
  const recipeOptions = recipes.length ? recipes : [recipeFallback(method)];
  const selectedRecipe = recipeOptions.find((recipe) => recipe.id === currentRecipeId) || recipeOptions[0];

  controls.recipe.innerHTML = recipeOptions
    .map((recipe) => `<option value="${recipe.id}" ${recipe.id === selectedRecipe.id ? "selected" : ""}>${recipe.name}</option>`)
    .join("");

  controls.waterLabel.textContent = isEspressoMethod(method) ? "Выход" : "Вода";
  controls.recipeField.classList.toggle("is-hidden", !isEspressoMethod(method));
  controls.temperatureField.classList.toggle("is-hidden", !isEspressoMethod(method));
  controls.timeField.classList.toggle("is-hidden", !isEspressoMethod(method));
  controls.grinderField.classList.toggle("is-hidden", isEspressoMethod(method));
  controls.grindField.classList.toggle("is-hidden", isEspressoMethod(method));
  controls.textureOtherField.classList.toggle("is-hidden", controls.texture.value !== "другое");
  if (isEspressoMethod(method)) {
    controls.grinder.value = "";
    controls.grind.value = "";
  } else {
    controls.temperature.value = "";
    controls.time.value = "";
  }

  if (options.clearFields) {
    controls.roastDate.value = "";
    controls.dose.value = "";
    controls.water.value = "";
    controls.temperature.value = "";
    controls.time.value = "";
    controls.grinder.value = "";
    controls.grind.value = "";
    controls.aroma.value = "";
    controls.bouquet.value = "";
    controls.acidity.value = "";
    controls.sweetness.value = "";
    controls.weight.value = "";
    controls.texture.value = "";
    controls.textureOther.value = "";
    controls.bitterness.value = "";
    controls.finishIntensity.value = "";
    controls.finishLength.value = "";
    controls.finishDescriptors.value = "";
    controls.note.value = "";
    if (!isEspressoMethod(method)) {
      controls.water.value = "1,6";
    }
  }

  if (options.fillFields) {
    controls.roastDate.value = "";
    controls.dose.value = selectedRecipe.dose || "";
    controls.water.value = isEspressoMethod(method) ? selectedRecipe.water || "" : "1,6";
    controls.temperature.value = selectedRecipe.temperature || "";
    controls.time.value = selectedRecipe.time || "";
    controls.grinder.value = "";
    controls.grind.value = selectedRecipe.grind || "";
    controls.aroma.value = "";
    controls.bouquet.value = "";
    controls.acidity.value = balanceFromScore(coffee.baseProfile.acidity);
    controls.sweetness.value = balanceFromScore(coffee.baseProfile.sweetness);
    controls.weight.value = weightFromBody(coffee.baseProfile.body);
    controls.texture.value = textureFromCoffee(coffee);
    controls.textureOther.value = "";
    controls.bitterness.value = balanceFromScore(coffee.baseProfile.bitterness);
    controls.finishIntensity.value = "";
    controls.finishLength.value = "";
    controls.finishDescriptors.value = "";
    controls.note.value = selectedRecipe.note || "";
    if (isEspressoMethod(method)) {
      controls.grinder.value = "";
      controls.grind.value = "";
    } else {
      controls.temperature.value = "";
      controls.time.value = "";
      controls.water.value = "1,6";
    }
  }

  controls.textureOtherField.classList.toggle("is-hidden", controls.texture.value !== "другое");
}

function weightFromBody(value) {
  const labels = {
    1: "легкий",
    2: "ниже среднего",
    3: "средний",
    4: "выше среднего",
    5: "плотный",
  };
  return labels[value] || "";
}

function bodyFromWeight(value, fallback = 3) {
  const scores = {
    "легкий": 1,
    "ниже среднего": 2,
    "средний": 3,
    "выше среднего": 4,
    "плотный": 5,
  };
  return scores[value] || fallback;
}

function balanceFromScore(value) {
  const labels = {
    1: "низкая",
    2: "ниже средней",
    3: "средняя",
    4: "выше средней",
    5: "высокая",
  };
  return labels[Number(value)] || "";
}

function scoreFromBalance(value, fallback = 3) {
  const scores = {
    "низкая": 1,
    "ниже средней": 2,
    "средняя": 3,
    "выше средней": 4,
    "высокая": 5,
  };
  return scores[value] || Number(value) || fallback;
}

function textureFromCoffee(coffee) {
  const text = coffee.baseProfile.bodyText || "";
  return textureChoices.find((texture) => texture && text.includes(texture)) || "";
}

function dailyTexture(controls) {
  return controls.texture.value === "другое" ? controls.textureOther.value.trim() : controls.texture.value;
}

function resetDailyForm() {
  state.editingDailyId = null;
  elements.dailyDateInput.value = todayISO();
  elements.dailyDateLabel.textContent = "сегодня";
  elements.dailyPointInput.value = "";
  elements.dailyPointOtherInput.value = "";
  elements.dailyPointOtherInput.hidden = true;
  elements.dailyBaristaInput.value = "";
  elements.saveDailyButton.textContent = "Сохранить запись дня";
  renderDailySlots();
}

function getDailyPoint() {
  return elements.dailyPointInput.value === "Другая точка"
    ? elements.dailyPointOtherInput.value.trim()
    : elements.dailyPointInput.value;
}

function setDailyPoint(point) {
  const knownPoint = [...elements.dailyPointInput.options].some((option) => option.value === point && point !== "Другая точка");
  elements.dailyPointInput.value = knownPoint ? point : point ? "Другая точка" : "";
  elements.dailyPointOtherInput.value = knownPoint ? "" : point || "";
  elements.dailyPointOtherInput.hidden = elements.dailyPointInput.value !== "Другая точка";
}

function slotHasData(slot) {
  return [
    slot.roastDate,
    slot.dose,
    slot.water,
    slot.temperature,
    slot.time,
    slot.grinder,
    slot.grind,
    slot.aroma,
    slot.bouquet,
    slot.acidity,
    slot.sweetness,
    slot.weight,
    slot.texture,
    slot.bitterness,
    slot.finishIntensity,
    slot.finishLength,
    slot.finishDescriptors,
    slot.note,
  ].some((value) => String(value || "").trim());
}

function readDailyForm() {
  const slots = [...elements.dailySlots.querySelectorAll(".daily-slot")].map((slotEl) => {
    const controls = getDailySlotControls(slotEl);
    const coffee = coffees.find((item) => item.id === controls.coffee.value) || coffees[0];
    const method = controls.method.value;
    return {
      key: slotEl.dataset.slot,
      title: dailySlotConfig.find((slot) => slot.key === slotEl.dataset.slot)?.title || "Запись",
      coffeeId: coffee.id,
      coffee: coffee.name,
      method,
      recipeId: isEspressoMethod(method) ? controls.recipe.value : "",
      recipe: isEspressoMethod(method)
        ? controls.recipe.options[controls.recipe.selectedIndex]?.textContent || "Своя запись"
        : "",
      roastDate: controls.roastDate.value,
      dose: controls.dose.value,
      water: controls.water.value,
      temperature: isEspressoMethod(method) ? controls.temperature.value : "",
      time: isEspressoMethod(method) ? controls.time.value : "",
      grinder: isEspressoMethod(method) ? "" : controls.grinder.value,
      grind: isEspressoMethod(method) ? "" : controls.grind.value,
      aroma: controls.aroma.value,
      bouquet: controls.bouquet.value,
      acidity: controls.acidity.value,
      sweetness: controls.sweetness.value,
      weight: controls.weight.value,
      texture: dailyTexture(controls),
      bitterness: controls.bitterness.value,
      finishIntensity: controls.finishIntensity.value,
      finishLength: controls.finishLength.value,
      finishDescriptors: controls.finishDescriptors.value,
      note: controls.note.value,
    };
  }).filter(slotHasData);

  return {
    id: state.editingDailyId || makeId(),
    createdAt: new Date().toISOString(),
    date: elements.dailyDateInput.value || "",
    point: getDailyPoint(),
    barista: elements.dailyBaristaInput.value.trim(),
    slots,
  };
}

function validateDailyMeta() {
  if (!getDailyPoint()) return "укажите точку";
  if (!elements.dailyBaristaInput.value.trim()) return "укажите бариста";
  if (!elements.dailyDateInput.value) return "укажите дату заполнения";
  return "";
}

function numericValueIsValid(value) {
  const text = String(value || "").trim();
  if (!text) return true;
  return /[0-9]/.test(text) && !/[A-Za-zА-Яа-яЁё]/.test(text);
}

function validateDailyNumbers() {
  const fields = [
    ["dose", "дозировка"],
    ["water", "выход/вода"],
    ["temperature", "температура"],
    ["time", "время"],
    ["grind", "помол"],
  ];

  for (const slotEl of elements.dailySlots.querySelectorAll(".daily-slot")) {
    const controls = getDailySlotControls(slotEl);
    const slotTitle = dailySlotConfig.find((slot) => slot.key === slotEl.dataset.slot)?.title || "Напиток";
    for (const [key, label] of fields) {
      if (key === "grind" && isEspressoMethod(controls.method.value)) continue;
      if (!numericValueIsValid(controls[key].value)) {
        return `${slotTitle}: поле "${label}" должно быть числом`;
      }
    }
  }

  return "";
}

function getDailyEntries() {
  return JSON.parse(localStorage.getItem("tasteops-daily-log") || "[]");
}

function saveDailyEntries(entries) {
  localStorage.setItem("tasteops-daily-log", JSON.stringify(entries.slice(0, 60)));
}

function setSyncStatus(text, tone = "") {
  elements.syncStatus.textContent = text;
  elements.syncStatus.classList.toggle("is-ok", tone === "ok");
  elements.syncStatus.classList.toggle("is-error", tone === "error");
}

function remoteSyncEnabled() {
  return Boolean(syncConfig.googleSheetsWebAppUrl.trim());
}

async function syncDailyEntry(entry) {
  if (!remoteSyncEnabled()) {
    setSyncStatus("сохранено локально, Google Sheets еще не подключен");
    return;
  }

  setSyncStatus("отправляем в Google Sheets...");

  try {
    await fetch(syncConfig.googleSheetsWebAppUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        type: "daily-entry",
        app: "TasteOps MVP",
        version: "site-mvp-3-simplified-daily",
        sentAt: new Date().toISOString(),
        entry,
      }),
    });
    setSyncStatus("сохранено и отправлено в Google Sheets", "ok");
  } catch (error) {
    console.warn("Google Sheets sync failed", error);
    setSyncStatus("сохранено локально, отправка не прошла", "error");
  }
}

function setSharedStatus(text, tone = "") {
  elements.sharedStatus.textContent = text;
  elements.sharedStatus.classList.toggle("is-ok", tone === "ok");
  elements.sharedStatus.classList.toggle("is-error", tone === "error");
}

function dailyEntriesToRows(entries) {
  return entries.flatMap((entry) =>
    (entry.slots || []).map((slot) => ({
      sentAt: entry.createdAt || "",
      entryId: entry.id || "",
      date: entry.date || "",
      point: entry.point || "",
      barista: entry.barista || "",
      slot: slot.title || "",
      coffee: slot.coffee || "",
      method: slot.method || "",
      recipe: slot.recipe || "",
      roastDate: slot.roastDate || "",
      dose: slot.dose || "",
      water: slot.water || "",
      temperature: slot.temperature || "",
      time: slot.time || "",
      grinder: slot.grinder || "",
      grind: slot.grind || "",
      aroma: slot.aroma || "",
      bouquet: slot.bouquet || "",
      acidity: slot.acidity || "",
      sweetness: slot.sweetness || "",
      weight: slot.weight || "",
      texture: slot.texture || "",
      bitterness: slot.bitterness || "",
      finishIntensity: slot.finishIntensity || "",
      finishLength: slot.finishLength || "",
      finishDescriptors: slot.finishDescriptors || "",
      note: slot.note || "",
      descriptors: "",
      guest: "",
      sell: "",
    }))
  );
}

function loadSharedRowsFromRemote() {
  if (!remoteSyncEnabled()) {
    state.sharedRows = dailyEntriesToRows(getDailyEntries());
    setSharedStatus("показаны локальные записи этого устройства");
    renderSharedLog();
    return;
  }

  const callbackName = `tasteopsShared_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const script = document.createElement("script");
  const url = new URL(syncConfig.googleSheetsWebAppUrl);
  url.searchParams.set("action", "entries");
  url.searchParams.set("limit", "150");
  url.searchParams.set("callback", callbackName);

  setSharedStatus("загружаем общую базу...");

  window[callbackName] = (response) => {
    delete window[callbackName];
    script.remove();
    state.sharedRows = response?.rows || [];
    setSharedStatus("загружено из общей Google Sheets базы", "ok");
    renderSharedLog();
  };

  script.onerror = () => {
    delete window[callbackName];
    script.remove();
    state.sharedRows = [];
    setSharedStatus("общая база не ответила, попробуйте обновить позже", "error");
    renderSharedLog();
  };

  script.src = url.toString();
  document.body.appendChild(script);
}

function filterSharedRows(rows) {
  const point = elements.sharedPointFilter.value.trim().toLowerCase();
  const barista = elements.sharedBaristaFilter.value.trim().toLowerCase();
  const coffee = elements.sharedCoffeeFilter.value.trim().toLowerCase();

  return rows.filter((row) => {
    const matchesPoint = !point || String(row.point || "").toLowerCase().includes(point);
    const matchesBarista = !barista || String(row.barista || "").toLowerCase().includes(barista);
    const matchesCoffee = !coffee || String(row.coffee || "").toLowerCase().includes(coffee);
    return matchesPoint && matchesBarista && matchesCoffee;
  });
}

function slotSortValue(slotName) {
  const order = {
    "Эспрессо": 1,
    "Фильтр 1": 2,
    "Фильтр 2": 3,
  };
  return order[slotName] || 10;
}

function groupSharedRows(rows) {
  const groups = new Map();

  rows.filter(slotHasData).forEach((row) => {
    const key = row.entryId || `${row.date}|${row.point}|${row.barista}|${row.sentAt}`;
    if (!groups.has(key)) {
      groups.set(key, {
        key,
        sentAt: row.sentAt || "",
        date: row.date || "",
        point: row.point || "",
        barista: row.barista || "",
        slots: [],
      });
    }
    groups.get(key).slots.push(row);
  });

  return [...groups.values()]
    .map((group) => ({
      ...group,
      slots: group.slots.sort((a, b) => slotSortValue(a.slot) - slotSortValue(b.slot)),
    }))
    .sort((a, b) => dateRank(b.date || b.sentAt) - dateRank(a.date || a.sentAt));
}

function dateRank(value) {
  const text = String(value || "");
  if (!text) return 0;
  const parsed = Date.parse(text);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function filterSharedGroups(groups) {
  const point = elements.sharedPointFilter.value.trim().toLowerCase();
  const barista = elements.sharedBaristaFilter.value.trim().toLowerCase();
  const coffee = elements.sharedCoffeeFilter.value.trim().toLowerCase();
  const date = elements.sharedDateFilter.value;

  return groups.filter((group) => {
    const matchesPoint = !point || String(group.point || "").toLowerCase().includes(point);
    const matchesBarista = !barista || String(group.barista || "").toLowerCase().includes(barista);
    const matchesCoffee =
      !coffee || group.slots.some((slot) => String(slot.coffee || "").toLowerCase().includes(coffee));
    const matchesDate = !date || String(group.date || "").slice(0, 10) === date;
    return matchesPoint && matchesBarista && matchesCoffee && matchesDate;
  });
}

function slotSummary(slot) {
  return [
    slot.slot || "Напиток",
    slot.coffee,
    slot.method,
    slot.dose && `${slot.dose}`,
    slot.water && `${slot.water}`,
    slot.grind && `помол ${slot.grind}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

function renderSharedLog() {
  const groups = groupSharedRows(state.sharedRows);
  const visibleGroups = filterSharedGroups(groups);
  const baristas = new Set(state.sharedRows.map((row) => row.barista).filter(Boolean));
  const points = new Set(state.sharedRows.map((row) => row.point).filter(Boolean));
  elements.sharedTotal.textContent = groups.length;
  elements.sharedBaristas.textContent = baristas.size;
  elements.sharedPoints.textContent = points.size;

  elements.sharedLogList.innerHTML =
    visibleGroups.length === 0
      ? '<div class="shared-entry"><p>Записей пока нет.</p></div>'
      : visibleGroups
          .slice(0, 40)
          .map((group) => {
            const slotsSummary = group.slots.map((slot) => `<p>${escapeHtml(slotSummary(slot))}</p>`).join("");
            const slotsDetails = group.slots
              .map((slot) => {
                const methodMeta = [
                  slot.dose,
                  slot.water && `/ ${slot.water}`,
                  slot.grind && `помол ${slot.grind}`,
                  slot.grinder,
                ]
                  .filter(Boolean)
                  .join(" · ");
                const metrics = [
                  slot.temperature && `температура ${slot.temperature}`,
                  slot.time && `время ${slot.time}`,
                  slot.acidity && `кислотность ${slot.acidity}`,
                  slot.sweetness && `сладость ${slot.sweetness}`,
                  slot.weight && `вес ${slot.weight}`,
                  slot.texture && `текстура ${slot.texture}`,
                  slot.bitterness && `горечь ${slot.bitterness}`,
                ]
                  .filter(Boolean)
                  .join(" · ");
                const finish = [
                  slot.finishIntensity && `интенсивность ${slot.finishIntensity}`,
                  slot.finishLength && `продолжительность ${slot.finishLength}`,
                  slot.finishDescriptors,
                ]
                  .filter(Boolean)
                  .join(" · ");

                return `
                        <section class="shared-slot">
                          <div class="shared-slot-head">
                            <strong>${escapeHtml(slot.slot || "Напиток")}</strong>
                            <span>${escapeHtml(slot.coffee || "Зерно не указано")}</span>
                          </div>
                          <p><strong>${escapeHtml(slot.method || "способ ?")}</strong>${methodMeta ? ` · ${escapeHtml(methodMeta)}` : ""}</p>
                          ${slot.roastDate ? `<p>Обжарка: ${escapeHtml(slot.roastDate)}</p>` : ""}
                          ${slot.aroma ? `<p>Аромат: ${escapeHtml(slot.aroma)}</p>` : ""}
                          ${slot.bouquet ? `<p>Букет: ${escapeHtml(slot.bouquet)}</p>` : ""}
                          <p>${escapeHtml(metrics)}</p>
                          ${finish ? `<p>Финиш: ${escapeHtml(finish)}</p>` : ""}
                          ${slot.note ? `<p>${escapeHtml(slot.note)}</p>` : ""}
                        </section>
                      `;
              })
              .join("");

            return `
              <article class="shared-entry">
                <div class="shared-entry-head">
                  <div>
                    <time>${escapeHtml(group.date || "Дата не указана")} · ${escapeHtml(group.point || "Точка не указана")}</time>
                    <h4>Запись дня</h4>
                  </div>
                  <span>${escapeHtml(group.barista || "Бариста")}</span>
                </div>
                <div class="shared-entry-summary">
                  ${slotsSummary}
                </div>
                <button class="slot-button" type="button" data-toggle-shared>Подробнее</button>
                <div class="shared-slot-list" data-shared-details>
                  ${slotsDetails}
                </div>
              </article>
            `;
          })
          .join("");
}

function renderDailyLog() {
  const entries = getDailyEntries();
  elements.dailyLogList.innerHTML =
    entries.length === 0
      ? '<div class="daily-entry"><p>Записей пока нет.</p></div>'
      : entries
          .map((entry) => {
            const entryId = escapeHtml(entry.id || "");
            const slots = entry.slots
              .map((slot) => {
                const line = [
                  slot.coffee,
                  slot.method,
                  `${slot.dose || "дозировка ?"} / ${slot.water || "выход/вода ?"}`,
                  slot.time,
                  slot.grinder,
                  slot.weight || slot.body ? `вес: ${slot.weight || weightFromBody(Number(slot.body))}` : "",
                  slot.texture ? `текстура: ${slot.texture}` : "",
                ]
                  .filter(Boolean)
                  .join(", ");
                const finish = [
                  slot.finishIntensity && `интенсивность ${slot.finishIntensity}`,
                  slot.finishLength && `продолжительность ${slot.finishLength}`,
                  slot.finishDescriptors,
                ]
                  .filter(Boolean)
                  .join(" · ");

                return `
                        <li>
                          <strong>${escapeHtml(slot.title || "Напиток")}:</strong> ${escapeHtml(line)}
                          ${slot.aroma ? `<span>Аромат: ${escapeHtml(slot.aroma)}</span>` : ""}
                          ${slot.bouquet ? `<span>Букет: ${escapeHtml(slot.bouquet)}</span>` : ""}
                          ${finish ? `<span>Финиш: ${escapeHtml(finish)}</span>` : ""}
                        </li>
                      `;
              })
              .join("");

            return `
              <article class="daily-entry">
                <time>${escapeHtml(entry.date || "Дата не указана")}</time>
                <h4>${escapeHtml(entry.point || "Точка не указана")} · ${escapeHtml(entry.barista || "Бариста")}</h4>
                <ul>
                  ${slots}
                </ul>
                <div class="entry-actions">
                  <button class="slot-button" type="button" data-edit-daily="${entryId}">Редактировать</button>
                  <button class="slot-button" type="button" data-delete-daily="${entryId}">Удалить</button>
                </div>
              </article>
            `;
          })
          .join("");
}

function applyDailyEntry(entry) {
  state.editingDailyId = entry.id;
  elements.dailyDateInput.value = entry.date;
  setDailyPoint(entry.point);
  elements.dailyBaristaInput.value = entry.barista;
  elements.saveDailyButton.textContent = "Сохранить изменения";

  entry.slots.forEach((slot) => {
    const slotEl = elements.dailySlots.querySelector(`[data-slot="${slot.key}"]`);
    if (!slotEl) return;
    const controls = getDailySlotControls(slotEl);
    controls.coffee.value = slot.coffeeId;
    controls.method.value = isEspressoMethod(slot.method) ? "эспрессо" : "фильтр";
    updateDailySlot(slotEl, { fillFields: false });
    if (isEspressoMethod(controls.method.value)) {
      controls.recipe.value = slot.recipeId;
    }
    controls.roastDate.value = slot.roastDate || "";
    controls.dose.value = slot.dose;
    controls.water.value = slot.water;
    controls.temperature.value = slot.temperature;
    controls.time.value = slot.time;
    controls.grinder.value = slot.grinder || "";
    controls.grind.value = isEspressoMethod(controls.method.value) ? "" : slot.grind;
    controls.aroma.value = slot.aroma || "";
    controls.bouquet.value = slot.bouquet || "";
    controls.acidity.value = balanceChoices.includes(slot.acidity) ? slot.acidity : balanceFromScore(slot.acidity);
    controls.sweetness.value = balanceChoices.includes(slot.sweetness) ? slot.sweetness : balanceFromScore(slot.sweetness);
    controls.weight.value = slot.weight || (slot.body ? weightFromBody(Number(slot.body)) : "");
    if (textureChoices.includes(slot.texture)) {
      controls.texture.value = slot.texture || "";
      controls.textureOther.value = "";
    } else {
      controls.texture.value = slot.texture ? "другое" : "";
      controls.textureOther.value = slot.texture || "";
    }
    controls.textureOtherField.classList.toggle("is-hidden", controls.texture.value !== "другое");
    controls.bitterness.value = balanceChoices.includes(slot.bitterness) ? slot.bitterness : balanceFromScore(slot.bitterness);
    controls.finishIntensity.value = slot.finishIntensity || "";
    controls.finishLength.value = slot.finishLength || "";
    controls.finishDescriptors.value = slot.finishDescriptors || "";
    controls.note.value = slot.note;
  });
}

function renderLog() {
  const log = JSON.parse(localStorage.getItem("tasteops-log") || "[]");
  elements.logCount.textContent = log.length;
  elements.lastPhrase.textContent = log[0]?.phrase || "Пока нет записей";
  elements.logList.innerHTML =
    log.length === 0
      ? '<div class="log-entry"><p>Записей пока нет.</p></div>'
      : log
          .map(
            (entry) => `
              <article class="log-entry">
                <time>${escapeHtml(entry.date || "")}</time>
                <p><strong>${escapeHtml(entry.coffee || "")}</strong> · ${escapeHtml(entry.recipe || "")}</p>
                <p>${escapeHtml(entry.phrase || "")}</p>
              </article>
            `
          )
          .join("");
}

function renderTabs() {
  document.body.dataset.activeTab = state.tab;
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === state.tab);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `${state.tab}Panel`);
  });
}

function renderAll() {
  renderCoffeeList();
  renderProfile();
  renderRecipes();
  generate();
  renderLog();
  renderDailyLog();
  renderSharedLog();
  renderTabs();
}

function selectCoffee(coffeeId) {
  state.coffeeId = coffeeId;
  const coffee = getCoffee();
  state.recipeId = getRecipes(coffee)[0].id;
  setSlidersFromCoffee(coffee);
  elements.baristaNote.value = "";
  renderAll();
}

elements.searchInput.addEventListener("input", renderCoffeeList);
elements.cardSearchInput.addEventListener("input", renderCoffeeList);

elements.coffeeList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-coffee-id]");
  if (!button) return;
  selectCoffee(button.dataset.coffeeId);
});

elements.cardCoffeeList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-coffee-id]");
  if (!button) return;
  selectCoffee(button.dataset.coffeeId);
});

elements.methodSelect.addEventListener("change", () => {
  const coffee = getCoffee();
  const recipe = coffee.recipes.find((item) => item.method === elements.methodSelect.value);
  state.recipeId = recipe.id;
  renderRecipes();
  generate();
});

elements.recipeSelect.addEventListener("change", () => {
  state.recipeId = elements.recipeSelect.value;
  renderRecipes();
  generate();
});

[
  elements.acidityInput,
  elements.sweetnessInput,
  elements.bodyInput,
  elements.bitternessInput,
  elements.baristaNote,
].forEach((input) => input.addEventListener("input", generate));

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.tab = tab.dataset.tab;
    localStorage.setItem("tasteops-active-tab", state.tab);
    renderTabs();
    if (state.tab === "shared") {
      loadSharedRowsFromRemote();
    }
  });
});

elements.imageGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-image-src]");
  if (!button) return;
  const image = button.dataset.imageSrc;
  elements.lightboxImage.src = image;
  elements.lightboxImage.alt = button.querySelector("img")?.alt || "Карточка кофе";
  elements.lightbox.classList.add("is-open");
  elements.lightbox.setAttribute("aria-hidden", "false");
});

elements.lightboxClose.addEventListener("click", () => {
  elements.lightbox.classList.remove("is-open");
  elements.lightbox.setAttribute("aria-hidden", "true");
  elements.lightboxImage.src = "";
});

elements.lightbox.addEventListener("click", (event) => {
  if (event.target === elements.lightbox) {
    elements.lightboxClose.click();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && elements.lightbox.classList.contains("is-open")) {
    elements.lightboxClose.click();
  }
});

elements.dailySlots.addEventListener("change", (event) => {
  const slotEl = event.target.closest(".daily-slot");
  if (!slotEl) return;
  if (event.target.matches('[data-daily="coffee"], [data-daily="method"], [data-daily="recipe"]')) {
    updateDailySlot(slotEl, { clearFields: event.target.matches('[data-daily="coffee"], [data-daily="method"]') });
    return;
  }
  if (event.target.matches('[data-daily="texture"]')) {
    const controls = getDailySlotControls(slotEl);
    controls.textureOtherField.classList.toggle("is-hidden", controls.texture.value !== "другое");
    if (controls.texture.value !== "другое") controls.textureOther.value = "";
  }
});

elements.dailySlots.addEventListener("input", (event) => {
  const slotEl = event.target.closest(".daily-slot");
  if (!slotEl) return;
});

elements.dailyPointInput.addEventListener("change", () => {
  const showOther = elements.dailyPointInput.value === "Другая точка";
  elements.dailyPointOtherInput.hidden = !showOther;
  if (!showOther) elements.dailyPointOtherInput.value = "";
});

elements.saveDailyButton.addEventListener("click", async () => {
  const metaError = validateDailyMeta();
  if (metaError) {
    setSyncStatus(metaError, "error");
    return;
  }
  const numericError = validateDailyNumbers();
  if (numericError) {
    setSyncStatus(numericError, "error");
    return;
  }
  const entry = readDailyForm();
  if (!entry.slots.length) {
    setSyncStatus("заполните хотя бы один напиток", "error");
    return;
  }
  const entries = getDailyEntries();
  const nextEntries = state.editingDailyId
    ? entries.map((item) => (item.id === state.editingDailyId ? entry : item))
    : [entry, ...entries];
  saveDailyEntries(nextEntries);
  resetDailyForm();
  renderDailyLog();
  state.sharedRows = remoteSyncEnabled() ? [] : dailyEntriesToRows(getDailyEntries());
  renderSharedLog();
  await syncDailyEntry(entry);
});

elements.resetDailyButton.addEventListener("click", resetDailyForm);

elements.clearDailyButton.addEventListener("click", () => {
  localStorage.removeItem("tasteops-daily-log");
  resetDailyForm();
  renderDailyLog();
  state.sharedRows = [];
  renderSharedLog();
});

elements.refreshSharedButton.addEventListener("click", loadSharedRowsFromRemote);

[
  elements.sharedPointFilter,
  elements.sharedBaristaFilter,
  elements.sharedCoffeeFilter,
  elements.sharedDateFilter,
].forEach((input) => input.addEventListener("input", renderSharedLog));

elements.sharedLogList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-toggle-shared]");
  if (!button) return;
  const entry = button.closest(".shared-entry");
  const details = entry?.querySelector("[data-shared-details]");
  if (!details) return;
  const isOpen = details.classList.toggle("is-open");
  button.textContent = isOpen ? "Свернуть" : "Подробнее";
});

elements.dailyLogList.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-daily]");
  const deleteButton = event.target.closest("[data-delete-daily]");
  const entries = getDailyEntries();

  if (editButton) {
    const entry = entries.find((item) => item.id === editButton.dataset.editDaily);
    if (!entry) return;
    state.tab = "daily";
    renderTabs();
    applyDailyEntry(entry);
  }

  if (deleteButton) {
    saveDailyEntries(entries.filter((item) => item.id !== deleteButton.dataset.deleteDaily));
    renderDailyLog();
  }
});

elements.copyGuestButton.addEventListener("click", async () => {
  const text = `${elements.guestOutput.textContent}\n\n${elements.sellingOutput.textContent}`;
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const fallback = document.createElement("textarea");
  fallback.value = text;
  document.body.appendChild(fallback);
  fallback.select();
  document.execCommand("copy");
  fallback.remove();
});

elements.saveLogButton.addEventListener("click", () => {
  const coffee = getCoffee();
  const recipe = getRecipe(coffee);
  const log = JSON.parse(localStorage.getItem("tasteops-log") || "[]");
  log.unshift({
    date: new Date().toLocaleString("ru-RU"),
    coffee: coffee.name,
    recipe: recipe.name,
    phrase: elements.sellingOutput.textContent,
  });
  localStorage.setItem("tasteops-log", JSON.stringify(log.slice(0, 30)));
  state.tab = "pilot";
  renderAll();
});

elements.clearLogButton.addEventListener("click", () => {
  localStorage.removeItem("tasteops-log");
  renderLog();
});

elements.dailyDateInput.value = todayISO();
elements.dailyDateLabel.textContent = "сегодня";
renderDailySlots();
state.sharedRows = remoteSyncEnabled() ? [] : dailyEntriesToRows(getDailyEntries());
renderAll();
if (state.tab === "shared") {
  loadSharedRowsFromRemote();
}
