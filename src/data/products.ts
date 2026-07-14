export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  imageHover?: string;
  category: string;
  categorySlug: string;
  soldCount?: number;
  isHot?: boolean;
  promoTag?: '2' | '3';
  frameImage?: string;
  colors?: { name: string; icon?: string }[];
  sizes?: string[];
  description?: string;
  gallery?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
}

const IMG = '/assets/images';
const PROD = `${IMG}/products`;
const THEME = 'https://theme.hstatic.net/200000881795/1001243022/14';

export const CATEGORIES = [
  { name: 'Đồ xuân hè', slug: 'do-xuan-he', count: 23, image: `${IMG}/season_coll_1_img_large.png` },
  { name: 'Đồ thu đông', slug: 'do-thu-dong', count: 9, image: `${IMG}/season_coll_3_img_large.png` },
  { name: 'Cốc bình', slug: 'coc-binh', count: 7, image: `${IMG}/season_coll_4_img_large.png` },
  { name: 'Lego', slug: 'lego', count: 9, image: `${IMG}/season_coll_5_img_large.png` },
  { name: 'Giày dép', slug: 'giay-dep', count: 1, image: `${IMG}/season_coll_6_img_large.png` },
  { name: 'Đồ lưu niệm', slug: 'do-luu-niem', count: 4, image: `${IMG}/season_coll_7_img_large.png` },
];

export const PROMO_ITEMS = [
  'Chuyển khoản với đơn hàng từ 500k trở lên (Bắt buộc)',
  'Đồng giá ship toàn quốc 30k',
  'Hỗ trợ trả lời thắc mắc qua fanpage chính thức',
  'Khuyến mãi trực tiếp trên giá sản phẩm',
  'Đổi trả nếu sản phẩm lỗi bất kì',
];

