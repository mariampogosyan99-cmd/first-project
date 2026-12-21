/*
 * LUAR — տեսականի (ապրանքներ)
 * ------------------------------------------------------------
 * Ապրանք ավելացնելու / փոխելու համար խմբագրեք այս ցանկը։
 *   id       — եզակի անուն (լատինատառ, առանց բացատի)
 *   category — "strawberries" (ելակներ) կամ "candies" (կոնֆետներ)
 *   status   — "available" (առկա է) կամ "preorder" (պատվերով)
 *   price    — գինը դրամով (֏)
 *   unit     — { hy, en, ru } միավորը (օր․ «հատ», «տուփ»)
 *   image    — նկարի ուղին (դրեք ձեր լուսանկարը images/products/ թղթապանակում)
 *   name / description — անունն ու նկարագրությունը երեք լեզվով
 *
 * ՈՒՇԱԴՐՈՒԹՅՈՒՆ․ բոլոր տվյալները դեռ օրինակային են։
 */
window.LUAR_PRODUCTS = [
  {
    id: "strawberry-dark",
    category: "strawberries",
    status: "available",
    price: 6500,
    unit: { hy: "6 հատ", en: "6 pcs", ru: "6 шт." },
    image: "images/products/strawberry-dark.svg",
    name: {
      hy: "Ելակ մուգ շոկոլադով",
      en: "Dark Chocolate Strawberries",
      ru: "Клубника в тёмном шоколаде"
    },
    description: {
      hy: "Թարմ ելակներ՝ թաթախված 70% մուգ բելգիական շոկոլադի մեջ և զարդարված սպիտակ շոկոլադի բարակ գծերով։",
      en: "Fresh strawberries dipped in 70% Belgian dark chocolate and finished with delicate white chocolate drizzle.",
      ru: "Свежая клубника в 70% бельгийском тёмном шоколаде с тонкими линиями белого шоколада."
    }
  },
  {
    id: "strawberry-white",
    category: "strawberries",
    status: "available",
    price: 6500,
    unit: { hy: "6 հատ", en: "6 pcs", ru: "6 шт." },
    image: "images/products/strawberry-white.svg",
    name: {
      hy: "Ելակ սպիտակ շոկոլադով",
      en: "White Chocolate Strawberries",
      ru: "Клубника в белом шоколаде"
    },
    description: {
      hy: "Քնքուշ սպիտակ շոկոլադ՝ վանիլի նրբերանգով, ազնվամորու վարդագույն զարդանախշով։",
      en: "Creamy white chocolate with a hint of vanilla and a pink raspberry drizzle.",
      ru: "Нежный белый шоколад с ноткой ванили и розовым малиновым декором."
    }
  },
  {
    id: "strawberry-nuts",
    category: "strawberries",
    status: "preorder",
    price: 7500,
    unit: { hy: "6 հատ", en: "6 pcs", ru: "6 шт." },
    image: "images/products/strawberry-nuts.svg",
    name: {
      hy: "Ելակ կաթնային շոկոլադով և ընկույզով",
      en: "Milk Chocolate & Nut Strawberries",
      ru: "Клубника в молочном шоколаде с орехами"
    },
    description: {
      hy: "Կաթնային շոկոլադ, աղացած կարամելացված նուշ և պնդուկ։ Պատրաստվում է պատվերով՝ 1 օր առաջ։",
      en: "Milk chocolate coated in crushed caramelised almonds and hazelnuts. Made to order, 1 day in advance.",
      ru: "Молочный шоколад с карамелизованным миндалём и фундуком. Под заказ за 1 день."
    }
  },
  {
    id: "strawberry-box",
    category: "strawberries",
    status: "preorder",
    price: 14000,
    unit: { hy: "12 հատ", en: "12 pcs", ru: "12 шт." },
    image: "images/products/strawberry-box.svg",
    name: {
      hy: "Նվեր տուփ «Ելակային ասորտի»",
      en: "Strawberry Assortment Gift Box",
      ru: "Подарочный набор «Клубничное ассорти»"
    },
    description: {
      hy: "12 ելակ երեք տեսակի շոկոլադով՝ էլեգանտ տուփում, ժապավենով և անհատական բացիկով։",
      en: "12 strawberries in three kinds of chocolate, in an elegant box with a ribbon and a personal card.",
      ru: "12 ягод в трёх видах шоколада в элегантной коробке с лентой и открыткой."
    }
  },
  {
    id: "candy-pistachio",
    category: "candies",
    status: "available",
    price: 900,
    unit: { hy: "1 հատ", en: "1 pc", ru: "1 шт." },
    image: "images/products/candy-pistachio.svg",
    name: {
      hy: "Պիստակով պրալինե",
      en: "Pistachio Praline",
      ru: "Фисташковое пралине"
    },
    description: {
      hy: "Մուգ շոկոլադե կեղև և նուրբ պիստակի պրալինե՝ խրթխրթան պիստակի կտորներով։",
      en: "A dark chocolate shell with smooth pistachio praline and crunchy pistachio pieces.",
      ru: "Тёмная шоколадная оболочка, нежное фисташковое пралине и хрустящие кусочки фисташки."
    }
  },
  {
    id: "candy-caramel",
    category: "candies",
    status: "available",
    price: 850,
    unit: { hy: "1 հատ", en: "1 pc", ru: "1 шт." },
    image: "images/products/candy-caramel.svg",
    name: {
      hy: "Աղի կարամել",
      en: "Salted Caramel",
      ru: "Солёная карамель"
    },
    description: {
      hy: "Կաթնային շոկոլադ՝ հոսող աղի կարամելով և ծովային աղի փաթիլներով։",
      en: "Milk chocolate filled with flowing salted caramel and topped with sea salt flakes.",
      ru: "Молочный шоколад с тягучей солёной карамелью и хлопьями морской соли."
    }
  },
  {
    id: "candy-raspberry",
    category: "candies",
    status: "preorder",
    price: 950,
    unit: { hy: "1 հատ", en: "1 pc", ru: "1 шт." },
    image: "images/products/candy-raspberry.svg",
    name: {
      hy: "Ազնվամորու գանաշ",
      en: "Raspberry Ganache",
      ru: "Малиновый ганаш"
    },
    description: {
      hy: "Ռուբի շոկոլադ և ազնվամորու թեթև թթվաշ գանաշ՝ սրտիկի զարդով։",
      en: "Ruby chocolate with a light, tangy raspberry ganache and a heart decoration.",
      ru: "Рубиновый шоколад и лёгкий кисловатый малиновый ганаш с сердечком."
    }
  },
  {
    id: "candy-box",
    category: "candies",
    status: "preorder",
    price: 12000,
    unit: { hy: "16 հատ", en: "16 pcs", ru: "16 шт." },
    image: "images/products/candy-box.svg",
    name: {
      hy: "Կոնֆետների ասորտի տուփ",
      en: "Bonbon Assortment Box",
      ru: "Набор конфет ассорти"
    },
    description: {
      hy: "16 ձեռագործ կոնֆետ՝ մեր բոլոր համերից։ Իդեալական նվեր ցանկացած առիթի համար։",
      en: "16 handmade bonbons featuring all our flavours. A perfect gift for any occasion.",
      ru: "16 конфет ручной работы всех наших вкусов. Идеальный подарок к любому поводу."
    }
  }
];
