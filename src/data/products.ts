/* ============================================================
   PRODUCTS
   - images: file names from src/assets/products (first = cover)
   - featured: true  -> shows in the "Featured Products" row
   - badge: "Best Seller" | "New" (optional label on the image)
   - slug: the page address, e.g. /products/ajwa-khajur
   ============================================================ */
import type { Category } from "./store";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  images: string[];
  short: string;
  description: string;
  highlights: string[];
  featured?: boolean;
  badge?: string;
  /** "contain" shows the whole photo instead of filling the square (good for tall packets) */
  fit?: "contain";
}

export const products: Product[] = [
  {
    slug: "ajwa-khajur",
    name: "Ajwa Khajur",
    category: "Dates",
    images: [
      "ajwa-khajur.jpg"
    ],
    short: "The revered dark, soft dates of Madinah.",
    description: "Ajwa dates are known for their deep dark colour, soft texture and gentle, natural sweetness. A date held in special regard for generations — perfect for iftar, gifting and daily use.",
    highlights: [
      "Soft, dark & naturally sweet",
      "Ideal for iftar & gifting",
      "Carefully sorted and packed"
    ],
    featured: true,
    badge: "Best Seller"
  },
  {
    slug: "medjool-khajur",
    name: "Medjool Khajur",
    category: "Dates",
    images: [
      "medjol-khajur.jpg"
    ],
    short: "The king of dates — large, soft and caramel-like.",
    description: "Medjool dates are large, plump and soft with a rich caramel-like sweetness and a melt-in-the-mouth texture. A true premium indulgence.",
    highlights: [
      "Extra-large size",
      "Rich caramel taste",
      "Premium gifting choice"
    ],
    featured: true
  },
  {
    slug: "kalmi-safawi-khajur",
    name: "Kalmi Safawi Khajur",
    category: "Dates",
    images: [
      "kalmi-safawi-khajur.jpg"
    ],
    short: "Soft, chewy dates with a natural caramel sweetness.",
    description: "Kalmi Safawi dates are soft and chewy with a balanced, natural sweetness. An everyday favourite for the family table, iftar and healthy snacking.",
    highlights: [
      "Soft chewy texture",
      "Great for daily snacking",
      "No added sugar"
    ]
  },
  {
    slug: "mabroom-khajur",
    name: "Mabroom Khajur",
    category: "Dates",
    images: [
      "mabroom-khajur.jpg"
    ],
    short: "Long, slender dates with a firm, chewy bite.",
    description: "Mabroom dates are long and slender with a reddish-brown skin and a pleasantly chewy, less sticky texture. Mildly sweet and very satisfying.",
    highlights: [
      "Firm, chewy bite",
      "Mild natural sweetness",
      "Less sticky texture"
    ]
  },
  {
    slug: "dry-sukhri-khajur",
    name: "Dry Sukhri Khajur",
    category: "Dates",
    images: [
      "dry-sukhri-khajur.jpg"
    ],
    short: "Golden-brown Sukhri dates with a firm, semi-dry bite.",
    description: "Dry Sukhri dates have a golden-brown colour and a firmer, semi-dry texture with a mellow sweetness. A wholesome everyday date with a long shelf life.",
    highlights: [
      "Semi-dry texture",
      "Mellow sweetness",
      "Long shelf life"
    ]
  },
  {
    slug: "wet-sukhri-khajur",
    name: "Wet Sukhri Khajur",
    category: "Dates",
    images: [
      "wet-suhri-khajur.jpg"
    ],
    short: "Soft, moist Sukhri dates with honey-like sweetness.",
    description: "Wet Sukhri dates are soft and moist with a rich, honey-like sweetness. A popular choice for those who love a softer, juicier date.",
    highlights: [
      "Soft & moist",
      "Honey-like sweetness",
      "Family favourite"
    ]
  },
  {
    slug: "afghani-anjeer",
    name: "Afghani Anjeer",
    category: "Dry Fruits",
    images: [
      "afghani-anjeer.jpg"
    ],
    short: "Naturally dried Afghani figs with a soft chew.",
    description: "Afghani Anjeer are naturally dried figs with a soft, chewy bite and a mellow, honeyed sweetness. A wholesome addition to your daily diet.",
    highlights: [
      "Naturally dried",
      "Soft & chewy",
      "Rich in natural fibre"
    ],
    featured: true
  },
  {
    slug: "anjeer-with-honey",
    name: "Anjeer with Honey",
    category: "Dry Fruits",
    images: [
      "anjeer-with-honey.jpg",
      "anjeer-with-honey2.jpg"
    ],
    short: "Dried figs soaked in pure honey — ready to enjoy.",
    description: "Premium dried figs soaked in pure honey in a jar. The honey softens the figs and adds a rich natural sweetness — a healthy treat and a lovely gift.",
    highlights: [
      "Soaked in pure honey",
      "Ready-to-eat jar",
      "Great for gifting"
    ],
    featured: true,
    badge: "Best Seller"
  },
  {
    slug: "mixed-dry-fruit-with-honey",
    name: "Mixed Dry Fruit with Honey",
    category: "Dry Fruits",
    images: [
      "mixed-dryfruit-with-honey.jpg"
    ],
    short: "Assorted premium dry fruits steeped in pure honey.",
    description: "A mix of almonds, cashews, walnuts, pistachios, raisins and cranberries steeped in pure honey. Crunchy, sweet and full of goodness in every spoon.",
    highlights: [
      "Assorted premium dry fruits",
      "Steeped in pure honey",
      "Healthy energy snack"
    ],
    featured: true,
    badge: "New"
  },
  {
    slug: "premium-badam",
    name: "Premium Badam",
    category: "Dry Fruits",
    images: [
      "premium-badam.jpg"
    ],
    short: "Bold, crunchy almonds of consistent quality.",
    description: "Premium almonds selected for a bold size and consistent quality, with a satisfying crunch — ideal for daily snacking, soaking and recipes.",
    highlights: [
      "Bold size",
      "Satisfying crunch",
      "Daily snacking essential"
    ]
  },
  {
    slug: "premium-kaju",
    name: "Premium Kaju",
    category: "Dry Fruits",
    images: [
      "premium-kaju.jpg"
    ],
    short: "Whole, creamy cashews with a rich crunch.",
    description: "Premium cashews selected for a whole, unbroken shape, creamy colour and rich taste. Perfect for snacking, cooking and gifting.",
    highlights: [
      "Whole, unbroken grade",
      "Creamy & crunchy",
      "Great for cooking"
    ]
  },
  {
    slug: "anjeer-dry-fruit-sweet",
    name: "Anjeer Dry Fruit Sweet",
    category: "Dry Fruit Sweets",
    images: [
      "anjeer-dryfruit-sweet.jpg"
    ],
    short: "Anjeer and dry fruit laddoos — an instant energy booster.",
    description: "Handmade laddoos of anjeer (figs) packed with almonds, cashews, pistachios and other dry fruits. A wholesome, naturally sweet treat for an instant energy boost — and a lovely festive gift.",
    highlights: [
      "Made with anjeer & dry fruits",
      "Instant energy booster",
      "Great for festive gifting"
    ],
    featured: true,
    badge: "New"
  },
  {
    slug: "dates-dry-fruit-sweet",
    name: "Dates Dry Fruit Sweet",
    category: "Dry Fruit Sweets",
    images: [
      "dates-dryfruit-sweet.jpg"
    ],
    short: "Date and dry fruit laddoos rolled in coconut.",
    description: "Soft laddoos made from dates and crunchy dry fruits, rolled in desiccated coconut. Naturally sweet from the dates — a healthy alternative to regular mithai.",
    highlights: [
      "Sweetened naturally with dates",
      "Rolled in coconut",
      "Healthy mithai alternative"
    ],
    badge: "New"
  },
  {
    slug: "natural-pure-honey",
    name: "Natural Pure Honey",
    category: "Honey & Oil",
    images: [
      "natural-pure-honey.jpg"
    ],
    short: "Pure, natural honey with a rich aroma.",
    description: "Natural honey handled with minimal processing to keep its natural aroma, texture and colour. A trusted natural sweetener for everyday use.",
    highlights: [
      "100% natural",
      "Rich aroma",
      "Everyday sweetener"
    ],
    featured: true
  },
  {
    slug: "extra-virgin-olive-oil",
    name: "Extra Virgin Olive Oil",
    category: "Honey & Oil",
    images: [
      "extra-virgin-olive-oil.jpg"
    ],
    short: "Cold-pressed olive oil for cooking and care.",
    description: "Extra virgin olive oil with a fresh, fruity flavour. Great for salads, light cooking and traditional hair and skin care.",
    highlights: [
      "Extra virgin grade",
      "For cooking & salads",
      "Hair & skin care"
    ]
  },
  {
    slug: "premium-rajwadi-tea",
    name: "Premium Rajwadi Tea",
    category: "Tea",
    images: [
      "premium-rajwadi-tea.jpg"
    ],
    short: "Strong, aromatic tea for the perfect cup of chai.",
    description: "Rajwadi Premium Tea gives a rich colour, strong aroma and great taste — made for a perfect, refreshing cup of chai every time.",
    highlights: [
      "Rich colour & aroma",
      "Strong taste",
      "Perfect for chai"
    ]
  },
  {
    slug: "premium-basmati-rice",
    name: "Premium Basmati Rice",
    category: "Rice & Grains",
    images: ["premium-basmati-rice.jpg"],
    short: "Long-grain Indian basmati — Nano Premium.",
    description: "Nano Premium Indian Basmati Rice with long, slender grains that cook up fluffy and separate with a lovely aroma. Easy to cook and perfect for biryani, pulao and everyday meals.",
    highlights: [
      "Long-grain Indian basmati",
      "Fluffy, aromatic & easy to cook",
      "Perfect for biryani & pulao"
    ],
    featured: true,
    badge: "New",
    fit: "contain"
  },
  {
    slug: "chicken-nuggets",
    name: "Chicken Nuggets",
    category: "Frozen Foods",
    images: [
      "chicken-nuggets.jpg"
    ],
    short: "Crispy golden chicken nuggets — ready to fry.",
    description: "Crispy on the outside and juicy on the inside. Just fry or air-fry for a quick snack that kids and adults both love.",
    highlights: [
      "Ready to cook",
      "Crispy & juicy",
      "Quick snack"
    ],
    featured: true
  },
  {
    slug: "chicken-nuggets-with-cheese",
    name: "Chicken Nuggets with Cheese",
    category: "Frozen Foods",
    images: [
      "chicken-nuggets-with-cheese.jpg"
    ],
    short: "Crispy nuggets with a melty cheese centre.",
    description: "Golden chicken nuggets filled with cheese for an extra-tasty bite. Ready in minutes — perfect for parties and evening snacks.",
    highlights: [
      "Cheese-filled",
      "Ready in minutes",
      "Party favourite"
    ]
  },
  {
    slug: "chicken-cheese-balls",
    name: "Chicken Cheese Balls",
    category: "Frozen Foods",
    images: [
      "chicken-cheese-balls.jpg"
    ],
    short: "Bite-sized chicken balls with a cheesy centre.",
    description: "Bite-sized chicken balls with a soft, cheesy centre and a crispy coating. Just fry and serve hot.",
    highlights: [
      "Cheesy centre",
      "Bite-sized",
      "Ready to cook"
    ]
  },
  {
    slug: "chicken-fingers",
    name: "Chicken Fingers",
    category: "Frozen Foods",
    images: [
      "chicken-fingers.jpg"
    ],
    short: "Crunchy breaded chicken strips.",
    description: "Tender chicken strips in a crunchy coating. Serve with your favourite dip for a quick, satisfying snack.",
    highlights: [
      "Crunchy coating",
      "Tender inside",
      "Great with dips"
    ]
  },
  {
    slug: "chicken-fillets",
    name: "Chicken Fillets",
    category: "Frozen Foods",
    images: [
      "chicken-fillets.jpg"
    ],
    short: "Tender breaded chicken fillets.",
    description: "Juicy chicken fillets with a crispy crumb coating — great for burgers, wraps or as a main dish.",
    highlights: [
      "Great for burgers & wraps",
      "Juicy & tender",
      "Ready to cook"
    ]
  },
  {
    slug: "chicken-wings",
    name: "Chicken Wings",
    category: "Frozen Foods",
    images: [
      "chicken-wings.jpg"
    ],
    short: "Crispy, flavourful chicken wings.",
    description: "Crispy chicken wings that are full of flavour. Fry, bake or air-fry for a delicious snack or party platter.",
    highlights: [
      "Crispy & flavourful",
      "Party platter favourite",
      "Ready to cook"
    ]
  },
  {
    slug: "chicken-burger-tikki",
    name: "Chicken Burger Tikki",
    category: "Frozen Foods",
    images: [
      "chicken-burger-tikki.jpg"
    ],
    short: "Crispy chicken patties for homemade burgers.",
    description: "Crumb-coated chicken patties that fry up golden and crispy. Just cook and add to a bun with your favourite toppings for a quick homemade burger.",
    highlights: [
      "Perfect for burgers",
      "Crispy golden coating",
      "Ready to cook"
    ]
  },
  {
    slug: "french-fries",
    name: "French Fries",
    category: "Frozen Foods",
    images: [
      "french-fries.jpg"
    ],
    short: "Golden, crispy frozen french fries.",
    description: "Frozen potato fries that turn golden and crispy in minutes. Fry or air-fry and serve with ketchup — the perfect side for nuggets, burgers and wings.",
    highlights: [
      "Crispy & golden",
      "Ready in minutes",
      "Perfect side dish"
    ]
  },
  {
    slug: "janamaz-musalla",
    name: "Janamaz / Musalla",
    category: "Islamic Products",
    images: [
      "janamaz-musalla.jpg"
    ],
    short: "Soft, beautifully designed prayer mats.",
    description: "Soft velvet prayer mats in beautiful designs and colours. Comfortable for daily prayers and a meaningful gift for family and loved ones.",
    highlights: [
      "Soft & comfortable",
      "Multiple colours & designs",
      "Meaningful gift"
    ]
  }
];
