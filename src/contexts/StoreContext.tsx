import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  features: string[];
  inStock: boolean;
  rating: number;
  sales: number;
  source?: 'manual' | 'collected';
  sourceUrl?: string;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  customer: string;
  email: string;
  address: string;
  paymentMethod: string;
}

export interface CollectionTask {
  id: string;
  name: string;
  apiEndpoint: string;
  category: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  lastRun?: string;
  itemsCollected: number;
  schedule: string;
}

export interface SiteConfig {
  siteTitle: string;
  logo: string;
  companyName: string;
  icpNumber: string;
  companyAddress: string;
  companyPhone: string;
  companyEmail: string;
  tickerWords: string;
  tickerEnabled: boolean;
  category1Title: string;
  category1Subtitle: string;
  category2Title: string;
  category2Subtitle: string;
  theme: 'default' | 'editorial' | 'brutalism' | 'japanese';
  heroSubtitle: string;
  heroButtonText: string;
  heroBackgroundImages: string[];
}

const defaultSiteConfig: SiteConfig = {
  siteTitle: 'NEXT.STORE',
  logo: '',
  companyName: 'Next Store Inc.',
  icpNumber: '',
  companyAddress: '',
  companyPhone: '',
  companyEmail: 'hello@next.store',
  tickerWords: 'SMART STORES MODERN COMMERCE DIGITAL RETAIL',
  tickerEnabled: true,
  category1Title: '精选商品',
  category1Subtitle: '为您精心挑选的设计好物',
  category2Title: '精选好物',
  category2Subtitle: '独立精选，专属推荐',
  theme: 'default',
  heroSubtitle: '没有集成费用的现代电商基础设施。从商品管理到支付结算，一站式解决您的电商需求。',
  heroButtonText: '立即体验',
  heroBackgroundImages: ['/images/1.jpg', '/images/2.jpg', '/images/3.jpg', '/images/4.jpg', '/images/5.jpg', '/images/6.jpg'],
};

function loadSiteConfig(): SiteConfig {
  try {
    const saved = localStorage.getItem('siteConfig');
    if (saved) return { ...defaultSiteConfig, ...JSON.parse(saved) };
  } catch { /* ignore */ }
  return { ...defaultSiteConfig };
}

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
  createdAt: string;
  phone?: string;
}

