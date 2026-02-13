// Product Type Definition
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  inStock: boolean;
  benefits: string[];
  usage: string;
}

// Products Data
export const products: Product[] = [
  {
    id: 1,
    name: "Organic Turmeric Root",
    price: 12.99,
    description: "Fresh organic turmeric root with high curcumin content. Perfect for cooking, teas, and natural remedies.",
    category: "medicinal",
    image: "/n1.jpeg",
    rating: 4.8,
    inStock: true,
    benefits: ["Anti-inflammatory", "Antioxidant rich", "Boosts immunity"],
    usage: "Add to curries, smoothies, or make golden milk tea"
  },
  {
    id: 2,
    name: "Fresh Mint Leaves",
    price: 5.99,
    description: "Aromatic organic mint leaves, freshly harvested. Ideal for teas, garnishing, and culinary uses.",
    category: "culinary",
    image: "/n2.jpeg",
    rating: 4.9,
    inStock: true,
    benefits: ["Digestive aid", "Freshens breath", "Rich in vitamins"],
    usage: "Brew fresh mint tea, add to salads or desserts"
  },
  {
    id: 3,
    name: "Lavender Flowers",
    price: 8.99,
    description: "Dried organic lavender flowers with intense fragrance. Perfect for teas and aromatherapy.",
    category: "aromatic",
    image: "/n3.jpeg",
    rating: 4.7,
    inStock: true,
    benefits: ["Calming effect", "Improves sleep", "Reduces anxiety"],
    usage: "Steep for relaxing tea or use in potpourri"
  },
  {
    id: 4,
    name: "Chamomile Flowers",
    price: 7.99,
    description: "Organic chamomile flowers, hand-picked and dried naturally. Known for its calming properties.",
    category: "tea",
    image: "/n4.jpeg",
    rating: 4.8,
    inStock: true,
    benefits: ["Promotes sleep", "Reduces stress", "Soothes digestion"],
    usage: "Steep in hot water for 5-7 minutes for calming tea"
  },
  {
    id: 5,
    name: "Rosemary Sprigs",
    price: 4.99,
    description: "Fresh organic rosemary with intense aroma. Essential for Mediterranean cuisine.",
    category: "culinary",
    image: "/n5.jpeg",
    rating: 4.6,
    inStock: true,
    benefits: ["Improves memory", "Rich in antioxidants", "Anti-inflammatory"],
    usage: "Season roasted vegetables, meats, or infuse oils"
  },
  {
    id: 6,
    name: "Echinacea Purpurea",
    price: 14.99,
    description: "Organic echinacea roots and flowers, traditionally used for immune support.",
    category: "medicinal",
    image: "/n1.jpeg",
    rating: 4.7,
    inStock: false,
    benefits: ["Immune booster", "Cold prevention", "Anti-inflammatory"],
    usage: "Brew as tea or take as tincture"
  },
  {
    id: 7,
    name: "Peppermint Leaves",
    price: 6.99,
    description: "Fresh organic peppermint leaves, invigorating and refreshing. Perfect for teas and cocktails.",
    category: "tea",
    image: "/n2.jpeg",
    rating: 4.9,
    inStock: true,
    benefits: ["Relieves headaches", "Aids digestion", "Increases energy"],
    usage: "Steep for refreshing tea or add to beverages"
  },
  {
    id: 8,
    name: "Sage Leaves",
    price: 5.99,
    description: "Organic sage leaves with earthy aroma. Used in cooking and traditional medicine.",
    category: "culinary",
    image: "/n3.jpeg",
    rating: 4.5,
    inStock: true,
    benefits: ["Improves brain function", "Lowers cholesterol", "Anti-inflammatory"],
    usage: "Season poultry, make sage butter, or burn for smudging"
  }
];

// Categories Data
export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  count: number;
}

export const categories: Category[] = [
  {
    id: "medicinal",
    name: "Medicinal Herbs",
    icon: "💊",
    description: "Herbs with therapeutic properties",
    count: 2
  },
  {
    id: "culinary",
    name: "Culinary Herbs",
    icon: "🍳",
    description: "Fresh herbs for cooking",
    count: 3
  },
  {
    id: "tea",
    name: "Tea Herbs",
    icon: "🍵",
    description: "Herbs perfect for brewing",
    count: 2
  },
  {
    id: "aromatic",
    name: "Aromatic Herbs",
    icon: "🌸",
    description: "Fragrant herbs for aroma",
    count: 1
  }
];

