import { Link } from 'react-router-dom';
import { ASSETS } from '../../data/products';

export default function Footer() {
  return (
    <footer>
      <div className="mid-footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="footer-block footer-click">
                <div className="single-contact">
                  <i className="fa fa-map-marker-alt" />
                  <div className="content">
                    Địa chỉ:{' '}
                    <span>
                      Số 48 ngách 26 ngõ Thái Thịnh 2, Phường Thịnh Quang, Quận Đống Đa, Thành
                      phố Hà Nội, Việt Nam. Tên hộ kinh doanh: Hộ kinh doanh Độ Trang
                    </span>
                  </div>
                </div>
                <div className="single-contact">
                  <i className="fa fa-mobile-alt" />
                  <div className="content">
                    Số điện thoại:{' '}
                    <a
                      className="link"
                      title="08 2222 1992"
                      href="tel:0822221992"
                    >
                      08 2222 1992 / Mã số hộ kinh doanh: 8372170944 / Mã số đăng kí hộ kinh
                      doanh : 01E8029746 / Đăng ký lần đầu: Ngày 12 tháng 06 năm 2020 / Đăng
                      ký thay đổi lần thứ 4: Ngày 12 tháng 12 năm 2024
                    </a>
                  </div>
                </div>
                <div className="single-contact">
                  <i className="fa fa-envelope" />
                  <div className="content">
                    Email:{' '}
                    <a className="link" href="mailto:Mixiishop@gmail.com">
                      Mixiishop@gmail.com
                    </a>
                  </div>
                </div>
                <div id="copyright" className="fot_copyright mt-3" />
              </div>
            </div>
            <div className="col-lg-9">
              <div className="row">
                <div className="col-lg-4">
                  <div className="footer-block footer-click">
                    <h3 className="footer-title title-menu clicked">
                      CHÍNH SÁCH
                      <i className="fa fa-angle-down d-md-none d-inline-block" />
                    </h3>
                    <ul className="list-menu toggle-mn">
                      <li className="li_menu"><Link className="link" to="/">Trang chủ</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/about-us">Giới thiệu</Link></li>
                      <li className="li_menu"><Link className="link" to="/collections/all">Sản phẩm</Link></li>
                      <li className="li_menu"><Link className="link" to="/blogs/news">Blog</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/lien-he">Liên hệ</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/huong-dan-kiem-tra-don-hang">Kiểm tra đơn hàng</Link></li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="footer-block footer-click">
                    <h3 className="footer-title title-menu clicked">
                      HỖ TRỢ KHÁCH HÀNG
                      <i className="fa fa-angle-down d-md-none d-inline-block" />
                    </h3>
                    <ul className="list-menu toggle-mn">
                      <li className="li_menu"><Link className="link" to="/search">Tìm kiếm</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/chinh-sach-bao-mat">Chính sách bảo mật</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/chinh-sach-bao-mat">Điều khoản dịch vụ</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/huong-dan-kiem-tra-don-hang">Hướng dẫn kiểm tra đơn hàng</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/chinh-sach-bao-mat">CHÍNH SÁCH GIAO NHẬN</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/chinh-sach-bao-mat">Chính sách thanh toán</Link></li>
                      <li className="li_menu"><Link className="link" to="/pages/chinh-sach-bao-mat">Chính sách đổi trả</Link></li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="footer-block footer-click">
                    <h3 className="footer-title title-menu">ĐĂNG KÝ NHẬN TIN</h3>
                    <div className="form_register">
                      <div className="custom-input-group mb-3 form_newsletter form_newsletter_customer">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                          <div className="input-group">
                            <input
                              className="form-control input-group-field"
                              aria-label="Địa chỉ Email"
                              type="email"
                              placeholder="Nhập địa chỉ email"
                              required
                              autoComplete="off"
                            />
                            <div className="input-group-btn btn-action">
                              <button className="h-100 btn text-white button_subscribe subscribe" type="submit">
                                Đăng ký
                              </button>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                    <ul className="follow_option d-flex flex-wrap align-items-center list-unstyled mt-2">
                      <li>
                        <a
                          className="facebook link"
                          href="https://www.facebook.com/profile.php?id=100076687362461"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Theo dõi Facebook MixiShop"
                        >
                          <img src={ASSETS.facebook} loading="lazy" width={32} height={32} alt="facebook" />
                        </a>
                      </li>
                      <li>
                        <a
                          className="instgram link"
                          href="https://www.instagram.com/mixi.shop/"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Theo dõi instgram MixiShop"
                        >
                          <img src={ASSETS.instagram} loading="lazy" width={32} height={32} alt="instgram" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-4">
                  <a
                    className="d-inline-block mt-3"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="http://online.gov.vn/Website/chi-tiet-135108"
                    title="Logo bộ công thương"
                  >
                    <img
                      className="img-fluid"
                      loading="lazy"
                      src={ASSETS.logoBct}
                      width={350}
                      height={50}
                      alt="Logo bộ công thương"
                    />
                  </a>
                </div>
                <div className="col-lg-4">
                  <div className="trustbadge-wrap mt-4">
                    <div className="product-trustbadge d-flex flex-wrap align-items-center">
                      <Link to="/collections/all" title="Phương thức thanh toán">
                        <img className="img-fluid" loading="lazy" src={ASSETS.trustBadge} alt="Phương thức thanh toán" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
