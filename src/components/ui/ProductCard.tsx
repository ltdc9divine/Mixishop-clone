import { Link } from 'react-router-dom';
import type { Product } from '../../data/products';
import { formatPrice, PROMO_ITEMS, ASSETS } from '../../data/products';
import { useApp } from '../../context/AppContext';

interface ProductCardProps {
  product: Product;
  variant?: 'flashsale' | 'collection';
  grid?: 'home' | 'collection' | 'flashsale';
  showSoldBar?: boolean;
}

function gridClassName(grid: ProductCardProps['grid'], variant: ProductCardProps['variant']) {
  if (grid === 'flashsale' || variant === 'flashsale') {
    return 'flashsale__item col-12 col-xl-15';
  }
  if (grid === 'collection') {
    return 'col-6 col-sm-3 col-md-3 col-lg-3 product-col';
  }
  return 'col-12 col-xl-15 product-col';
}

export default function ProductCard({
  product,
  variant = 'collection',
  grid,
  showSoldBar = variant === 'flashsale',
}: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useApp();
  const inWishlist = isInWishlist(product.id);
  const promoImg =
    product.promoTag === '3' ? ASSETS.promoTag3 : ASSETS.promoTag2;

  return (
    <div className={gridClassName(grid, variant)}>
      <div className="item_product_main">
        <form className="variants product-action" onSubmit={(e) => e.preventDefault()}>
          <div className="product-thumbnail pos-relative">
            <Link
              className="image_thumb pos-relative embed-responsive embed-responsive-2by3"
              to={`/products/${product.slug}`}
              title={product.name}
            >
              {product.frameImage && (
                <img
                  className="product-frame"
                  loading="lazy"
                  src={product.frameImage}
                  alt={product.name}
                  style={{ ['--image-scale' as string]: 1 }}
                />
              )}
              <img
                loading="lazy"
                className="img-fetured"
                width={480}
                height={480}
                style={{ ['--image-scale' as string]: 1 }}
                src={product.image}
                alt={product.name}
              />
              {product.imageHover && (
                <img
                  loading="lazy"
                  className="product-thumbnail__img product-thumbnail__img--secondary"
                  width={480}
                  height={480}
                  style={{ ['--image-scale' as string]: 1 }}
                  src={product.imageHover}
                  alt={product.name}
                />
              )}
            </Link>
            <div className="action-bar">
              <Link
                to={`/products/${product.slug}`}
                className="action-child btn-circle btn-views btn_view btn right-to m-0"
              >
                <i className="fas fa-shopping-cart" />
                <span className="action-name">Tùy chọn</span>
              </Link>
              <Link
                to={`/products/${product.slug}`}
                data-handle={product.slug}
                className="action-child xem_nhanh btn-circle btn-views btn_view btn right-to quick-view"
              >
                <i className="fas fa-eye" />
                <span className="action-name">Xem nhanh</span>
              </Link>
            </div>
          </div>

          <div className="product-info has-wishlist">
            <span className="product-vendor">{product.brand}</span>
            <button
              type="button"
              className={`js-wishlist btn-wishlist${inWishlist ? ' js-inWishlist' : ''}`}
              data-id={product.id}
              data-handle={product.slug}
              data-title={product.name}
              onClick={() => toggleWishlist(product)}
              aria-label={inWishlist ? 'Bỏ yêu thích' : 'Yêu thích'}
            >
              <i className="fas fa-heart" />
              <i className="far fa-heart" />
              <div className="wishlist-tooltip">
                <span>Bỏ yêu thích</span>
                <span>Yêu thích</span>
              </div>
            </button>

            <div className="product-name">
              <Link className="link" to={`/products/${product.slug}`} title={product.name}>
                {product.name}
              </Link>
            </div>

            <div className="product-item-cta position-relative">
              <div className="price-box">
                <span className="price">{formatPrice(product.price)}</span>
              </div>
            </div>

            {product.colors && product.colors.length > 0 && (
              <div className="item-color-chosen">
                {product.colors.map((c) => (
                  <div key={c.name} className="color-dot" title={c.name} />
                ))}
              </div>
            )}

            {product.promoTag && (
              <span
                className="product-promo-tag product-promo-tag--2 product-promo-tag--image"
                style={{
                  ['--color' as string]: '#080808',
                  ['--background' as string]: 'transparent',
                  ['--border-color' as string]:
                    product.promoTag === '3' ? '#ff1010' : 'transparent',
                }}
              >
                <img src={promoImg} alt={product.name} />
              </span>
            )}

            <div className="product-promotion hidden" id={`ega-salebox-${product.id}`}>
              <span className="product-promotion__heading rounded-sm d-inline-flex align-items-center">
                <img
                  alt="KHUYẾN MÃI - ƯU ĐÃI"
                  src={ASSETS.promoIcon}
                  width={16}
                  height={16}
                  className="mr-2"
                />
                KHUYẾN MÃI - ƯU ĐÃI
              </span>
              <ul className="promotion-box">
                {PROMO_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </form>

        {showSoldBar && product.soldCount !== undefined && (
          <div className="flashsale__bottom" style={{ display: 'none' }}>
            <div className="flashsale__progressbar style2">
              <div
                className="flashsale___percent"
                style={{ width: `${Math.min(90, 50 + (product.soldCount % 40))}%` }}
              />
              <div className="flashsale__label">
                <img src={ASSETS.fireIcon} alt="" />
                Đã bán <b className="flashsale__sold-qty">{product.soldCount}</b> sản phẩm
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
