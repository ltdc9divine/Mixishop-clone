# MixiShop Clone

Pixel-perfect frontend clone of [MixiShop](https://shop.mixigaming.com/) built with React, TypeScript, and Vite.

## Features

- 16 fully routed pages matching the original site structure
- Design tokens extracted from live site (Mulish font, colors, layout)
- Reusable Header & Footer components
- Cart, wishlist, auth & address book with localStorage persistence
- Responsive layout (mobile, tablet, desktop)

## Pages

| Page | Route |
|------|-------|
| Trang chủ | `/` |
| Giới thiệu | `/pages/about-us` |
| Danh sách sản phẩm | `/collections/all` |
| Blog | `/blogs/news` |
| Liên hệ | `/pages/lien-he` |
| Chính sách bảo mật | `/pages/chinh-sach-bao-mat` |
| Kiểm tra đơn hàng | `/pages/huong-dan-kiem-tra-don-hang` |
| Chi tiết sản phẩm | `/products/:slug` |
| Đăng ký | `/account/register` |
| Đăng nhập | `/account/login` |
| Profile | `/account` |
| Giỏ hàng | `/cart` |
| Tìm kiếm | `/search` |
| Wishlist | `/pages/wishlist` |
| Sổ địa chỉ | `/account/addresses` |
| Thanh toán | `/checkout` |

## Getting Started

```bash
cd mixishop-clone
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Design System

CSS variables mirror the original Haravan theme:

- Primary: `#080808`
- Price: `#155BF6`
- Footer: `#14B8B9`
- Add to cart: `#155BF6`
- Font: Mulish (400, 600, 700, 800)
