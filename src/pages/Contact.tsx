import { useState } from 'react';
import Breadcrumb from '../components/layout/Breadcrumb';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <Breadcrumb items={[{ label: 'Trang chủ', to: '/' }, { label: 'Liên hệ' }]} />
      <section className="page_contact section">
        <div className="container py-3">
          <div className="row">
            <div className="col-lg-6 col-12">
              <div className="left-contact px-lg-2">
                <h1 className="title_page mb-3">MixiShop Liên Hệ</h1>
                <div className="single-contact">
                  <i className="fa fa-map-marker-alt" />
                  <div className="content">
                    Địa chỉ:
                    <span>
                      {' '}
                      Số 48 ngách 26 ngõ Thái Thịnh 2, Phường Thịnh Quang, Quận Đống Đa, Thành phố Hà Nội, Việt Nam. Tên hộ kinh doanh: Hộ kinh doanh Độ Trang
                    </span>
                  </div>
                </div>
                <div className="single-contact">
                  <i className="fa fa-mobile-alt" />
                  <div className="content">
                    Số điện thoại:{' '}
                    <a className="link" href="tel:0822221992">
                      08 2222 1992 / Mã số hộ kinh doanh: 8372170944 / Mã số đăng kí hộ kinh doanh : 01E8029746 / Đăng ký lần đầu: Ngày 12 tháng 06 năm 2020 / Đăng ký thay đổi lần thứ 4: Ngày 12 tháng 12 năm 2024
                    </a>
                  </div>
                </div>
                <div className="single-contact">
                  <i className="fa fa-envelope" />
                  <div className="content">
                    Email:{' '}
                    <a title="Mixiishop@gmail.com" className="link" href="mailto:Mixiishop@gmail.com">
                      Mixiishop@gmail.com
                    </a>
                  </div>
                </div>
                <div id="pagelogin" className="pt-3 mt-3 border-top">
                  <h2 className="title-head">Liên hệ với chúng tôi</h2>
                  {sent ? (
                    <p className="text-success">Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.</p>
                  ) : (
                    <form
                      className="contact-form"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                      }}
                    >
                      <div className="form-signup clearfix">
                        <div className="row group_contact">
                          <fieldset className="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12">
                            <input placeholder="Họ tên*" type="text" className="form-control form-control-lg" required name="contact[Name]" />
                          </fieldset>
                          <fieldset className="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12">
                            <input
                              placeholder="Email*"
                              type="email"
                              pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
                              required
                              id="email1"
                              className="form-control form-control-lg"
                              name="contact[email]"
                            />
                          </fieldset>
                          <fieldset className="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12">
                            <input placeholder="Số điện thoại*" type="text" className="form-control form-control-lg" required pattern="\d+" name="contact[Phone]" />
                          </fieldset>
                          <fieldset className="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12">
                            <textarea
                              placeholder="Nhập nội dung*"
                              name="contact[body]"
                              id="comment"
                              className="form-control content-area form-control-lg"
                              rows={5}
                              required
                            />
                          </fieldset>
                          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                            <button type="submit" className="btn btn-main--primary btn-block btn-lienhe">
                              Gửi liên hệ của bạn
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="iFrameMap px-2 mt-3 mt-lg-0">
                <div id="contact_map" className="map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.538561069379!2d105.8138255758721!3d21.01112628838281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab62a5618c2d%3A0xb861a5fd512bbdb!2zUC5Zw6puIEzDo25nLCBIw6AgTuG7mWksIFZp4buHdCBOYW0!5e0!3m2!1svi!2s!4v1716129319216!5m2!1svi!2s"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bản đồ MixiShop"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