// Cart Item Interface
export interface CartItem {
  productId: number;
  quantity: number;
}

// Testimonials Data
export interface Testimonial {
  id: number;
  name: string;
  location: string;
  comment: string;
  rating: number;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Ahmed",
    location: "Karachi",
    comment: "Best organic herbs I've ever purchased! The quality is exceptional and the customer service is amazing.",
    rating: 5,
    image: "/n1.jpeg"
  },
  {
    id: 2,
    name: "Ali Raza",
    location: "Lahore",
    comment: "Love their fresh mint and chamomile tea. It's become a part of my daily routine. Highly recommended!",
    rating: 5,
    image: "/n2.jpeg"
  },
  {
    id: 3,
    name: "Fatima Khan",
    location: "Islamabad",
    comment: "The turmeric root is so fresh and potent. Great prices and fast delivery. Will order again!",
    rating: 4,
    image: "/n3.jpeg"
  }
];

// Blog Posts Data
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Benefits of Organic Turmeric",
    excerpt: "Discover the amazing health benefits of adding organic turmeric to your daily diet...",
    date: "2024-01-15",
    author: "Dr. Sajid",
    image: "/n1.jpeg",
    category: "Health Tips"
  },
  {
    id: 2,
    title: "How to Start Your Herb Garden",
    excerpt: "Learn the basics of growing your own organic herb garden at home...",
    date: "2024-01-10",
    author: "Hafiz Sajid",
    image: "/n2.jpeg",
    category: "Gardening"
  },
  {
    id: 3,
    title: "Natural Remedies for Better Sleep",
    excerpt: "Discover how herbs like chamomile and lavender can improve your sleep quality...",
    date: "2024-01-05",
    author: "Dr. Sajid",
    image: "/n3.jpeg",
    category: "Wellness"
  }
];

// FAQ Data
export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "Are your herbs certified organic?",
    answer: "Yes, all our herbs are certified organic by international organic certification bodies. We never use pesticides or chemicals.",
    category: "general"
  },
  {
    id: 2,
    question: "How do you ship fresh herbs?",
    answer: "We ship fresh herbs in eco-friendly packaging with ice packs to maintain freshness during transit.",
    category: "shipping"
  },
  {
    id: 3,
    question: "What is your return policy?",
    answer: "We offer 30-day money-back guarantee if you're not satisfied with our products. Contact us for returns.",
    category: "policy"
  },
  {
    id: 4,
    question: "Do you ship internationally?",
    answer: "Yes, we ship worldwide. Shipping costs and delivery times vary by location.",
    category: "shipping"
  }
];

// Orders Data (for admin)
export interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  products: CartItem[];
  totalAmount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  orderDate: string;
  shippingAddress: string;
}

export const orders: Order[] = [
  {
    id: 1001,
    customerName: "Ahmed Hassan",
    customerEmail: "ahmed@email.com",
    products: [
      { productId: 1, quantity: 2 },
      { productId: 3, quantity: 1 }
    ],
    totalAmount: 34.97,
    status: "delivered",
    orderDate: "2024-01-20",
    shippingAddress: "House 123, Street 5, Karachi"
  },
  {
    id: 1002,
    customerName: "Zainab Ali",
    customerEmail: "zainab@email.com",
    products: [
      { productId: 2, quantity: 3 },
      { productId: 5, quantity: 2 }
    ],
    totalAmount: 27.95,
    status: "processing",
    orderDate: "2024-01-22",
    shippingAddress: "Flat 4B, Building 7, Lahore"
  }
];

// Helper Functions
export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "all") return products;
  return products.filter(product => product.category === category);
};

export const getInStockProducts = (): Product[] => {
  return products.filter(product => product.inStock);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.rating >= 4.8).slice(0, 4);
};

export const getRelatedProducts = (category: string, currentProductId: number): Product[] => {
  return products
    .filter(product => product.category === category && product.id !== currentProductId)
    .slice(0, 4);
};

export const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => {
    const product = getProductById(item.productId);
    return total + (product?.price || 0) * item.quantity;
  }, 0);
};

export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const getStockStatus = (inStock: boolean): string => {
  return inStock ? "In Stock" : "Out of Stock";
};

export const getStockStatusColor = (inStock: boolean): string => {
  return inStock ? "text-green-500" : "text-red-500";
};