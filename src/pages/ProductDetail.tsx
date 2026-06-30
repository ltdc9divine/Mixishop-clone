import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import Breadcrumb from '../components/layout/Breadcrumb';
import ProductCard from '../components/ui/ProductCard';
import { useApp } from '../context/AppContext';
import {
  ASSETS,
  PROMO_ITEMS,
  formatPrice,
  getProductBySlug,
  PRODUCTS,
} from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes?.[0]);
  const [qty, setQty] = useState(1);

  if (!product) return <Navigate to="/collections/all" replace />;

  const gallery = product.gallery?.length ? product.gallery : [product.image, product.imageHover].filter(Boolean) as string[];
  const inWishlist = isInWishlist(product.id);
  const related = PRODUCTS.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 6);

  const handleAddToCart = () => {
    addToCart(product, qty, selectedSize);
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Sản phẩm', to: '/collections/all' },
          { label: product.name },
        ]}
      />
      <section className="product details-main">
        <section className="section mt-0 mb-lg-4 mb-3 mb-sm-0">
          <div className="container">
            <div className="section wrap-padding-15 wp_product_main m-0">
              <div className="details-product fixed-layout">
                <div className="row m-sm-0">
                  <div className="product-detail-left product-images bg-white py-3 col-12 col-lg-6 overflow-hidden thumbs-on-mobile--show">
                    <div className="section slickthumb_relative_product_1">
                      <div id="gallery_02" className="slider-nav slickproduct thumb_product_details">
                        {gallery.map((img, i) => (
                          <div key={img} className="item" data-img={img}>
                            <button type="button" className="border-0 bg-transparent p-0" onClick={() => setSelectedImage(i)}>
                              <img className="img-fluid" src={img} alt={product.name} loading="lazy" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="share-group d-flex justify-content-center align-items-center mt-3">
                        <strong className="share-group__heading mr-3">Chia sẻ</strong>
                        <div className="share-group__list">
                          <a className="share-group__item facebook" target="_blank" rel="noreferrer" href={`http://www.facebook.com/sharer.php?u=https://shop.mixigaming.com/products/${product.slug}`}>
                            <i className="fab fa-facebook-f" />
                          </a>
                          <a className="share-group__item pinterest" target="_blank" rel="noreferrer" href={`http://pinterest.com/pin/create/button/?url=https://shop.mixigaming.com/products/${product.slug}`}>
                            <i className="fab fa-pinterest-p" />
                          </a>
                          <a className="share-group__item twitter" target="_blank" rel="noreferrer" href={`http://twitter.com/share?text=https://shop.mixigaming.com/products/${product.slug}`}>
                            <i className="fab fa-twitter" />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="pt-0 col_large_default large-image">
                      <div id="gallery_1" className="slider-for">
                        <div className="item">
                          <a className="d-block pos-relative embed-responsive embed-responsive-2by3" href={gallery[selectedImage]} title={product.name}>
                            <picture>
                              <img
                                loading="lazy"
                                className="img-fluid"
                                style={{ ['--image-scale' as string]: 1 }}
                                src={gallery[selectedImage]}
                                alt={product.name}
                                width={600}
                                height={600}
                              />
                            </picture>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-xs-12 col-lg-6 details-pro bg-white py-3 mt-3 mt-lg-0 px-3">
                    <div className="d-flex justify-content-between">
                      <h1 className="title-product">{product.name}</h1>
                      <button
                        type="button"
                        className={`js-wishlist btn-wishlist btn-wishlist-detail js-wishlist-detail${inWishlist ? ' active' : ''}`}
                        onClick={() => toggleWishlist(product)}
                      >
                        <i className="fas fa-heart" />
                        <i className="far fa-heart" />
                        <div className="wishlist-tooltip">
                          <span>Bỏ yêu thích</span>
                          <span>Yêu thích</span>
                        </div>
                      </button>
                    </div>

                    <form id="add-to-cart-form" className="form_background margin-bottom-0" onSubmit={(e) => e.preventDefault()}>
                      <div className="group-status">
                        <span className="first_status mr-2">
                          Thương hiệu:
                          <span className="status_name">
                            <Link to="/collections/all" className="text-primary" title={product.brand}>
                              {product.brand}
                            </Link>
                          </span>
                        </span>
                        <span className="first_status product_sku">
                          Mã sản phẩm:
                          <span className="status_name product-sku">Đang cập nhật</span>
                        </span>
                      </div>

                      <div className="price-box">
                        <span className="special-price">
                          <span className="price product-price">{formatPrice(product.price)}</span>
                        </span>
                      </div>

                      <div className="product-promotion rounded-sm" id="ega-salebox">
                        <h3 className="product-promotion__heading rounded-sm d-inline-flex align-items-center">
                          <img src={ASSETS.promoIcon} alt={product.name} width={22} height={22} className="mr-2" />
                          KHUYẾN MÃI - ƯU ĐÃI
                        </h3>
                        <ul className="promotion-box">
                          {PROMO_ITEMS.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      {product.sizes && product.sizes.length > 0 && (
                        <div className="swatch-div">
                          <div className="swatch clearfix" data-option-index="0">
                            <div className="header">
                              <span>
                                Kích thước: <span className="swatch-value">{selectedSize}</span>
                              </span>
                            </div>
                            <div className="swatch-element-list">
                              {product.sizes.map((size) => {
                                const soldout = size !== 'M';
                                return (
                                  <div key={size} className="position-relative">
                                    <div
                                      data-value={size}
                                      className={`swatch-element ${size} ${soldout ? 'soldout' : 'available'}`}
                                    >
                                      <input
                                        id={`swatch-0-${size.toLowerCase()}`}
                                        type="radio"
                                        name="option-0"
                                        value={size}
                                        checked={selectedSize === size}
                                        disabled={soldout}
                                        onChange={() => setSelectedSize(size)}
                                      />
                                      <label htmlFor={`swatch-0-${size.toLowerCase()}`}>{size}</label>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex-quantity">
                        <div className="input-group-btn">
                          <span className="quantity-label">Số lượng:</span>
                          <div className="input_qty_pr">
                            <button type="button" className="btn-minus reduced_pop items-count" onClick={() => setQty(Math.max(1, qty - 1))}>
                              -
                            </button>
                            <input type="text" className="input-text number-sidebar input_pop" readOnly value={qty} />
                            <button type="button" className="btn-plus increase_pop items-count" onClick={() => setQty(qty + 1)}>
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="btn-mixed clearfix">
                        <button type="button" className="btn btn-lg btn-addToCart btn-main--primary" onClick={handleAddToCart}>
                          Thêm vào giỏ
                        </button>
                        <Link to="/checkout" className="btn btn-lg btn-buyNow btn-main ml-2" onClick={handleAddToCart}>
                          Mua ngay
                        </Link>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section">
            <div className="container">
              <div className="title_module heading-bar d-flex justify-content-between align-items-center mb-3">
                <h2 className="bf_flower heading-bar__title">Sản phẩm liên quan</h2>
              </div>
              <div className="row">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} variant="collection" grid="home" />
                ))}
              </div>
            </div>
          </section>
        )}
      </section>
    </>
  );
}
