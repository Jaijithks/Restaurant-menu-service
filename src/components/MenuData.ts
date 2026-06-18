export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  tag?: string; // e.g. "Best Seller", "Chef's Special"
}

export const CATEGORIES = [
  "All",
  "Mandi",
  "Al-farm",
  "Biriyani",
  "Drinks",
  "Noodles",
  "Fried Rice",
  "Others"
];

// Map categories to match exact URL or casing in component
export const CATEGORY_MAP: Record<string, string> = {
  "All": "All",
  "Mandi": "Mandi",
  "Al-farm": "Al-farm",
  "Biriyani": "Biriyani",
  "Drinks": "Drinks",
  "Noodles": "Noodles",
  "fried rice": "Fried Rice", // handles casing variant if any
  "Others": "Others"
};

export const MENU_ITEMS: MenuItem[] = [
  // Mandi
  {
    id: "m1",
    name: "Kuzhimandi Chicken",
    description: "Slow-cooked, melt-in-your-mouth chicken over seasoned basmati rice. Served with spicy tomato salata and garlic toum.",
    price: 380,
    category: "Mandi",
    rating: 4.9,
    tag: "Best Seller"
  },
  {
    id: "m2",
    name: "Mutton Mandi",
    description: "Premium lamb slow-roasted to perfection, served over smoky, spiced long-grain rice with toasted nuts.",
    price: 520,
    category: "Mandi",
    rating: 4.8,
    tag: "Chef's Special"
  },
  {
    id: "m3",
    name: "Fish Mandi",
    description: "Fresh King Fish marinated in Yemeni spices, baked in clay oven, served on flavorful mandhy rice.",
    price: 460,
    category: "Mandi",
    rating: 4.7
  },
  {
    id: "m4",
    name: "Beef Mandi",
    description: "Tender chunks of beef pressure-cooked in traditional stock, layered over spiced mandi rice.",
    price: 440,
    category: "Mandi",
    rating: 4.6
  },

  // Al-farm
  {
    id: "a1",
    name: "Al-Fahm Chicken (Normal)",
    description: "Traditional Arabian charcoal-grilled chicken marinated in yogurt, garlic, and authentic spices.",
    price: 240,
    category: "Al-farm",
    rating: 4.7,
    isSpicy: false
  },
  {
    id: "a2",
    name: "Peri-Peri Al-Fahm",
    description: "Juicy chicken grilled over charcoal and basted with our signature fiery African peri-peri chili glaze.",
    price: 260,
    category: "Al-farm",
    rating: 4.9,
    isSpicy: true,
    tag: "Hot & Spicy"
  },
  {
    id: "a3",
    name: "Kanthari Al-Fahm",
    description: "Flame-grilled chicken marinated with crushed Kerala bird's eye chilies (Kanthari) and local spices.",
    price: 270,
    category: "Al-farm",
    rating: 4.8,
    isSpicy: true
  },
  {
    id: "a4",
    name: "Honey Mustard Al-Fahm",
    description: "Sweet and tangy twist on Al-Fahm. Glazed with organic honey and whole-grain mustard.",
    price: 280,
    category: "Al-farm",
    rating: 4.6
  },

  // Biriyani
  {
    id: "b1",
    name: "Thalassery Chicken Biryani",
    description: "Aromatic Malabar biryani made with premium short-grain Kaima rice, fresh ghee, fried onions, and cashews.",
    price: 190,
    category: "Biriyani",
    rating: 4.9,
    tag: "Legendary"
  },
  {
    id: "b2",
    name: "Premium Dum Mutton Biryani",
    description: "Classic handi dum biryani with layered basmati rice and rich, spiced mutton pieces.",
    price: 320,
    category: "Biriyani",
    rating: 4.8,
    isSpicy: true
  },
  {
    id: "b3",
    name: "Egg Dum Biryani",
    description: "Basmati rice cooked in dum style with boiled eggs, caramelized onions, and fresh mint.",
    price: 150,
    category: "Biriyani",
    rating: 4.5
  },

  // Drinks
  {
    id: "d1",
    name: "Classic Mint Mojito",
    description: "Refreshing soda blend with freshly muddled mint leaves, lime wedges, and sugar syrup.",
    price: 120,
    category: "Drinks",
    rating: 4.7
  },
  {
    id: "d2",
    name: "Arabian Pulpy Grape Juice",
    description: "Thick, chilled dark grape juice packed with sweet, whole grape pulp. An Arabian favorite.",
    price: 110,
    category: "Drinks",
    rating: 4.9,
    tag: "Most Ordered"
  },
  {
    id: "d3",
    name: "Mango Lassi",
    description: "Creamy, smooth yogurt shake blended with fresh Alphonso mango pulp and cardamom.",
    price: 130,
    category: "Drinks",
    rating: 4.8,
    isVegetarian: true
  },
  {
    id: "d4",
    name: "Fresh Lime Soda",
    description: "Zesty fresh lime juice mixed with chilled sparkling soda (sweet or salted).",
    price: 60,
    category: "Drinks",
    rating: 4.4,
    isVegetarian: true
  },

  // Noodles
  {
    id: "n1",
    name: "Schezwan Chicken Noodles",
    description: "Spicy wok-tossed noodles with chicken strips, crisp peppers, and hot homemade Schezwan sauce.",
    price: 180,
    category: "Noodles",
    rating: 4.6,
    isSpicy: true
  },
  {
    id: "n2",
    name: "Veg Hakka Noodles",
    description: "Stir-fried noodles with shredded cabbage, carrots, bell peppers, and light soy sauce.",
    price: 150,
    category: "Noodles",
    rating: 4.5,
    isVegetarian: true
  },
  {
    id: "n3",
    name: "Mixed Special Noodles",
    description: "Deluxe stir-fried noodles containing chicken, prawns, scrambled eggs, and spring greens.",
    price: 220,
    category: "Noodles",
    rating: 4.8,
    tag: "Chef's Special"
  },

  // Fried Rice
  {
    id: "f1",
    name: "Chicken Fried Rice",
    description: "Classic stir-fried basmati rice with diced chicken, eggs, green peas, and scallions.",
    price: 175,
    category: "Fried Rice",
    rating: 4.7
  },
  {
    id: "f2",
    name: "Veg Fried Rice",
    description: "Aromatic basmati rice tossed in a hot wok with fresh finely chopped seasonal veggies.",
    price: 140,
    category: "Fried Rice",
    rating: 4.5,
    isVegetarian: true
  },
  {
    id: "f3",
    name: "Egg Fried Rice",
    description: "Simple yet flavorful fried rice tossed with garlic, eggs, soy sauce, and spring onion.",
    price: 150,
    category: "Fried Rice",
    rating: 4.6
  },

  // Others
  {
    id: "o1",
    name: "Classic Hummus & Pita",
    description: "Creamy pureed chickpeas with tahini, olive oil, and lemon. Served with two warm, fresh pita breads.",
    price: 160,
    category: "Others",
    rating: 4.8,
    isVegetarian: true
  },
  {
    id: "o2",
    name: "Signature Garlic Toum (Bowl)",
    description: "A generous bowl of our famous, fluffy, house-made Lebanese garlic sauce.",
    price: 60,
    category: "Others",
    rating: 4.9,
    isVegetarian: true,
    tag: "Must Try"
  },
  {
    id: "o3",
    name: "French Fries (Salt & Pepper)",
    description: "Crispy, golden-fried potato chips seasoned with sea salt and black pepper.",
    price: 120,
    category: "Others",
    rating: 4.5,
    isVegetarian: true
  }
];
