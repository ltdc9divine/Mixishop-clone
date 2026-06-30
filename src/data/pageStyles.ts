const THEME = 'https://theme.hstatic.net/200000881795/1001243022/14';

export const PAGE_STYLES: Record<string, string[]> = {
  home: [],
  page: [`${THEME}/page-style.css?v=178`],
  collection: [`${THEME}/collection-style.css?v=178`, `${THEME}/sidebar-style.css?v=178`],
  product: [`${THEME}/product-style.css?v=178`, `${THEME}/lightbox.css?v=178`, `${THEME}/coupon.css?v=178`],
  cart: [`${THEME}/cartpage.css?v=178`, `${THEME}/coupon.css?v=178`],
  account: [`${THEME}/account-style.css?v=178`],
  contact: [`${THEME}/contact-style.css?v=178`],
  blog: [`${THEME}/blog-article-style.css?v=178`],
  search: [`${THEME}/searchpage.css?v=178`],
  wishlist: [`${THEME}/wishlist-style.css?v=178`],
  checkout: [`${THEME}/cartpage.css?v=178`, `${THEME}/account-style.css?v=178`],
};

export const BODY_IDS: Record<string, string> = {
  home: 'template-index',
  page: 'template-page',
  'page.contact': 'template-page.contact',
  collection: 'template-collection',
  product: 'template-product',
  cart: 'template-cart',
  account: 'template-customers[login]',
  register: 'template-customers[register]',
  profile: 'template-customers[account]',
  addresses: 'template-customers[addresses]',
  blog: 'template-blog',
  search: 'template-search',
  wishlist: 'template-page',
  checkout: 'template-cart',
};