export const PRODUCTS: Product[] = [
  {
    id: '1073329246',
    slug: 'bomber-mixi',
    name: 'Bomber Mixi',
    brand: 'Mixi',
    price: 530000,
    image: `${PROD}/bomber-1.jpg`,
    imageHover: `${PROD}/bomber-2.jpg`,
    category: 'Đồ thu đông',
    categorySlug: 'do-thu-dong',
    soldCount: 156,
    isHot: true,
    sizes: ['M', 'L', 'XL', '2XL'],
    gallery: [
      `${PROD}/bomber-1.jpg`,
      `${PROD}/bomber-2.jpg`,
      `${PROD}/bomber-3.jpg`,
      `${PROD}/bomber-4.jpg`,
      `${PROD}/bomber-5.jpg`,
    ],
  },
  {
    id: '1054623179',
    slug: 'quan-dui-ni-01',
    name: 'Quần đùi nỉ 01',
    brand: 'Mixi',
    price: 190000,
    image: `${PROD}/quan1-1.jpg`,
    imageHover: `${PROD}/quan1-2.jpg`,
    category: 'Đồ xuân hè',
    categorySlug: 'do-xuan-he',
    soldCount: 89,
    isHot: true,
  },
  {
    id: '1054623189',
    slug: 'quan-dui-ni-02',
    name: 'Quần đùi nỉ 02',
    brand: 'Mixi',
    price: 190000,
    image: `${PROD}/quan2-1.jpg`,
    imageHover: `${PROD}/quan2-2.jpg`,
    category: 'Đồ xuân hè',
    categorySlug: 'do-xuan-he',
    soldCount: 72,
    isHot: true,
    promoTag: '3',
  },
  {
    id: '1054623199',
    slug: 'pad-chuot-mixigaming',
    name: 'Pad chuột MixiGaming',
    brand: 'Mixi',
    price: 290000,
    image: `${PROD}/pad1-1.png`,
    imageHover: `${PROD}/pad1-2.png`,
    category: 'Đồ lưu niệm',
    categorySlug: 'do-luu-niem',
    soldCount: 234,
    isHot: true,
    promoTag: '2',
  },
  {
    id: '1054623207',
    slug: 'pad-chuot-mixigaming-ma-02',
    name: 'Pad chuột MixiGaming Mã 02',
    brand: 'Mixi',
    price: 290000,
    image: `${PROD}/pad2-1.jpg`,
    imageHover: `${PROD}/pad2-2.jpg`,
    category: 'Đồ lưu niệm',
    categorySlug: 'do-luu-niem',
    soldCount: 198,
    isHot: true,
    promoTag: '2',
  },
  {
    id: '1054623212',
    slug: 'ao-ni-dai-tay-02',
    name: 'Áo nỉ dài tay 02',
    brand: 'Mixi',
    price: 270000,
    image: `${PROD}/ao2-1.jpg`,
    imageHover: `${PROD}/ao2-2.jpg`,
    category: 'Đồ thu đông',
    categorySlug: 'do-thu-dong',
    soldCount: 145,
    isHot: true,
  },
  {
    id: '1054623222',
    slug: 'ao-ni-dai-tay-01',
    name: 'Áo nỉ dài tay 01',
    brand: 'Mixi',
    price: 270000,
    image: `${PROD}/ao1-1.jpg`,
    imageHover: `${PROD}/ao1-2.jpg`,
    category: 'Đồ thu đông',
    categorySlug: 'do-thu-dong',
    soldCount: 167,
    isHot: true,
    promoTag: '2',
  },
  {
    id: '1054623338',
    slug: 'ao-phong-p504',
    name: 'Áo phông P504',
    brand: 'Mixi',
    price: 250000,
    image: `${PROD}/p504-1.jpg`,
    imageHover: `${PROD}/p504-2.jpg`,
    category: 'Đồ xuân hè',
    categorySlug: 'do-xuan-he',
    soldCount: 312,
    isHot: true,
  },
  {
    id: '1054623348',
    slug: 'ao-phong-p502',
    name: 'Áo phông P502',
    brand: 'Mixi',
    price: 250000,
    image: `${PROD}/p502-1.jpg`,
    imageHover: `${PROD}/p502-2.jpg`,
    category: 'Đồ xuân hè',
    categorySlug: 'do-xuan-he',
    soldCount: 278,
    isHot: true,
  },
  {
    id: '1054623358',
    slug: 'coc-mixi-1200ml',
    name: 'Cốc Mixi 1200ml',
    brand: 'Mixi',
    price: 250000,
    image: `${PROD}/coc-1.png`,
    imageHover: `${PROD}/coc-2.png`,
    category: 'Cốc bình',
    categorySlug: 'coc-binh',
    soldCount: 421,
    colors: [
      { name: 'Trắng' },
      { name: 'Đen' },
      { name: 'Đen quai hồng' },
      { name: 'Hồng quai đen' },
    ],
  },
  {
    id: '1054622700',
    slug: 'bo-ghep-hinh-mixi-mixi-block-ss1',
    name: 'Bộ Ghép Hình Mixi – Mixi Block SS1',
    brand: 'Mixi',
    price: 350000,
    image: `${PROD}/lego-ss1-1.jpg`,
    imageHover: `${PROD}/lego-ss1-2.jpg`,
    category: 'Lego',
    categorySlug: 'lego',
    soldCount: 120,
    promoTag: '2',
    frameImage: `${THEME}/frame_2.png?v=178`,
  },
  {
    id: '1054622715',
    slug: 'bo-ghep-hinh-mixi-mixi-block-ss2',
    name: 'Bộ Ghép Hình Mixi – Mixi Block SS2',
    brand: 'Mixi',
    price: 350000,
    image: `${PROD}/lego-ss2-1.jpg`,
    imageHover: `${PROD}/lego-ss2-2.jpg`,
    category: 'Lego',
    categorySlug: 'lego',
    soldCount: 98,
    promoTag: '3',
    frameImage: `${THEME}/frame_3.png?v=178`,
  },
  {
    id: '1054608951',
    slug: 'bo-ghep-hinh-mixi-mixi-block-ss3',
    name: 'Bộ Ghép Hình Mixi – Mixi Block SS3',
    brand: 'Mixi',
    price: 370000,
    image: `${PROD}/lego-ss3-1.png`,
    imageHover: `${PROD}/lego-ss3-2.jpg`,
    category: 'Lego',
    categorySlug: 'lego',
    soldCount: 85,
    promoTag: '3',
    frameImage: `${THEME}/frame_2.png?v=178`,
  },
  {
    id: '1054608330',
    slug: 'bo-ghep-hinh-mixi-mixi-block-ss4',
    name: 'Bộ Ghép Hình Mixi – Mixi Block SS4',
    brand: 'Mixi',
    price: 370000,
    image: `${PROD}/lego-ss4-1.png`,
    imageHover: `${PROD}/lego-ss4-2.png`,
    category: 'Lego',
    categorySlug: 'lego',
    soldCount: 76,
    promoTag: '3',
    frameImage: `${THEME}/frame_1.png?v=178`,
  },
  {
    id: '1054608502',
    slug: 'bo-ghep-hinh-mixi-mixi-block-ss5',
    name: 'Bộ Ghép Hình Mixi – Mixi Block SS5',
    brand: 'Mixi',
    price: 370000,
    image: `${PROD}/lego-ss5-1.png`,
    imageHover: `${PROD}/lego-ss5-2.png`,
    category: 'Lego',
    categorySlug: 'lego',
    soldCount: 64,
    promoTag: '3',
    frameImage: `${THEME}/frame_1.png?v=178`,
  },
];

