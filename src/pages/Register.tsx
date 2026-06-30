import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/layout/Breadcrumb';
import { useApp } from '../context/AppContext';

export default function Register() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({ lastName, firstName, phone, email, password });
    navigate('/account');
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Tài khoản', to: '/account' },
          { label: 'Đăng ký' },
        ]}
      />
      <section className="section">
        <div className="container margin-bottom-20 card py-2">
          <div className="wrap_background_aside margin-bottom-40 page_login">
            <div className="heading-bar text-center">
              <h1 className="title_page mb-0">Đăng ký tài khoản</h1>
              <span className="or">
                Bạn đã có tài khoản ? Đăng nhập
                <Link to="/account/login" style={{ textDecoration: 'underline' }} className="btn-link-style btn-style margin-right-0">
                  tại đây
                </Link>
              </span>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-5 offset-md-3 py-3 mx-auto">
                <div className="page-login py-3">
                  <div id="login">
                    <h2 className="text-center">Thông tin cá nhân</h2>
                    <form id="create_customer" onSubmit={handleSubmit}>
                      <div className="form-signup clearfix">
                        <div className="row">
                          <div className="col-md-12">
                            <fieldset className="form-group">
                              <label>
                                Họ <span className="required">*</span>
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-lg"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                name="customer[last_name]"
                                id="lastName"
                                placeholder="Họ"
                                required
                              />
                            </fieldset>
                          </div>
                          <div className="col-md-12">
                            <fieldset className="form-group">
                              <label>
                                Tên <span className="required">*</span>
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-lg"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                name="customer[first_name]"
                                id="firstName"
                                placeholder="Tên"
                                required
                              />
                            </fieldset>
                          </div>
                          <div className="col-md-12">
                            <fieldset className="form-group">
                              <label>
                                Số điện thoại <span className="required">*</span>
                              </label>
                              <input
                                placeholder="Số điện thoại"
                                type="text"
                                pattern="\d+"
                                id="Phone"
                                className="form-control form-control-comment form-control-lg"
                                name="customer[phone]"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                              />
                            </fieldset>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-12">
                            <fieldset className="form-group">
                              <label>
                                Email <span className="required">*</span>
                              </label>
                              <input
                                type="email"
                                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$"
                                className="form-control form-control-lg"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                name="customer[email]"
                                id="email"
                                placeholder="Email"
                                required
                              />
                            </fieldset>
                          </div>
                          <div className="col-md-12">
                            <fieldset className="form-group">
                              <label>
                                Mật khẩu <span className="required">*</span>{' '}
                              </label>
                              <input
                                type="password"
                                className="form-control form-control-lg"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                name="customer[password]"
                                id="password"
                                placeholder="Mật khẩu"
                                required
                              />
                            </fieldset>
                          </div>
                        </div>
                        <div className="section margin-top-10 button_bottom mt-3">
                          <button type="submit" className="btn btn-style btn_register btn-block">
                            Đăng ký
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
