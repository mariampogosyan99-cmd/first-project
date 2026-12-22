/*
 * LUAR — տեսականի (ապրանքներ)
 * ------------------------------------------------------------
 * Ապրանք ավելացնելու / փոխելու համար խմբագրեք այս ցանկը։
 *   id       — եզակի անուն (լատինատառ, առանց բացատի)
 *   category — "strawberries" (ելակներ), "candies" (կոնֆետներ), "madeleines" (մադլեններ)
 *              կամ մի քանիսը միասին՝ ["madeleines", "strawberries"]
 *   status   — "available" (առկա է) կամ "preorder" (պատվերով)
 *   price    — գինը դրամով (֏)
 *   unit     — { hy, en, ru } միավորը (օր․ «հատ», «տուփ»)
 *   images   — նկարների ցանկ (2 կամ ավելի)։ Առաջինը երևում է քարտի վրա,
 *              մնացածը՝ կրկնակի սեղմելիս բացվող պատուհանում։
 *   name / description — անունն ու նկարագրությունը երեք լեզվով
 *
 * ՈՒՇԱԴՐՈՒԹՅՈՒՆ․ գները, միավորներն ու կարգավիճակները դեռ օրինակային են։
 */
window.LUAR_PRODUCTS = [
  /* ---------------- Շոկոլադապատ ելակներ ---------------- */
  {
    id: "strawberry-trio",
    category: "strawberries",
    status: "available",
    price: 4500,
    unit: { hy: "3 հատ", en: "3 pcs", ru: "3 шт." },
    images: ["images/products/strawberry-trio-1.jpg", "images/products/strawberry-trio-2.jpg"],
    name: {
      hy: "Ելակների տրիո",
      en: "Strawberry Trio",
      ru: "Клубничное трио"
    },
    description: {
      hy: "Երեք ելակ՝ կաթնային շոկոլադ նշի թերթիկներով, սպիտակ շոկոլադ նուրբ գծերով և կաթնային շոկոլադ ոսկե վրձնահարվածներով։",
      en: "Three strawberries: milk chocolate with almond flakes, white chocolate with fine drizzle, and milk chocolate with gold brushstrokes.",
      ru: "Три ягоды: молочный шоколад с миндальными лепестками, белый шоколад с тонкими линиями и молочный шоколад с золотыми мазками."
    }
  },
  {
    id: "strawberry-bears",
    category: "strawberries",
    status: "preorder",
    price: 9000,
    unit: { hy: "9 հատ", en: "9 pcs", ru: "9 шт." },
    images: ["images/products/strawberry-bears-1.jpg", "images/products/strawberry-bears-2.jpg"],
    name: {
      hy: "«Արջուկներ»",
      en: "Teddy Bear Strawberries",
      ru: "«Мишки»"
    },
    description: {
      hy: "Կաթնային շոկոլադով ելակներ՝ արջուկի դեմքով․ շոկոլադե ականջներ և սպիտակ շոկոլադե դնչիկ։ Սիրված նվեր փոքրերի համար։",
      en: "Milk chocolate strawberries decorated as teddy bears with chocolate ears and a white chocolate muzzle. A favourite gift for kids.",
      ru: "Клубника в молочном шоколаде в виде мишек — шоколадные ушки и мордочка из белого шоколада. Любимый подарок для детей."
    }
  },
  {
    id: "strawberry-white",
    category: "strawberries",
    status: "available",
    price: 10000,
    unit: { hy: "10 հատ", en: "10 pcs", ru: "10 шт." },
    images: ["images/products/strawberry-white-1.jpg", "images/products/strawberry-white-2.jpg"],
    name: {
      hy: "Սպիտակ շոկոլադե ասորտի",
      en: "White Chocolate Assortment",
      ru: "Ассорти в белом шоколаде"
    },
    description: {
      hy: "Ելակներ սպիտակ շոկոլադով՝ կոկոսի փաթիլներով, նշով, պնդուկով, պիստակով, չորացրած ազնվամորով և խրթխրթան գնդիկներով։ Թափանցիկ տուփում՝ ժապավենով։",
      en: "Strawberries in white chocolate with coconut, almond, hazelnut, pistachio, freeze-dried raspberry and crispy pearls. In a clear box with a ribbon.",
      ru: "Клубника в белом шоколаде с кокосом, миндалём, фундуком, фисташкой, сублимированной малиной и хрустящими шариками. В прозрачной коробке с лентой."
    }
  },
  {
    id: "strawberry-milk",
    category: "strawberries",
    status: "available",
    price: 9500,
    unit: { hy: "9 հատ", en: "9 pcs", ru: "9 шт." },
    images: ["images/products/strawberry-milk-1.jpg", "images/products/strawberry-milk-2.jpg"],
    name: {
      hy: "Կաթնային ասորտի",
      en: "Milk Chocolate Assortment",
      ru: "Ассорти в молочном шоколаде"
    },
    description: {
      hy: "Ելակներ կաթնային շոկոլադով՝ նուշ, պիստակ, կոկոս, շոկոլադե գնդիկներ, ոսկե սրտիկներ և թարմ ելակի կտորներ։",
      en: "Strawberries in milk chocolate with almond, pistachio, coconut, chocolate pearls, golden hearts and fresh strawberry halves.",
      ru: "Клубника в молочном шоколаде с миндалём, фисташкой, кокосом, шоколадными шариками, золотыми сердечками и половинками свежей клубники."
    }
  },
  {
    id: "strawberry-mix",
    category: "strawberries",
    status: "preorder",
    price: 12000,
    unit: { hy: "12 հատ", en: "12 pcs", ru: "12 шт." },
    images: ["images/products/strawberry-mix-1.jpg", "images/products/strawberry-mix-2.jpg"],
    name: {
      hy: "Mix տուփ",
      en: "Mix Box",
      ru: "Микс-бокс"
    },
    description: {
      hy: "Սպիտակ և կաթնային շոկոլադ՝ պիստակ, նուշ, շոկոլադե փշրանք, կարմիր սրտիկներ և կարամելով-գետնանուշով բատոնչիկի կտորներ։",
      en: "White and milk chocolate with pistachio, almond, chocolate chips, red hearts and pieces of caramel-peanut bar.",
      ru: "Белый и молочный шоколад с фисташкой, миндалём, шоколадной крошкой, красными сердечками и кусочками батончика с карамелью и арахисом."
    }
  },

  /* ---------------- Ձեռագործ կոնֆետներ ---------------- */
  {
    id: "candy-assorted",
    category: "candies",
    status: "available",
    price: 4200,
    unit: { hy: "6 հատ", en: "6 pcs", ru: "6 шт." },
    images: ["images/products/candy-assorted-1.jpg", "images/products/candy-assorted-2.jpg"],
    name: {
      hy: "Կոնֆետների ասորտի",
      en: "Bonbon Assortment",
      ru: "Ассорти конфет"
    },
    description: {
      hy: "Սրտիկներ և գմբեթներ՝ կաթնային, սպիտակ և պիստակի շոկոլադից, լցված պիստակով և զարդարված ոսկեթերթով։",
      en: "Hearts and domes in milk, white and pistachio chocolate, filled with pistachio and finished with gold leaf.",
      ru: "Сердечки и купола из молочного, белого и фисташкового шоколада с фисташковой начинкой и сусальным золотом."
    }
  },
  {
    id: "candy-hearts",
    category: "candies",
    status: "preorder",
    price: 3500,
    unit: { hy: "5 հատ", en: "5 pcs", ru: "5 шт." },
    images: ["images/products/candy-hearts-1.jpg", "images/products/candy-hearts-2.jpg"],
    name: {
      hy: "Սպիտակ սրտիկներ",
      en: "White Chocolate Hearts",
      ru: "Белые сердечки"
    },
    description: {
      hy: "Սպիտակ շոկոլադե սրտիկ-կոնֆետներ ոսկեթերթով՝ նրբագեղ սպիտակ տուփում, ժապավենով։",
      en: "White chocolate heart bonbons with gold leaf, in an elegant white box tied with a ribbon.",
      ru: "Конфеты-сердечки из белого шоколада с сусальным золотом в элегантной белой коробке с лентой."
    }
  },

  /* ---------------- Ֆրանսիական մադլեններ ---------------- */
  {
    id: "madeleine-classic",
    category: "madeleines",
    status: "available",
    price: 6000,
    unit: { hy: "12 հատ", en: "12 pcs", ru: "12 шт." },
    images: [
      "images/products/madeleine-classic-1.jpg",
      "images/products/madeleine-classic-2.jpg",
      "images/products/madeleine-classic-3.jpg"
    ],
    name: {
      hy: "Դասական մադլեններ",
      en: "Classic Madeleines",
      ru: "Классические мадлен"
    },
    description: {
      hy: "Փափուկ ֆրանսիական մադլեններ՝ ծածկված կաթնային և սպիտակ շոկոլադով և զարդարված ոսկեթերթով։",
      en: "Soft French madeleines coated in milk and white chocolate and decorated with gold leaf.",
      ru: "Нежные французские мадлен в молочном и белом шоколаде, украшенные сусальным золотом."
    }
  },
  {
    id: "madeleine-pistachio",
    category: "madeleines",
    status: "preorder",
    price: 6500,
    unit: { hy: "12 հատ", en: "12 pcs", ru: "12 шт." },
    images: ["images/products/madeleine-pistachio-1.jpg", "images/products/madeleine-pistachio-2.jpg"],
    name: {
      hy: "Պիստակ-ազնվամորի մադլեններ",
      en: "Pistachio & Raspberry Madeleines",
      ru: "Мадлен фисташка-малина"
    },
    description: {
      hy: "Մադլեններ պիստակագույն և վարդագույն շոկոլադով՝ աղացած պիստակով և չորացրած ազնվամորու կտորներով։",
      en: "Madeleines in pistachio-green and pink chocolate with crushed pistachio and freeze-dried raspberry pieces.",
      ru: "Мадлен в фисташковом и розовом шоколаде с дроблёной фисташкой и кусочками сублимированной малины."
    }
  },

  /* ---------------- Հավաքածու (ելակներ + մադլեններ) ---------------- */
  {
    id: "set-madeleine-strawberry",
    category: ["madeleines", "strawberries"],
    status: "preorder",
    price: 15000,
    unit: { hy: "1 հավաքածու", en: "1 set", ru: "1 набор" },
    images: ["images/products/set-madeleine-strawberry-1.jpg", "images/products/set-madeleine-strawberry-2.jpg"],
    name: {
      hy: "Մադլեն ելակ հավաքածու",
      en: "Madeleine & Strawberry Set",
      ru: "Набор мадлен и клубники"
    },
    description: {
      hy: "Մադլեններ և շոկոլադապատ ելակներ մեկ հավաքածուում՝ միջոցառումների, հյուրասիրության և մեծ նվերների համար։",
      en: "Madeleines and chocolate-covered strawberries in one set — for events, celebrations and generous gifts.",
      ru: "Мадлен и клубника в шоколаде в одном наборе — для мероприятий, праздников и больших подарков."
    }
  }
];
