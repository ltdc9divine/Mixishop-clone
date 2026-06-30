import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/layout/Breadcrumb';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';

export default function Checkout() {
  const { cart, cartTotal, user, clearCart } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState(user ? `${user.lastName} ${user.firstName}` : '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const shipping = 30000;

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Đặt hàng thành công! Cảm ơn bạn đã mua hàng tại MixiShop.');
    clearCart();
    navigate('/');
  };

  return (
    <>
      <Breadcrumb items={[{ label: 'Trang chủ', to: '/' }, { label: 'Giỏ hàng', to: '/cart' }, { label: 'Thanh toán' }]} />
      <section className="main-cart-page section">
        <div className="container card py-3">
          <h1 className="title_page mb-4">Thanh toán</h1>
          <div className="row">
            <div className="col-lg-7">
              <form onSubmit={handleSubmit} className="form-signup clearfix">
                <h2 className="title-head h5 mb-3">Thông tin giao hàng</h2>
                <fieldset className="form-group">
                  <label>
                    Họ và tên <span className="required">*</span>
                  </label>
                  <input className="form-control form-control-lg" required value={name} onChange={(e) => setName(e.target.value)} />
                </fieldset>
                <fieldset className="form-group">
                  <label>
                    Số điện thoại <span className="required">*</span>
                  </label>
                  <input className="form-control form-control-lg" required pattern="\d+" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </fieldset>
                <fieldset className="form-group">
                  <label>
                    Email <span className="required">*</span>
                  </label>
                  <input type="email" className="form-control form-control-lg" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </fieldset>
                <fieldset className="form-group">
                  <label>
                    Địa chỉ <span className="required">*</span>
                  </label>
                  <input className="form-control form-control-lg" required value={address} onChange={(e) => setAddress(e.target.value)} />
                </fieldset>
                <fieldset className="form-group">
                  <label>Ghi chú</label>
                  <textarea className="form-control form-control-lg" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
                </fieldset>
                <button type="submit" className="btn btn-style btn-block">
                  Hoàn tất đơn hàng
                </button>
              </form>
            </div>
            <div className="col-lg-5">
              <div className="cart-summary bg-light p-3 rounded">
                <h2 className="title-head h5 mb-3">Đơn hàng</h2>
                {cart.map((item) => (
                  <div key={item.product.id} className="d-flex justify-content-between mb-2">
                    <span>
                      {item.product.name} x{item.quantity}
                    </span>
                    <span>{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <span>Tạm tính</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Phí vận chuyển</span>
                  <span>{formatPrice(shipping)}</span>
                </div>
                <div className="d-flex justify-content-between font-weight-bold">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(cartTotal + shipping)}</span>
                </div>
                <Link to="/cart" className="btn btn-link-style d-block mt-3 text-center">
                  Quay lại giỏ hàng
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
