export type ProductVariant = {
  type: "Ounce" | "Quarter Pound" | "Half Pound" | "Pound" | "Clone" | "Seeds (5-pack)" | "Seeds (10-pack)"
  price: number
  available: number
}

export type Product = {
  id: number
  name: string
  description: string
  images: string[]
  quantityAvailable: number
  variants: ProductVariant[]
}

// Function to generate varied prices within ranges
function generatePrice(min: number, max: number, productId: number, variantIndex: number): number {
  // Use product ID and variant index to create consistent but varied pricing
  const seed = (productId * 7 + variantIndex * 3) % 100
  const range = max - min
  const variation = (seed / 100) * range
  return Math.round(min + variation)
}

// Generate variants for each product with varied pricing
function createVariants(productId: number): ProductVariant[] {
  return [
    { type: "Ounce", price: generatePrice(180, 235, productId, 0), available: Math.floor(Math.random() * 15) + 10 },
    {
      type: "Quarter Pound",
      price: generatePrice(550, 610, productId, 1),
      available: Math.floor(Math.random() * 10) + 5,
    },
    { type: "Half Pound", price: generatePrice(650, 780, productId, 2), available: Math.floor(Math.random() * 8) + 3 },
    { type: "Pound", price: generatePrice(950, 1300, productId, 3), available: Math.floor(Math.random() * 3) + 1 },
    { type: "Clone", price: generatePrice(15, 25, productId, 4), available: Math.floor(Math.random() * 15) + 5 },
    {
      type: "Seeds (5-pack)",
      price: generatePrice(70, 120, productId, 5),
      available: Math.floor(Math.random() * 10) + 3,
    },
    {
      type: "Seeds (10-pack)",
      price: generatePrice(130, 220, productId, 6),
      available: Math.floor(Math.random() * 8) + 2,
    },
  ]
}

