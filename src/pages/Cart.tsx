import { Link } from 'react-router-dom';
import Breadcrumb from '../components/layout/Breadcrumb';
import ProductCard from '../components/ui/ProductCard';
import { useApp } from '../context/AppContext';
import { formatPrice, HOT_PRODUCTS } from '../data/products';
import { CART_EMPTY_IMG } from '../data/pageContent';

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart, cartTotal, cartCount } = useApp();
  const shipping = 30000;

  return (
    <>
      <Breadcrumb items={[{ label: 'Trang chủ', to: '/' }, { label: `Giỏ hàng (${cartCount})` }]} />

      <section className="main-cart-page main-container col1-layout mobile-tab active" id="cart-tab" data-title="Giỏ hàng">
        <div className="wrap_background_aside padding-top-15 margin-bottom-40 padding-left-0 padding-right-0 cartmbstyle">
          {cart.length === 0 ? (
            <div className="cart-empty container card border-0 py-2">
              <div className="alert green-alert section" role="alert">
                <div className="title-cart text-center">
                  <h1 className="d-none">Giỏ hàng</h1>
                  <div>
                    <img loading="lazy" src={CART_EMPTY_IMG} className="img-fluid" width={298} height={152} alt="" />
                  </div>
                  <h3>&ldquo;Hổng&rdquo; có gì trong giỏ hết</h3>
                  <p>Về trang cửa hàng để chọn mua sản phẩm bạn nhé!!</p>
                  <Link to="/collections/all" title="Mua sắm ngay" className="btn btn-main">
                    Mua sắm ngay
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="container card border-0 py-2">
              <div className="header-cart">
                <div className="title-cart d-none d-md-block">
                  <h1 className="title-head">Giỏ hàng của bạn</h1>
                </div>
              </div>
              <div className="header-cart-content">
                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className={`item-cart productid-${item.product.id}`}>
                    <div style={{ width: '18%' }} className="image">
                      <Link className="product-image a-left" title={item.product.name} to={`/products/${item.product.slug}`}>
                        <img loading="lazy" width={75} height="auto" alt={item.product.name} src={item.product.image} />
                      </Link>
                    </div>
                    <div style={{ width: '32%' }} className="a-center">
                      <h3 className="product-name">
                        <Link className="text2line link" to={`/products/${item.product.slug}`} title={item.product.name}>
                          {item.product.name}
                        </Link>
                      </h3>
                      {item.size && <span className="variant-title">{item.size}</span>}
                      <button
                        type="button"
                        className="remove-itemx remove-item-cart border-0 bg-transparent"
                        title="Xóa"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        <span>
                          <i className="fa fa-times" />
                        </span>
                      </button>
                    </div>
                    <div style={{ width: '17%' }} className="a-center">
                      <span className="cart-prices">
                        <span className="prices">{formatPrice(item.product.price)}</span>
                      </span>
                    </div>
                    <div style={{ width: '14%' }} className="a-center">
                      <div className="input_qty_pr">
                        <button
                          type="button"
                          className="reduced_pop items-count btn-minus"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <input
                          type="text"
                          maxLength={3}
                          readOnly
                          min={0}
                          className="check_number_here input-text number-sidebar input_pop"
                          value={item.quantity}
                        />
                        <button
                          type="button"
                          className="increase_pop items-count btn-plus"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div style={{ width: '14%' }} className="a-center">
                      <span className="cart-price">
                        <span className="price">{formatPrice(item.product.price * item.quantity)}</span>
                      </span>
                    </div>
                    <div style={{ width: '5%' }} className="a-center">
                      <button
                        type="button"
                        className="remove-itemx remove-item-cart border-0 bg-transparent"
                        title="Xóa"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        <span>
                          <i className="fa fa-trash-alt" />
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="totals clearfix">
                <div className="totals-item totals-item-total">
                  <div className="totals-item-label">Tổng tiền:</div>
                  <div className="totals-item-value">{formatPrice(cartTotal + shipping)}</div>
                </div>
                <p className="text-muted small">(Đã bao gồm phí ship {formatPrice(shipping)})</p>
              </div>
              <div className="section continued">
                <Link to="/checkout" className="btn-checkout-cart button_checkfor_buy">
                  Tiến hành thanh toán
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section mobile-tab" id="product-tab" data-title=" Có thể bạn sẽ thích">
        <div className="container card py-md-4 px-md-4">
          <div className="title_module heading-bar d-none d-sm-flex justify-content-between align-items-center">
            <h2 className="bf_flower heading-bar__title">
              <Link className="link" to="/collections/hot-products" title=" Có thể bạn sẽ thích">
                {' '}
                Có thể bạn sẽ thích
              </Link>
            </h2>
          </div>
          <div className="row recent-view-list slickrelated">
            {HOT_PRODUCTS.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} variant="collection" grid="home" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