interface StoreState {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  collectionTasks: CollectionTask[];
  currentUser: { name: string; email: string; isAdmin: boolean } | null;
  registeredUsers: RegisteredUser[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => string;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  importProducts: (items: Array<Partial<Product> & { name: string; price: number; category: string }>) => number;
  getThemeProducts: (theme: string) => Product[];
  addCollectionTask: (task: Omit<CollectionTask, 'id' | 'status' | 'itemsCollected'>) => void;
  updateCollectionTask: (id: string, updates: Partial<CollectionTask>) => void;
  deleteCollectionTask: (id: string) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (userData: { name: string; email: string; password: string; phone?: string }) => boolean;
  deleteUser: (userId: string) => void;
  cartTotal: number;
  cartCount: number;
  siteConfig: SiteConfig;
  updateSiteConfig: (updates: Partial<SiteConfig>) => void;
}

// 采集自 DummyJSON API (dummyjson.com) - 真实商品数据
// 分类1: 影音数码 / 分类2: 电脑家居
// 4个模板 × 24个商品 = 96个商品，完全不重复
const initialProducts: Product[] = [
// ===== 默认模板: 手机配件+手表 =====,
  { id: 1, name: 'Amazon Echo Plus', price: 720, originalPrice: 807, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp', category: '影音数码', description: 'The Amazon Echo Plus is a smart speaker with built', features: ['electronics', 'smart speakers'], inStock: true, rating: 4.99, sales: 233, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2, name: 'Apple Airpods', price: 936, originalPrice: 1081, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/thumbnail.webp', category: '影音数码', description: 'The Apple Airpods offer a seamless wireless audio ', features: ['electronics', 'wireless earphones'], inStock: true, rating: 4.15, sales: 251, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3, name: 'Apple AirPods Max Silver', price: 3960, originalPrice: 4501, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp', category: '影音数码', description: 'The Apple AirPods Max in Silver are premium over-e', features: ['electronics', 'over-ear headphones'], inStock: true, rating: 3.47, sales: 227, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 4, name: 'Apple Airpower Wireless Charger', price: 576, originalPrice: 602, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/thumbnail.webp', category: '影音数码', description: 'The Apple AirPower Wireless Charger provides a con', features: ['electronics', 'wireless chargers'], inStock: true, rating: 3.68, sales: 53, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 5, name: 'Apple HomePod Mini Cosmic Grey', price: 720, originalPrice: 850, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/thumbnail.webp', category: '影音数码', description: 'The Apple HomePod Mini in Cosmic Grey is a compact', features: ['electronics', 'smart speakers'], inStock: true, rating: 4.62, sales: 131, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 6, name: 'Apple iPhone Charger', price: 144, originalPrice: 171, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/thumbnail.webp', category: '影音数码', description: 'The Apple iPhone Charger is a high-quality charger', features: ['electronics', 'chargers'], inStock: true, rating: 4.15, sales: 143, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 7, name: 'Apple MagSafe Battery Pack', price: 720, originalPrice: 844, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/thumbnail.webp', category: '影音数码', description: 'The Apple MagSafe Battery Pack is a portable and c', features: ['electronics', 'power banks'], inStock: true, rating: 3.62, sales: 53, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 8, name: 'Apple Watch Series 4 Gold', price: 2520, originalPrice: 2823, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp', category: '影音数码', description: 'The Apple Watch Series 4 in Gold is a stylish and ', features: ['electronics', 'smartwatches'], inStock: true, rating: 2.74, sales: 149, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 9, name: 'Beats Flex Wireless Earphones', price: 360, originalPrice: 381, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp', category: '影音数码', description: 'The Beats Flex Wireless Earphones offer a comforta', features: ['electronics', 'wireless earphones'], inStock: true, rating: 4.24, sales: 200, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 10, name: 'iPhone 12 Silicone Case with MagSafe Plu', price: 216, originalPrice: 246, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/thumbnail.webp', category: '影音数码', description: 'The iPhone 12 Silicone Case with MagSafe in Plum i', features: ['electronics', 'phone accessories'], inStock: true, rating: 3.62, sales: 257, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 11, name: 'Monopod', price: 144, originalPrice: 156, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/monopod/thumbnail.webp', category: '电脑周边', description: 'The Monopod is a versatile camera accessory for st', features: ['electronics', 'camera accessories'], inStock: true, rating: 4.43, sales: 194, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 12, name: 'Selfie Lamp with iPhone', price: 108, originalPrice: 129, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-lamp-with-iphone/thumbnail.webp', category: '电脑周边', description: 'The Selfie Lamp with iPhone is a portable and adju', features: ['electronics', 'selfie accessories'], inStock: true, rating: 3.55, sales: 224, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 13, name: 'Selfie Stick Monopod', price: 94, originalPrice: 112, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/selfie-stick-monopod/thumbnail.webp', category: '电脑周边', description: 'The Selfie Stick Monopod is a extendable and folda', features: ['electronics', 'selfie accessories'], inStock: true, rating: 3.88, sales: 83, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 14, name: 'TV Studio Camera Pedestal', price: 3600, originalPrice: 3899, image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/thumbnail.webp', category: '电脑周边', description: 'The TV Studio Camera Pedestal is a professional-gr', features: ['electronics', 'camera accessories'], inStock: true, rating: 2.78, sales: 95, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 15, name: 'Brown Leather Belt Watch', price: 648, originalPrice: 687, image: 'https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp', category: '电脑周边', description: 'The Brown Leather Belt Watch is a stylish timepiec', features: ['watches', 'leather watches'], inStock: true, rating: 4.19, sales: 146, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 16, name: 'Longines Master Collection', price: 10800, originalPrice: 12662, image: 'https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/thumbnail.webp', category: '电脑周边', description: 'The Longines Master Collection is an elegant and r', features: ['watches', 'luxury watches'], inStock: true, rating: 3.87, sales: 350, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 17, name: 'Rolex Cellini Date Black Dial', price: 64800, originalPrice: 70554, image: 'https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/thumbnail.webp', category: '电脑周边', description: 'The Rolex Cellini Date with Black Dial is a classi', features: ['watches', 'luxury watches'], inStock: true, rating: 4.97, sales: 170, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 18, name: 'Rolex Cellini Moonphase', price: 93600, originalPrice: 109999, image: 'https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/thumbnail.webp', category: '电脑周边', description: 'The Rolex Cellini Moonphase is a masterpiece of ho', features: ['watches', 'luxury watches'], inStock: true, rating: 2.58, sales: 158, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 19, name: 'Rolex Datejust', price: 79200, originalPrice: 82154, image: 'https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/thumbnail.webp', category: '电脑周边', description: 'The Rolex Datejust is an iconic and versatile time', features: ['watches', 'luxury watches'], inStock: true, rating: 3.66, sales: 308, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 20, name: 'Rolex Submariner Watch', price: 100800, originalPrice: 105890, image: 'https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/thumbnail.webp', category: '电脑周边', description: 'The Rolex Submariner is a legendary dive watch wit', features: ['watches', 'luxury watches'], inStock: true, rating: 2.69, sales: 215, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 21, name: 'Black Sun Glasses', price: 215, originalPrice: 236, image: 'https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp', category: '影音数码', description: 'The Black Sun Glasses are a classic and stylish choice, featuring a sleek black ', features: ['eyewear', 'sunglasses'], inStock: true, rating: 4.41, sales: 60, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 22, name: 'Classic Sun Glasses', price: 179, originalPrice: 197, image: 'https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp', category: '影音数码', description: 'The Classic Sun Glasses offer a timeless design with a neutral frame and UV-prot', features: ['eyewear', 'sunglasses'], inStock: true, rating: 3.86, sales: 18, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 23, name: 'Generic Motorcycle', price: 28799, originalPrice: 31599, image: 'https://cdn.dummyjson.com/product-images/motorcycle/generic-motorcycle/1.webp', category: '电脑周边', description: 'The Generic Motorcycle is a versatile and reliable bike suitable for various rid', features: ['motorcycles'], inStock: true, rating: 4.91, sales: 68, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 24, name: 'Kawasaki Z800', price: 64799, originalPrice: 71099, image: 'https://cdn.dummyjson.com/product-images/motorcycle/kawasaki-z800/1.webp', category: '电脑周边', description: 'The Kawasaki Z800 is a powerful and agile sportbike known for its striking desig', features: ['motorcycles', 'sportbikes'], inStock: true, rating: 3.98, sales: 103, source: 'collected' as const, createdAt: '2026-05-15' },
// ===== 杂志风模板: 笔记本+家居 =====,
  { id: 1001, name: 'Apple MacBook Pro 14 Inch Space Grey', price: 14400, originalPrice: 15075, image: 'https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp', category: '影音数码', description: 'The MacBook Pro 14 Inch in Space Grey is a powerfu', features: ['laptops', 'apple'], inStock: true, rating: 3.65, sales: 122, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1002, name: 'Asus Zenbook Pro Dual Screen Laptop', price: 12960, originalPrice: 14404, image: 'https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/thumbnail.webp', category: '影音数码', description: 'The Asus Zenbook Pro Dual Screen Laptop is a high-', features: ['laptops'], inStock: true, rating: 3.95, sales: 185, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1003, name: 'Huawei Matebook X Pro', price: 10080, originalPrice: 11026, image: 'https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp', category: '影音数码', description: 'The Huawei Matebook X Pro is a slim and stylish la', features: ['laptops'], inStock: true, rating: 4.98, sales: 275, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1004, name: 'Lenovo Yoga 920', price: 7920, originalPrice: 8439, image: 'https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/thumbnail.webp', category: '影音数码', description: 'The Lenovo Yoga 920 is a 2-in-1 convertible laptop', features: ['laptops'], inStock: true, rating: 2.86, sales: 170, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1005, name: 'New DELL XPS 13 9300 Laptop', price: 10800, originalPrice: 12084, image: 'https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/thumbnail.webp', category: '影音数码', description: 'The New DELL XPS 13 9300 Laptop is a compact and p', features: ['laptops'], inStock: true, rating: 2.67, sales: 272, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1006, name: 'Blue Women\'s Handbag', price: 360, originalPrice: 424, image: 'https://cdn.dummyjson.com/product-images/womens-bags/blue-womens-handbag/thumbnail.webp', category: '影音数码', description: 'The Blue Women\'s Handbag is a stylish and spacious', features: ['fashion accessories', 'handbags'], inStock: true, rating: 2.92, sales: 278, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1007, name: 'Heshe Women\'s Leather Bag', price: 936, originalPrice: 972, image: 'https://cdn.dummyjson.com/product-images/womens-bags/heshe-womens-leather-bag/thumbnail.webp', category: '影音数码', description: 'The Heshe Women\'s Leather Bag is a luxurious and h', features: ['fashion accessories', 'leather bags'], inStock: true, rating: 4.92, sales: 347, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1008, name: 'Prada Women Bag', price: 4320, originalPrice: 4929, image: 'https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/thumbnail.webp', category: '影音数码', description: 'The Prada Women Bag is an iconic designer bag that', features: ['fashion accessories', 'designer bags'], inStock: true, rating: 2.71, sales: 275, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1009, name: 'White Faux Leather Backpack', price: 288, originalPrice: 332, image: 'https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/thumbnail.webp', category: '影音数码', description: 'The White Faux Leather Backpack is a trendy and pr', features: ['fashion accessories', 'backpacks'], inStock: true, rating: 3.36, sales: 167, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1010, name: 'Women Handbag Black', price: 432, originalPrice: 482, image: 'https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/thumbnail.webp', category: '影音数码', description: 'The Women Handbag in Black is a classic and versat', features: ['fashion accessories', 'handbags'], inStock: true, rating: 2.89, sales: 83, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1011, name: 'Decoration Swing', price: 432, originalPrice: 477, image: 'https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/thumbnail.webp', category: '电脑周边', description: 'The Decoration Swing is a charming addition to you', features: ['home decor', 'swing'], inStock: true, rating: 3.16, sales: 191, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1012, name: 'Family Tree Photo Frame', price: 216, originalPrice: 248, image: 'https://cdn.dummyjson.com/product-images/home-decoration/family-tree-photo-frame/thumbnail.webp', category: '电脑周边', description: 'The Family Tree Photo Frame is a sentimental and s', features: ['home decor', 'photo frame'], inStock: true, rating: 4.53, sales: 281, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1013, name: 'House Showpiece Plant', price: 288, originalPrice: 309, image: 'https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/thumbnail.webp', category: '电脑周边', description: 'The House Showpiece Plant is an artificial plant t', features: ['home decor', 'artificial plants'], inStock: true, rating: 4.67, sales: 134, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1014, name: 'Plant Pot', price: 108, originalPrice: 115, image: 'https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/thumbnail.webp', category: '电脑周边', description: 'The Plant Pot is a stylish container for your favo', features: ['home decor', 'plant accessories'], inStock: true, rating: 3.01, sales: 227, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1015, name: 'Table Lamp', price: 360, originalPrice: 386, image: 'https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp', category: '电脑周边', description: 'The Table Lamp is a functional and decorative ligh', features: ['home decor', 'lighting'], inStock: true, rating: 3.55, sales: 77, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1016, name: 'Calvin Klein CK One', price: 360, originalPrice: 367, image: 'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp', category: '电脑周边', description: 'CK One by Calvin Klein is a classic unisex fragran', features: ['fragrances', 'perfumes'], inStock: true, rating: 4.37, sales: 137, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1017, name: 'Chanel Coco Noir Eau De', price: 936, originalPrice: 1091, image: 'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp', category: '电脑周边', description: 'Coco Noir by Chanel is an elegant and mysterious f', features: ['fragrances', 'perfumes'], inStock: true, rating: 4.26, sales: 224, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1018, name: 'Dior Jadore香水', price: 648, originalPrice: 743, image: 'https://cdn.dummyjson.com/product-images/fragrances/dior-jadore/thumbnail.webp', category: '电脑周边', description: 'Jadore by Dior is a luxurious and floral fragrance', features: ['fragrances', 'perfumes'], inStock: true, rating: 3.8, sales: 344, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1019, name: 'Dolce Shine Eau de', price: 504, originalPrice: 507, image: 'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp', category: '电脑周边', description: 'Dolce Shine by Dolce & Gabbana is a vibrant and fr', features: ['fragrances', 'perfumes'], inStock: true, rating: 3.96, sales: 62, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1020, name: 'Gucci Bloom Eau de', price: 576, originalPrice: 659, image: 'https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp', category: '电脑周边', description: 'Gucci Bloom by Gucci is a floral and captivating f', features: ['fragrances', 'perfumes'], inStock: true, rating: 2.74, sales: 323, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1021, name: 'Attitude Super Leaves Hand Soap', price: 64, originalPrice: 71, image: 'https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/1.webp', category: '影音数码', description: 'Attitude Super Leaves Hand Soap is a natural and nourishing hand soap enriched w', features: ['personal care', 'hand soap'], inStock: true, rating: 3.19, sales: 94, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1022, name: 'Olay Ultra Moisture Shea Butter Body Was', price: 93, originalPrice: 102, image: 'https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp', category: '影音数码', description: 'Olay Ultra Moisture Shea Butter Body Wash is a luxurious body wash that hydrates', features: ['personal care', 'body wash'], inStock: true, rating: 4.51, sales: 51, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1023, name: 'Essence Mascara Lash Princess', price: 71, originalPrice: 78, image: 'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp', category: '电脑周边', description: 'The Essence Mascara Lash Princess is a popular mascara known for its volumizing ', features: ['beauty', 'mascara'], inStock: true, rating: 2.56, sales: 133, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 1024, name: 'Eyeshadow Palette with Mirror', price: 143, originalPrice: 157, image: 'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp', category: '电脑周边', description: 'The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades f', features: ['beauty', 'eyeshadow'], inStock: true, rating: 2.86, sales: 85, source: 'collected' as const, createdAt: '2026-05-15' },
// ===== 粗野主义模板: 手机+厨具 =====,
  { id: 2001, name: 'iPhone 5s', price: 1440, originalPrice: 1626, image: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp', category: '影音数码', description: 'The iPhone 5s is a classic smartphone known for it', features: ['smartphones', 'apple'], inStock: true, rating: 2.83, sales: 125, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2002, name: 'iPhone 6', price: 2160, originalPrice: 2305, image: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-6/thumbnail.webp', category: '影音数码', description: 'The iPhone 6 is a stylish and capable smartphone w', features: ['smartphones', 'apple'], inStock: true, rating: 3.41, sales: 230, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2003, name: 'iPhone 13 Pro', price: 7920, originalPrice: 8662, image: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp', category: '影音数码', description: 'The iPhone 13 Pro is a cutting-edge smartphone wit', features: ['smartphones', 'apple'], inStock: true, rating: 4.12, sales: 218, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2004, name: 'iPhone X', price: 6480, originalPrice: 7749, image: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-x/thumbnail.webp', category: '影音数码', description: 'The iPhone X is a flagship smartphone featuring a ', features: ['smartphones', 'apple'], inStock: true, rating: 2.51, sales: 161, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2005, name: 'Oppo A57', price: 1800, originalPrice: 1844, image: 'https://cdn.dummyjson.com/product-images/smartphones/oppo-a57/thumbnail.webp', category: '影音数码', description: 'The Oppo A57 is a mid-range smartphone known for i', features: ['smartphones', 'oppo'], inStock: true, rating: 3.94, sales: 107, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2006, name: 'Oppo F19 Pro Plus', price: 2880, originalPrice: 3417, image: 'https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/thumbnail.webp', category: '影音数码', description: 'The Oppo F19 Pro Plus is a feature-rich smartphone', features: ['smartphones', 'oppo'], inStock: true, rating: 3.51, sales: 284, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2007, name: 'Oppo K1', price: 2160, originalPrice: 2555, image: 'https://cdn.dummyjson.com/product-images/smartphones/oppo-k1/thumbnail.webp', category: '影音数码', description: 'The Oppo K1 series offers a range of smartphones w', features: ['smartphones', 'oppo'], inStock: true, rating: 4.25, sales: 215, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2008, name: 'Realme C35', price: 1080, originalPrice: 1245, image: 'https://cdn.dummyjson.com/product-images/smartphones/realme-c35/thumbnail.webp', category: '影音数码', description: 'The Realme C35 is a budget-friendly smartphone wit', features: ['smartphones', 'realme'], inStock: true, rating: 4.2, sales: 194, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2009, name: 'Realme X', price: 2160, originalPrice: 2310, image: 'https://cdn.dummyjson.com/product-images/smartphones/realme-x/thumbnail.webp', category: '影音数码', description: 'The Realme X is a mid-range smartphone known for i', features: ['smartphones', 'realme'], inStock: true, rating: 3.7, sales: 86, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2010, name: 'Realme XT', price: 2520, originalPrice: 2810, image: 'https://cdn.dummyjson.com/product-images/smartphones/realme-xt/thumbnail.webp', category: '影音数码', description: 'The Realme XT is a feature-rich smartphone with a ', features: ['smartphones', 'realme'], inStock: true, rating: 4.58, sales: 290, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2011, name: 'Samsung Galaxy S7', price: 2160, originalPrice: 2582, image: 'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s7/thumbnail.webp', category: '电脑周边', description: 'The Samsung Galaxy S7 is a flagship smartphone kno', features: ['smartphones', 'samsung galaxy'], inStock: true, rating: 3.3, sales: 251, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2012, name: 'Samsung Galaxy S8', price: 3600, originalPrice: 4300, image: 'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/thumbnail.webp', category: '电脑周边', description: 'The Samsung Galaxy S8 is a premium smartphone with', features: ['smartphones', 'samsung galaxy'], inStock: false, rating: 4.4, sales: 50, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2013, name: 'Samsung Galaxy S10', price: 5040, originalPrice: 5322, image: 'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp', category: '电脑周边', description: 'The Samsung Galaxy S10 is a flagship device featur', features: ['smartphones', 'samsung galaxy'], inStock: true, rating: 3.06, sales: 107, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2014, name: 'Vivo S1', price: 1800, originalPrice: 1983, image: 'https://cdn.dummyjson.com/product-images/smartphones/vivo-s1/thumbnail.webp', category: '电脑周边', description: 'The Vivo S1 is a stylish and mid-range smartphone ', features: ['smartphones', 'vivo'], inStock: true, rating: 3.5, sales: 200, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2015, name: 'Vivo V9', price: 2160, originalPrice: 2542, image: 'https://cdn.dummyjson.com/product-images/smartphones/vivo-v9/thumbnail.webp', category: '电脑周边', description: 'The Vivo V9 is a smartphone known for its sleek de', features: ['smartphones', 'vivo'], inStock: true, rating: 3.6, sales: 296, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2016, name: 'Vivo X21', price: 3600, originalPrice: 4227, image: 'https://cdn.dummyjson.com/product-images/smartphones/vivo-x21/thumbnail.webp', category: '电脑周边', description: 'The Vivo X21 is a premium smartphone with a focus ', features: ['smartphones', 'vivo'], inStock: true, rating: 4.26, sales: 71, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2017, name: 'Bamboo Spatula', price: 58, originalPrice: 60, image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/bamboo-spatula/thumbnail.webp', category: '电脑周边', description: 'The Bamboo Spatula is a versatile kitchen tool mad', features: ['kitchen tools', 'utensils'], inStock: true, rating: 3.27, sales: 161, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2018, name: 'Black Aluminium Cup', price: 43, originalPrice: 50, image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/black-aluminium-cup/thumbnail.webp', category: '电脑周边', description: 'The Black Aluminium Cup is a stylish and durable c', features: ['drinkware', 'cups'], inStock: true, rating: 4.46, sales: 275, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2019, name: 'Black Whisk', price: 72, originalPrice: 79, image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/black-whisk/thumbnail.webp', category: '电脑周边', description: 'The Black Whisk is a kitchen essential for whiskin', features: ['kitchen tools', 'utensils'], inStock: true, rating: 3.9, sales: 269, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2020, name: 'Boxed Blender', price: 288, originalPrice: 309, image: 'https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/thumbnail.webp', category: '电脑周边', description: 'The Boxed Blender is a powerful and compact blende', features: ['kitchen appliances', 'blenders'], inStock: true, rating: 4.56, sales: 77, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2021, name: 'American Football', price: 143, originalPrice: 157, image: 'https://cdn.dummyjson.com/product-images/sports-accessories/american-football/1.webp', category: '影音数码', description: 'The American Football is a classic ball used in American football games. It is d', features: ['sports equipment', 'american football'], inStock: true, rating: 4.91, sales: 53, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2022, name: 'Baseball Ball', price: 64, originalPrice: 71, image: 'https://cdn.dummyjson.com/product-images/sports-accessories/baseball-ball/1.webp', category: '影音数码', description: 'The Baseball Ball is a standard baseball used in baseball games. It features a d', features: ['sports equipment', 'baseball'], inStock: true, rating: 2.57, sales: 117, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2023, name: 'Baseball Glove', price: 179, originalPrice: 197, image: 'https://cdn.dummyjson.com/product-images/sports-accessories/baseball-glove/1.webp', category: '电脑周边', description: 'The Baseball Glove is a protective glove worn by baseball players. It is designe', features: ['sports equipment', 'baseball'], inStock: true, rating: 3.96, sales: 56, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 2024, name: 'Basketball', price: 107, originalPrice: 118, image: 'https://cdn.dummyjson.com/product-images/sports-accessories/basketball/1.webp', category: '电脑周边', description: 'The Basketball is a standard ball used in basketball games. It is designed for d', features: ['sports equipment', 'basketball'], inStock: true, rating: 4.66, sales: 126, source: 'collected' as const, createdAt: '2026-05-15' },
// ===== 日式模板: 平板+家具 =====,
  { id: 3001, name: 'iPad Mini 2021 Starlight', price: 3600, originalPrice: 3731, image: 'https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/thumbnail.webp', category: '影音数码', description: 'The iPad Mini 2021 in Starlight is a compact and p', features: ['electronics', 'tablets'], inStock: true, rating: 3.18, sales: 191, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3002, name: 'Samsung Galaxy Tab S8 Plus Grey', price: 4320, originalPrice: 4895, image: 'https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/thumbnail.webp', category: '影音数码', description: 'The Samsung Galaxy Tab S8 Plus in Grey is a high-p', features: ['electronics', 'tablets'], inStock: true, rating: 4.68, sales: 236, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3003, name: 'Samsung Galaxy Tab White', price: 2520, originalPrice: 2979, image: 'https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-white/thumbnail.webp', category: '影音数码', description: 'The Samsung Galaxy Tab in White is a sleek and ver', features: ['electronics', 'tablets'], inStock: true, rating: 3.72, sales: 326, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3004, name: 'Annibale Colombo Bed', price: 13680, originalPrice: 14852, image: 'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp', category: '影音数码', description: 'The Annibale Colombo Bed is a luxurious and elegan', features: ['furniture', 'beds'], inStock: true, rating: 4.77, sales: 314, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3005, name: 'Annibale Colombo Sofa', price: 18000, originalPrice: 20592, image: 'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp', category: '影音数码', description: 'The Annibale Colombo Sofa is a sophisticated and c', features: ['furniture', 'sofas'], inStock: true, rating: 3.92, sales: 230, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3006, name: 'Bedside Table African Cherry', price: 2160, originalPrice: 2572, image: 'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp', category: '影音数码', description: 'The Bedside Table in African Cherry is a stylish a', features: ['furniture', 'bedside tables'], inStock: true, rating: 2.87, sales: 242, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3007, name: 'Knoll Saarinen Executive Conference Chai', price: 3600, originalPrice: 3672, image: 'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp', category: '影音数码', description: 'The Knoll Saarinen Executive Conference Chair is a', features: ['furniture', 'office chairs'], inStock: true, rating: 4.88, sales: 128, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3008, name: 'Wooden Bathroom Sink With Mirror', price: 5760, originalPrice: 6267, image: 'https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp', category: '影音数码', description: 'The Wooden Bathroom Sink with Mirror is a unique a', features: ['furniture', 'bathroom'], inStock: true, rating: 3.59, sales: 71, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3009, name: '300 Touring', price: 208800, originalPrice: 217110, image: 'https://cdn.dummyjson.com/product-images/vehicle/300-touring/thumbnail.webp', category: '影音数码', description: 'The 300 Touring is a stylish and comfortable sedan', features: ['sedans', 'vehicles'], inStock: true, rating: 4.05, sales: 212, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3010, name: 'Charger SXT RWD', price: 237600, originalPrice: 257154, image: 'https://cdn.dummyjson.com/product-images/vehicle/charger-sxt-rwd/thumbnail.webp', category: '影音数码', description: 'The Charger SXT RWD is a powerful and sporty rear-', features: ['sedans', 'sports cars', 'vehicles'], inStock: true, rating: 2.58, sales: 221, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3011, name: 'Dodge Hornet GT Plus', price: 180000, originalPrice: 184734, image: 'https://cdn.dummyjson.com/product-images/vehicle/dodge-hornet-gt-plus/thumbnail.webp', category: '电脑周边', description: 'The Dodge Hornet GT Plus is a compact and agile ha', features: ['hatchbacks', 'compact cars', 'vehicles'], inStock: true, rating: 2.65, sales: 296, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3012, name: 'Durango SXT RWD', price: 266400, originalPrice: 310196, image: 'https://cdn.dummyjson.com/product-images/vehicle/durango-sxt-rwd/thumbnail.webp', category: '电脑周边', description: 'The Durango SXT RWD is a spacious and versatile SU', features: ['suvs', 'vehicles'], inStock: true, rating: 4.07, sales: 335, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3013, name: 'Pacifica Touring', price: 230400, originalPrice: 264407, image: 'https://cdn.dummyjson.com/product-images/vehicle/pacifica-touring/thumbnail.webp', category: '电脑周边', description: 'The Pacifica Touring is a stylish and well-equippe', features: ['minivans', 'vehicles'], inStock: true, rating: 3.62, sales: 209, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3014, name: 'Apple', price: 14, originalPrice: 16, image: 'https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp', category: '电脑周边', description: 'Fresh and crisp apples, perfect for snacking or in', features: ['fruits'], inStock: true, rating: 4.19, sales: 74, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3015, name: 'Beef Steak', price: 94, originalPrice: 103, image: 'https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp', category: '电脑周边', description: 'High-quality beef steak, great for grilling or coo', features: ['meat'], inStock: true, rating: 4.47, sales: 308, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3016, name: 'Cat Food', price: 65, originalPrice: 71, image: 'https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp', category: '电脑周边', description: 'Nutritious cat food formulated to meet the dietary', features: ['pet supplies', 'cat food'], inStock: true, rating: 3.13, sales: 188, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3017, name: 'Chicken Meat', price: 72, originalPrice: 82, image: 'https://cdn.dummyjson.com/product-images/groceries/chicken-meat/thumbnail.webp', category: '电脑周边', description: 'Fresh and tender chicken meat, suitable for variou', features: ['meat'], inStock: true, rating: 3.19, sales: 341, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3018, name: 'Cooking Oil', price: 36, originalPrice: 39, image: 'https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp', category: '电脑周边', description: 'Versatile cooking oil suitable for frying, sautéin', features: ['cooking essentials'], inStock: true, rating: 4.8, sales: 80, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3019, name: 'Cucumber', price: 11, image: 'https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp', category: '电脑周边', description: 'Crisp and hydrating cucumbers, ideal for salads, s', features: ['vegetables'], inStock: true, rating: 4.07, sales: 302, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3020, name: 'Dog Food', price: 79, originalPrice: 87, image: 'https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp', category: '电脑周边', description: 'Specially formulated dog food designed to provide ', features: ['pet supplies', 'dog food'], inStock: true, rating: 4.55, sales: 263, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3021, name: 'Black & Brown Slipper', price: 143, originalPrice: 157, image: 'https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/1.webp', category: '影音数码', description: 'The Black & Brown Slipper is a comfortable and stylish choice for casual wear. F', features: ['footwear', 'slippers'], inStock: true, rating: 2.53, sales: 3, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3022, name: 'Calvin Klein Heel Shoes', price: 575, originalPrice: 631, image: 'https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/1.webp', category: '影音数码', description: 'Calvin Klein Heel Shoes are elegant and sophisticated, designed for formal occas', features: ['footwear', 'heel shoes'], inStock: true, rating: 4.92, sales: 110, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3023, name: 'Blue & Black Check Shirt', price: 215, originalPrice: 236, image: 'https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp', category: '电脑周边', description: 'The Blue & Black Check Shirt is a stylish and comfortable men\'s shirt featuring ', features: ['clothing', 'men\'s shirts'], inStock: true, rating: 3.64, sales: 72, source: 'collected' as const, createdAt: '2026-05-15' },
  { id: 3024, name: 'Gigabyte Aorus Men Tshirt', price: 179, originalPrice: 197, image: 'https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp', category: '电脑周边', description: 'The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts.', features: ['clothing', 'men\'s t-shirts'], inStock: true, rating: 3.18, sales: 141, source: 'collected' as const, createdAt: '2026-05-15' }
];

const initialOrders: Order[] = [
  {
    id: 'ORD-20260501-001',
    items: [
      { product: initialProducts[0], quantity: 1 },
      { product: initialProducts[4], quantity: 2 },
    ],
    total: 4440,
    status: 'delivered',
    createdAt: '2026-05-01',
    customer: '张三',
    email: 'zhangsan@example.com',
    address: '北京市朝阳区建国路88号',
    paymentMethod: '微信支付',
  },
  {
    id: 'ORD-20260510-002',
    items: [
      { product: initialProducts[2], quantity: 1 },
    ],
    total: 2560,
    status: 'shipped',
    createdAt: '2026-05-10',
    customer: '李四',
    email: 'lisi@example.com',
    address: '上海市浦东新区陆家嘴环路1000号',
    paymentMethod: '支付宝',
  },
  {
    id: 'ORD-20260512-003',
    items: [
      { product: initialProducts[1], quantity: 1 },
      { product: initialProducts[3], quantity: 1 },
    ],
    total: 1570,
    status: 'paid',
    createdAt: '2026-05-12',
    customer: '王五',
    email: 'wangwu@example.com',
    address: '深圳市南山区科技园路1号',
    paymentMethod: '信用卡',
  },
  {
    id: 'ORD-20260514-004',
    items: [
      { product: initialProducts[5], quantity: 1 },
    ],
    total: 12800,
    status: 'pending',
    createdAt: '2026-05-14',
    customer: '赵六',
    email: 'zhaoliu@example.com',
    address: '广州市天河区珠江新城路10号',
    paymentMethod: '微信支付',
  },
];

const initialCollectionTasks: CollectionTask[] = [
  {
    id: 'COL-001',
    name: '淘宝热门商品采集',
    apiEndpoint: 'https://api.taobao.com/v1/items/search',
    category: '服饰',
    status: 'completed',
    lastRun: '2026-05-14 08:30',
    itemsCollected: 156,
    schedule: '每天 08:00',
  },
  {
    id: 'COL-002',
    name: '京东数码产品采集',
    apiEndpoint: 'https://api.jd.com/v1/products/search',
    category: '数码',
    status: 'running',
    lastRun: '2026-05-15 10:15',
    itemsCollected: 89,
    schedule: '每小时',
  },
  {
    id: 'COL-003',
    name: '拼多多家居采集',
    apiEndpoint: 'https://api.pdd.com/v1/goods/search',
    category: '家居',
    status: 'idle',
    itemsCollected: 0,
    schedule: '每周一 09:00',
  },
];

const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [collectionTasks, setCollectionTasks] = useState<CollectionTask[]>(initialCollectionTasks);
  const [currentUser, setCurrentUser] = useState<StoreState['currentUser']>(null);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(() => {
    try {
      const saved = localStorage.getItem('registeredUsers');
      if (saved) return JSON.parse(saved);
    } catch { /* ignore */ }
    return [
      { id: 'u-001', name: '张三', email: 'zhangsan@example.com', password: 'zs123456', isAdmin: false, createdAt: '2026-05-01', phone: '13800138001' },
      { id: 'u-002', name: '李四', email: 'lisi@example.com', password: 'ls123456', isAdmin: false, createdAt: '2026-05-05', phone: '13800138002' },
      { id: 'u-003', name: '王五', email: 'wangwu@example.com', password: 'ww123456', isAdmin: false, createdAt: '2026-05-10' },
    ];
  });
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(loadSiteConfig);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.product.id !== productId));
    } else {
      setCart(prev =>
        prev.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const createOrder = useCallback((orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const id = `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(orders.length + 1).padStart(3, '0')}`;
    const newOrder: Order = {
      ...orderData,
      id,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'pending',
    };
    setOrders(prev => [newOrder, ...prev]);
    return id;
  }, [orders.length]);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status']) => {
    setOrders(prev =>
      prev.map(order => (order.id === orderId ? { ...order, status } : order))
    );
  }, []);

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...product,
      id: Math.max(...products.map(p => p.id), 0) + 1,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProducts(prev => [newProduct, ...prev]);
  }, [products]);

  const updateProduct = useCallback((id: number, product: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...product } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  const addCollectionTask = useCallback((task: Omit<CollectionTask, 'id' | 'status' | 'itemsCollected'>) => {
    const newTask: CollectionTask = {
      ...task,
      id: `COL-${String(collectionTasks.length + 1).padStart(3, '0')}`,
      status: 'idle',
      itemsCollected: 0,
    };
    setCollectionTasks(prev => [...prev, newTask]);
  }, [collectionTasks.length]);

  const updateCollectionTask = useCallback((id: string, updates: Partial<CollectionTask>) => {
    setCollectionTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const deleteCollectionTask = useCallback((id: string) => {
    setCollectionTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const importProducts = useCallback((items: Array<Partial<Product> & { name: string; price: number; category: string }>) => {
    const newProducts: Product[] = items.map((item, i) => {
      const maxId = Math.max(...products.map(p => p.id), 0);
      return {
        id: maxId + i + 1,
        name: item.name,
        price: item.price,
        originalPrice: item.originalPrice,
        image: item.image || '/images/1.jpg',
        category: item.category,
        description: item.description || item.name,
        features: item.features || ['CSV导入'],
        inStock: item.inStock !== undefined ? item.inStock : true,
        rating: item.rating || 4.5 + Math.random() * 0.5,
        sales: item.sales || 0,
        source: 'collected' as const,
        createdAt: new Date().toISOString().slice(0, 10),
      };
    });
    setProducts(prev => [...newProducts, ...prev]);
    return newProducts.length;
  }, [products]);

  const getThemeProducts = useCallback((theme: string) => {
    if (theme === 'editorial') return products.filter(p => p.id >= 1001 && p.id <= 1020);
    if (theme === 'brutalism') return products.filter(p => p.id >= 2001 && p.id <= 2020);
    if (theme === 'japanese') return products.filter(p => p.id >= 3001 && p.id <= 3020);
    return products.filter(p => p.id >= 1 && p.id <= 20);
  }, [products]);

  const login = useCallback((email: string, password: string) => {
    if (email === 'admin@next.store' && password === 'admin123') {
      setCurrentUser({ name: '管理员', email, isAdmin: true });
      return true;
    }
    const user = registeredUsers.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser({ name: user.name, email: user.email, isAdmin: user.isAdmin });
      return true;
    }
    return false;
  }, [registeredUsers]);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const register = useCallback((userData: { name: string; email: string; password: string; phone?: string }) => {
    if (registeredUsers.some(u => u.email === userData.email)) {
      return false;
    }
    const newUser: RegisteredUser = {
      id: `u-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone,
      isAdmin: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const next = [...registeredUsers, newUser];
    setRegisteredUsers(next);
    localStorage.setItem('registeredUsers', JSON.stringify(next));
    return true;
  }, [registeredUsers]);

  const deleteUser = useCallback((userId: string) => {
    const next = registeredUsers.filter(u => u.id !== userId);
    setRegisteredUsers(next);
    localStorage.setItem('registeredUsers', JSON.stringify(next));
  }, [registeredUsers]);

  const updateSiteConfig = useCallback((updates: Partial<SiteConfig>) => {
    setSiteConfig(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem('siteConfig', JSON.stringify(next));
      return next;
    });
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        collectionTasks,
        currentUser,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        createOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addCollectionTask,
        updateCollectionTask,
        deleteCollectionTask,
        importProducts,
        getThemeProducts,
        registeredUsers,
        login,
        logout,
        register,
        deleteUser,
        cartTotal,
        cartCount,
        siteConfig,
        updateSiteConfig,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