export const products: Product[] = [
  {
    id: 1,
    name: "Apple Tartz",
    description:
      "Apple Tartz is a hybrid that is a cross between Runtz and Apple Fritter. Apple Tartz tastes like tart sour apple and creamy berry gas with a hint of cinnamon spice.\n\nApple Tartz has euphoric effects that are relaxing and balanced. It's a great option for both chill evenings and a morning smoke sesh.\n\nThe most abundant terpene in Apple Tartz is myrcene followed by pinene and limonene\n\nAvailable in: Maine, Massachusetts, Pennsylvania, Michigan, New Mexico, Nevada, Illinois, and Maryland",
    images: ["/strains/Apple-Tartz.jpg"],
    quantityAvailable: 45,
    variants: createVariants(1),
  },
  {
    id: 2,
    name: "Black Diamond OG",
    description:
      "For the expert smoker and a favorite of many suffering veterans. These gem-shaped buds are beauties to look at with lime green colas, sprinkles of purple, and coats of trichomes.\n\nIt's a smoker's delight with a taste of sweet berry and a hint of pepper on the exhale. Great for a lazy Sunday around the house.",
    images: ["/strains/BlackDiamondOG-strn.jpg"],
    quantityAvailable: 38,
    variants: createVariants(2),
  },
  {
    id: 3,
    name: "Black Ice",
    description:
      "Lineage: Black Domina x White Widow cross\n\nIndica dominant hybrid\n\nAroma/Flavors: Citrus, Diesel, Vanilla, woody and earthy taste, and minty fruit aroma.\n\nEffects: associated with sedative, sleepy, and relaxing effects.\n\nAilments: potentially beneficial for pain and insomnia\n\nTerpenes: caryophyllene, myrcene, limonene\n\nEffects: arousal and pain relief\n\nAvailable in: Maryland",
    images: ["/strains/BlackIce.webp"],
    quantityAvailable: 42,
    variants: createVariants(3),
  },
  {
    id: 4,
    name: "Blue Dream",
    description: "A popular sativa-dominant hybrid with sweet berry flavors.",
    images: ["/strains/BlueDream.png"],
    quantityAvailable: 55,
    variants: createVariants(4),
  },
  {
    id: 5,
    name: "Butterscotch Indica",
    description: "A sweet indica strain with butterscotch flavors and calming effects.",
    images: ["/strains/Butterscotch-indica.png"],
    quantityAvailable: 35,
    variants: createVariants(5),
  },
  {
    id: 6,
    name: "Cadillac Rainbows",
    description: "A colorful strain with fruity flavors and uplifting effects.",
    images: ["/strains/Cadillac-Rainbows.png"],
    quantityAvailable: 40,
    variants: createVariants(6),
  },
  {
    id: 7,
    name: "Calicotoure",
    description: "A premium California strain with complex terpene profiles.",
    images: ["/strains/calicotoure.webp"],
    quantityAvailable: 30,
    variants: createVariants(7),
  },
  {
    id: 8,
    name: "Chemistry",
    description: "A potent strain with unique chemical-like aroma and strong effects.",
    images: ["/strains/Chemistry.png"],
    quantityAvailable: 33,
    variants: createVariants(8),
  },
  {
    id: 9,
    name: "Cherry Pie",
    description: "A sweet strain with cherry flavors and balanced hybrid effects.",
    images: ["/strains/Cherry-Pie-strn.jpg"],
    quantityAvailable: 48,
    variants: createVariants(9),
  },
  {
    id: 10,
    name: "Dread Bread",
    description:
      "Dreadbread is a hybrid made from a genetic cross between Vintage Afghani and Colombian Mangobiche. This cross typically has the flavors of sage, mango, and tree fruit.\n\nDreadbread typically has effects that make you feel focused, creative, and energetic. Dreadbread may also help when dealing with symptoms associated with stress, depression, and fatigue.\n\nThe dominant terpene of this cannabis strain is terpinolene followed by pinene and myrcene\n\nAvailable in: Maine, Illinois, and Maryland.",
    images: ["/strains/dreadbread.png"],
    quantityAvailable: 36,
    variants: createVariants(10),
  },
  {
    id: 11,
    name: "Garlic Juice",
    description: "A pungent strain with garlic-like aroma and potent effects.",
    images: ["/strains/GarlicJuice.webp"],
    quantityAvailable: 28,
    variants: createVariants(11),
  },
  {
    id: 12,
    name: "Hash Burger",
    description: "A savory strain with hash-like flavors and strong indica effects.",
    images: ["/strains/HashBurger.jpg"],
    quantityAvailable: 32,
    variants: createVariants(12),
  },
  {
    id: 13,
    name: "Kush Mints",
    description: "A refreshing strain combining kush genetics with minty flavors.",
    images: ["/strains/Kush-Mints.jpg"],
    quantityAvailable: 44,
    variants: createVariants(13),
  },
  {
    id: 14,
    name: "LA Kushcake",
    description: "A dessert-like strain with sweet cake flavors and relaxing effects.",
    images: ["/strains/lakushcake.jpg"],
    quantityAvailable: 39,
    variants: createVariants(14),
  },
  {
    id: 15,
    name: "Lemon Vuitton",
    description: "A luxury strain with citrus flavors and uplifting sativa effects.",
    images: ["/strains/Lemon-Vuitton.jpg"],
    quantityAvailable: 41,
    variants: createVariants(15),
  },
  {
    id: 16,
    name: "Mother's Milk",
    description:
      "Mothers Milk is a cross between the strains Nepali OG and Appalachia, and is a Sativa-dominant hybrid weed strain. This cannabis strain smells of powdered milk and delicate, earthy terpenes, and is layered in a beautiful coat of sparkling trichomes. Mother's Milk strain is sweet and smooth, and tastes of vanilla, honey, and butter.\n\nMother's Milk strain may produce tranquil sedation effects that are also heady and functional, making this cannabis strain a great choice for either activity or relaxation.",
    images: ["/strains/Mothers-Milk.png"],
    quantityAvailable: 37,
    variants: createVariants(16),
  },
  {
    id: 17,
    name: "Mule Fuel",
    description:
      "Sit back and relax with this sedating strain. Mule Fuel delivers a pleasant body buzz, alleviating tension and stress. It provides rest and rejuvenation. Mule Fuel has an impressive fuel-like tangy flavor that lasts upon exhale.\n\nIndica Hybrid\n\nTerpenes: Beta Myrcene, Alpha Pinene, Beta Pinene, Limonene, Alpha Humulene, Fenchol, Cis Nerolidol, Beta Caryophyllene\n\nLineage: GMO X Mendo Montage\n\nAroma/Flavors: Pungent Diesel, Fruity\n\nAilments: Stress Relief, Depression, Anxiety Relief, Sleeplessness\n\nEffects: Euphoria, Relaxing, Sleepiness, Sedative",
    images: ["/strains/Mule-Fule.jpg"],
    quantityAvailable: 34,
    variants: createVariants(17),
  },
  {
    id: 18,
    name: "Oreoz",
    description:
      "Lineage: Cookies & Cream x Secret Weapon\n\nHybrid\n\nAroma/Flavors: flavors of campfire s'mores and hints of vanilla and diesel\n\nEffects: associated with relaxing and sedative effects\n\nAilments: potentially beneficial for appetite loss, insomnia, chronic stress, and depression\n\nAvailable in: New York, Nevada, Illinois, and Maryland",
    images: ["/strains/Oreoz.webp"],
    quantityAvailable: 46,
    variants: createVariants(18),
  },
  {
    id: 19,
    name: "Rewrite",
    description: "A unique strain that offers a fresh perspective with balanced effects.",
    images: ["/strains/Rewrite.webp"],
    quantityAvailable: 31,
    variants: createVariants(19),
  },
  {
    id: 20,
    name: "SAGE",
    description:
      "Lineage: Afghani x Big Sur Holy\n\nSativa-dominant hybrid weed strain\n\nAroma/Flavors: Spicy and woody flavor with hints of sage\n\nEffects: May have euphoric, uplifted, and stress-relieving effects\n\nAilments: potentially beneficial for anxiety and chronic pain\n\nTerpenes: terpinolene, myrcene, and limonene\n\nAvailable in: Maryland",
    images: ["/strains/SAGE.webp"],
    quantityAvailable: 43,
    variants: createVariants(20),
  },
  {
    id: 21,
    name: "Scooby Snack",
    description: "A fun strain with sweet flavors and playful, uplifting effects.",
    images: ["/strains/Scooby-Snack.webp"],
    quantityAvailable: 49,
    variants: createVariants(21),
  },
  {
    id: 22,
    name: "The Judge",
    description: "A powerful strain that delivers strong, decisive effects.",
    images: ["/strains/TheJudge.jpg"],
    quantityAvailable: 29,
    variants: createVariants(22),
  },
  {
    id: 23,
    name: "Wedding Cake",
    description: "A celebratory strain with sweet cake flavors and euphoric effects.",
    images: ["/strains/WeddingCake.png"],
    quantityAvailable: 52,
    variants: createVariants(23),
  },
]