export const HOT_PRODUCTS = PRODUCTS.filter((p) => p.isHot);

export const HOME_COLLECTION_TABS = {
  'product_top_1-tab-1': 'lego',
  'product_top_1-tab-2': 'do-xuan-he',
  'product_top_1-tab-3': 'do-thu-dong',
} as const;

export const LOOKBOOKS = [
  {
    image: `${IMG}/lookbook_1_image.jpg`,
    link: '/products/ao-3-lo-mixi-bl06',
    pos: { x: 9, y: 11 },
  },
  {
    image: `${IMG}/lookbook_2_image.jpg`,
    link: '/products/ao-3-lo-mixi-bl05',
    pos: { x: 7, y: 6 },
  },
  {
    image: `${IMG}/lookbook_3_image.jpg`,
    link: '/products/ao-3-lo-mixi-bl03',
    pos: { x: 6, y: 10 },
  },
];

export const INSTAGRAM = [
  { image: `${IMG}/insta_1_img.jpg`, link: 'https://www.instagram.com/p/CMM6ikxDM-r/' },
  { image: `${IMG}/insta_2_img.jpg`, link: 'https://www.instagram.com/p/CMM6ikxDM-r/' },
  { image: `${IMG}/insta_3_img.jpg`, link: 'https://www.instagram.com/p/CMM6ikxDM-r/' },
  { image: `${IMG}/insta_4_img.jpg`, link: 'https://www.instagram.com/p/CMM6ikxDM-r/' },
  { image: `${IMG}/insta_5_img.jpg`, link: 'https://www.instagram.com/p/CMM6ikxDM-r/' },
];

export const TESTIMONIALS = [
  {
    name: 'Trần Linh',
    text: 'Sản phẩm chất lượng, chất vải mềm mát mặc vào rất thoải mái và dễ hoạt động, giá cả hợp lý, giao hàng nhanh',
    avatar: `${IMG}/cus_review_avatar_1_compact.jpg`,
  },
  {
    name: 'Nguyên An',
    text: 'Sản phẩm đẹp, chất liệu tốt, mặc đúng size chuẩn, nhân viên phục vụ rất tận tình và chu đáo. 10 điểm!',
    avatar: `${IMG}/cus_review_avatar_2_compact.jpg`,
  },
  {
    name: 'Tuấn Trần',
    text: 'Giao hàng nhanh, anh shipper thân thiện. Sản phẩm đẹp, đã mua nhiều lần và sẽ tiếp tục ủng hộ shop',
    avatar: `${IMG}/cus_review_avatar_3_compact.jpg`,
  },
];

export const NAV_LINKS = [
  { label: 'Trang chủ', path: '/' },
  { label: 'Giới thiệu', path: '/pages/about-us' },
  {
    label: 'Sản phẩm',
    path: '/collections/all',
    icon: `${IMG}/menu_icon_3.png`,
    children: CATEGORIES.map((c) => ({ label: c.name, path: `/collections/${c.slug}` })),
  },
  { label: 'Blog', path: '/blogs/news' },
  { label: 'Liên hệ', path: '/pages/lien-he' },
  { label: 'Kiểm tra đơn hàng', path: '/pages/huong-dan-kiem-tra-don-hang' },
];

export function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN') + '₫';
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  if (categorySlug === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export const ASSETS = {
  logo: `${IMG}/logo.png`,
  sliderDesktop: `${IMG}/slider_1.jpg`,
  sliderMobile: `${IMG}/slider_1_large.jpg`,
  flashHot: `${IMG}/flashsale-hot.png`,
  promoIcon: `${IMG}/icon-product-promotion.png`,
  promoTag2: `${IMG}/promo_tag_2.png`,
  promoTag3: `${IMG}/promo_tag_3.png`,
  fireIcon: `${IMG}/fire-icon.svg`,
  imgtext1: `${IMG}/imgtext_1_img.jpg`,
  imgtext2: `${IMG}/imgtext_2_img.jpg`,
  policies: [
    `${IMG}/policies_icon_1.png`,
    `${IMG}/policies_icon_2.png`,
    `${IMG}/policies_icon_3.png`,
    `${IMG}/policies_icon_4.png`,
  ],
  facebook: `${IMG}/facebook.png`,
  instagram: `${IMG}/instagram.png`,
  logoBct: `${IMG}/logo_bct.png`,
  trustBadge: `${IMG}/footer_trustbadge.png`,
};
