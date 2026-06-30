import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/layout/Breadcrumb';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showRecover, setShowRecover] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password)) {
      navigate('/account');
    } else {
      setError('Email hoặc mật khẩu không đúng.');
    }
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Tài khoản', to: '/account' },
          { label: 'Đăng nhập' },
        ]}
      />
      <section className="section">
        <div className="container margin-bottom-20 card py-20">
          <div className="wrap_background_aside margin-bottom-40 page_login">
            <div className="heading-bar text-center">
              <h1 className="title_page mb-0">Đăng nhập tài khoản</h1>
              <p className="mb-0">
                Bạn chưa có tài khoản ?
                <Link to="/account/register" className="btn-link-style btn-register" style={{ textDecoration: 'underline' }}>
                  {' '}
                  Đăng ký tại đây
                </Link>
              </p>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-5 offset-md-3 py-3 mx-auto">
                <div className="page-login">
                  {!showRecover ? (
                    <div id="login">
                      <form id="customer_login" onSubmit={handleSubmit}>
                        {error && (
                          <div className="form-signup margin-bottom-15" style={{ color: 'red' }}>
                            {error}
                          </div>
                        )}
                        <div className="form-signup clearfix">
                          <fieldset className="form-group">
                            <label>
                              Email <span className="required">*</span>
                            </label>
                            <input
                              type="email"
                              pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$"
                              className="form-control"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              name="email"
                              id="customer_email"
                              placeholder="Email"
                              required
                            />
                          </fieldset>
                          <fieldset className="form-group">
                            <label>
                              Mật khẩu <span className="required">*</span>{' '}
                            </label>
                            <input
                              type="password"
                              className="form-control"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              name="password"
                              id="customer_password"
                              placeholder="Mật khẩu"
                              required
                            />
                            <small className="d-block my-2">
                              Quên mật khẩu? Nhấn vào
                              <button
                                type="button"
                                className="btn-link-style text-primary border-0 bg-transparent p-0"
                                onClick={() => setShowRecover(true)}
                              >
                                {' '}
                                đây{' '}
                              </button>
                            </small>
                          </fieldset>
                          <div className="pull-xs-left button_bottom a-center mb-3">
                            <button className="btn btn-block btn-style btn-login" type="submit">
                              Đăng nhập
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div id="recover-password" className="form-signup page-login text-center">
                      <h2>Đặt lại mật khẩu</h2>
                      <p>Chúng tôi sẽ gửi cho bạn một email để kích hoạt việc đặt lại mật khẩu.</p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          alert('Email đặt lại mật khẩu đã được gửi!');
                          setShowRecover(false);
                        }}
                      >
                        <div className="form-signup clearfix">
                          <fieldset className="form-group">
                            <input
                              type="email"
                              pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$"
                              className="form-control form-control-lg"
                              name="Email"
                              id="recover-email"
                              placeholder="Email"
                              required
                            />
                          </fieldset>
                        </div>
                        <div className="action_bottom my-3">
                          <input className="btn btn-style btn-recover btn-block" type="submit" value="Lấy lại mật khẩu" />
                          <button
                            type="button"
                            className="btn btn-style link btn-style-active border-0 bg-transparent"
                            onClick={() => setShowRecover(false)}
                          >
                            Quay lại
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
