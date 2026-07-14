import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ui/ProductCard';
import FlashCountdown from '../components/ui/FlashCountdown';
import { IconArrow } from '../components/ui/IconSprites';
import {
  CATEGORIES,
  HOT_PRODUCTS,
  LOOKBOOKS,
  INSTAGRAM,
  TESTIMONIALS,
  ASSETS,
  HOME_COLLECTION_TABS,
  getProductsByCategory,
} from '../data/products';

export default function Home() {
  const [flashTab, setFlashTab] = useState('tab-1');
  const [collectionTab1, setCollectionTab1] = useState<keyof typeof HOME_COLLECTION_TABS>('product_top_1-tab-1');
  const [collectionTab2, setCollectionTab2] = useState('product_top_2-tab-1');
  const [tab2SelectOpen, setTab2SelectOpen] = useState(false);

  const collectionProducts1 = useMemo(() => {
    const slug = HOME_COLLECTION_TABS[collectionTab1];
    return getProductsByCategory(slug).slice(0, 5);
  }, [collectionTab1]);

  const collectionLink1 = `/collections/${HOME_COLLECTION_TABS[collectionTab1]}`;

  const TAB2_OPTIONS = [
    { id: 'product_top_2-tab-1', label: 'Sản phẩm hot' },
    { id: 'product_top_2-tab-2', label: 'Sản phẩm outfits' },
  ];
  const tab2Label = TAB2_OPTIONS.find((t) => t.id === collectionTab2)?.label || 'Sản phẩm hot';

  return (
    <div id="template-index-content">
      <h1 className="d-none">
        MixiShop - Website chính thức của MixiShop. Chuyên cung cấp đồ hiệu Mixi, đồ lưu
        niệm, áo Refund Gaming. Ship toàn quốc nhanh chóng, đảm bảo.
      </h1>

      {/* Slider */}
      <section className="section awe-section-1 section-section_slider">
        <div className="section_slider clearfix">
          <div className="container py-2">
            <div className="home-slider">
              <div className="items text-center" data-color="#ffffff">
                <Link to="/collections/all" title="Slider 1">
                  <picture>
                    <source media="(max-width: 480px)" srcSet={ASSETS.sliderMobile} />
                    <img
                      className="img-fluid mx-auto"
                      loading="lazy"
                      src={ASSETS.sliderDesktop}
                      width={1920}
                      height={680}
                      alt="Slider 1"
                    />
                  </picture>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="section awe-section-2 section-section_policies">
        <div className="ega-policies">
          <div className="container">
            <div className="policies-body">
              {[
                { icon: ASSETS.policies[0], title: 'Vận chuyển toàn quốc', desc: 'Vận chuyển nhanh chóng' },
                { icon: ASSETS.policies[1], title: 'Ưu đãi hấp dẫn', desc: 'Nhiều ưu đãi khuyến mãi hot' },
                { icon: ASSETS.policies[2], title: 'Bảo đảm chất lượng', desc: 'Sản phẩm đã được kiểm định' },
                { icon: ASSETS.policies[3], title: 'Hotline: 0822221992', desc: 'Vui lòng gọi hotline để hỗ trợ' },
              ].map((p) => (
                <div key={p.title} className="policies-item">
                  <div className="policies-image">
                    <img src={p.icon} alt="" width={40} height={40} className="img-fluid" loading="lazy" />
                  </div>
                  <div className="policies-info">
                    <h3 className="policies-title">{p.title}</h3>
                    <div className="policies-desc">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories - ĐỒ HIỆU MIXI */}
      <section className="section awe-section-3 section-section_season_coll">
        <section className="section_ss_collection section">
          <div className="container card border-0">
            <h2 className="heading-bar__title">ĐỒ HIỆU MIXI</h2>
            <div className="ss_body">
              <div className="row mx-0 hrz-scroll text-center flex-nowrap js-slider justify-content-around">
                {CATEGORIES.map((cat) => (
                  <div key={cat.slug} className="ss_item style2">
                    <Link to={`/collections/${cat.slug}`}>
                      <div className="ss_img">
                        <picture>
                          <img
                            loading="lazy"
                            className="img-fluid m-auto object-contain mh-100 w-auto"
                            src={cat.image}
                            width={200}
                            height={200}
                            alt={cat.name}
                          />
                        </picture>
                      </div>
                      <div className="ss_info">
                        <div className="ss_name">{cat.name}</div>
                        <span className="ss_number">{cat.count} sản phẩm</span>
                        <div className="ss_seemore">
                          <i className="fas fa-chevron-right" />
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Coupon section - empty shell like original */}
      <section className="section awe-section-4 section-section_coupons">
        <div className="section_coupons">
          <div className="container">
            <div className="row scroll justify-content-xl-center" />
          </div>
        </div>
      </section>

      {/* Flash sale - HÀNG HOT */}
      <section className="section awe-section-5 section-section_flashsale">
        <section
          className="section_flashsale flashsale"
          style={{
            ['--background-color' as string]: '#ffffff',
            ['--countdown-background' as string]: '#000000',
            ['--countdown-color' as string]: '#ffffff',
            ['--process-background' as string]: '#E9ECEF',
            ['--process-color1' as string]: '#155BF6',
            ['--process-color2' as string]: '#155BF6',
            ['--stock-color' as string]: '#242424',
            ['--heading-color' as string]: '#155BF6',
          }}
        >
          <div className="container">
            <div className="flashsale__container border-0 p-0">
              <div className="title_module_main heading-bar e-tabs d-flex justify-content-between align-items-center py-0 has-tabs">
                <div className="d-flex align-items-center flex-wrap flashsale__header justify-content-between">
                  <div className="flash-sale-heading">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <h2 className="heading-bar__title flashsale__title m-0">
                        <Link className="link" to="/collections/hot-products">
                          HÀNG HOT
                        </Link>
                      </h2>
                      <img
                        style={{ maxHeight: 55 }}
                        loading="lazy"
                        width={50}
                        height={50}
                        alt="HÀNG HOT"
                        src={ASSETS.flashHot}
                      />
                    </div>
                  </div>
                  <div className="flashsale__countdown-wrapper">
                    <span className="flashsale__countdown-label">Kết thúc sau</span>
                    <FlashCountdown />
                  </div>
                </div>
                <div className="flash-sale-tabs">
                  <ul className="tabs tabs-title list-unstyled m-0 tabs-group d-flex align-items-center">
                    <li
                      className={`ega-small tab-link px-3 link ${flashTab === 'tab-1' ? 'current' : ''}`}
                      onClick={() => setFlashTab('tab-1')}
                      role="presentation"
                    >
                      Hàng mới về
                    </li>
                    <li
                      className={`ega-small tab-link px-3 link ml-2 ${flashTab === 'tab-2' ? 'current' : ''}`}
                      onClick={() => setFlashTab('tab-2')}
                      role="presentation"
                    >
                      Năng động ngày hè
                    </li>
                  </ul>
                </div>
              </div>

              <div className="e-tabs">
                <div
                  id="tab-1"
                  className={`tab-content content_extab ${flashTab === 'tab-1' ? 'current' : ''}`}
                  style={{ display: flashTab === 'tab-1' ? 'block' : 'none' }}
                >
                  <div className="row one-row">
                    {HOT_PRODUCTS.map((p) => (
                      <ProductCard key={p.id} product={p} variant="flashsale" grid="flashsale" showSoldBar />
                    ))}
                  </div>
                  <div className="text-center mt-3 col-12">
                    <Link to="/collections/do-xuan-he" className="btn btn-main btn-icon" title="Xem tất cả">
                      Xem tất cả <IconArrow />
                    </Link>
                  </div>
                </div>
                <div
                  id="tab-2"
                  className={`tab-content content_extab ${flashTab === 'tab-2' ? 'current' : ''}`}
                  style={{ display: flashTab === 'tab-2' ? 'block' : 'none' }}
                >
                  <div className="row one-row">
                    {HOT_PRODUCTS.slice(0, 6).map((p) => (
                      <ProductCard key={p.id} product={p} variant="flashsale" grid="flashsale" showSoldBar />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Lookbook - Đồ hè cho bạn */}
      <section className="section awe-section-6 section-section_lookbook">
        <section className="section_lookbook">
          <div className="container">
            <h2 className="heading-bar__title">Đồ hè cho bạn</h2>
            <div className="lookbooks-container row">
              {LOOKBOOKS.map((lb, i) => (
                <div key={lb.image} className="col-xl-4 col-md-6 col-12 lookbooks-column">
                  <div className={`lookbooks-banner lookbooks-${i + 1}`}>
                    <div className="lookbooks-banner__photo">
                      <div className="lookbook-image-wrap">
                        <img
                          className="img-fluid m-auto object-contain mh-100 w-auto"
                          loading="lazy"
                          width={520}
                          height={675}
                          src={lb.image}
                          alt={`lookbook_${i + 1}`}
                        />
                      </div>
                      <button
                        type="button"
                        className="popover-dot"
                        style={{ ['--posx' as string]: lb.pos.x, ['--posy' as string]: lb.pos.y }}
                      >
                        <svg viewBox="0 0 24 24">
                          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                        </svg>
                      </button>
                    </div>
                    <div className="loookbook-info text-center mt-3">
                      <h3>Mua ngay</h3>
                      <Link to={lb.link}>Xem chi tiết</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>

      {/* Banner imgtext 1 */}
      <section className="section awe-section-7 section-section_imgtext_1">
        <section className="section_imgtext section style1 left-text">
          <div className="container card border-0">
            <div className="imgtext_body d-flex">
              <Link className="imgtext_img" to="/collections/coc-binh">
                <picture>
                  <img
                    loading="lazy"
                    className="img-fluid mx-auto"
                    src={ASSETS.imgtext1}
                    width={1620}
                    height={540}
                    alt="imgtext_img"
                  />
                </picture>
              </Link>
            </div>
          </div>
        </section>
      </section>

      {/* Bộ sưu tập */}
      <section className="section awe-section-8 section-section_product_top_1">
        <section className="section_product_top section">
          <div className="container card border-0">
            <div className="title_module_main heading-bar e-tabs d-flex align-items-center flex-wrap heading-style1 justify-content-around">
              <h2 className="heading-bar__title">Bộ sưu tập</h2>
              <ul className="tabs tabs-title list-unstyled m-0 mt-2 tabs-group d-flex align-items-center">
                {[
                  { id: 'product_top_1-tab-1', label: 'Lego' },
                  { id: 'product_top_1-tab-2', label: 'Đồ xuân hè' },
                  { id: 'product_top_1-tab-3', label: 'Đồ thu đông' },
                ].map((tab) => (
                  <li
                    key={tab.id}
                    className={`ega-small tab-link link ${tab.id !== 'product_top_1-tab-1' ? 'ml-4' : ''} ${collectionTab1 === tab.id ? 'current' : ''}`}
                    onClick={() => setCollectionTab1(tab.id as keyof typeof HOME_COLLECTION_TABS)}
                    role="presentation"
                  >
                    {tab.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="e-tabs">
              <div className="tab-content content_extab current">
                <div className="row mt-3 one_row" style={{ ['--limit-column' as string]: 10 }}>
                  {collectionProducts1.map((p) => (
                    <ProductCard key={p.id} product={p} variant="collection" grid="home" />
                  ))}
                </div>
                <div className="text-center mt-3">
                  <Link to={collectionLink1} className="btn btn-main btn-icon btn-pill" title="Xem tất cả">
                    Xem tất cả <IconArrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Bạn đang xem */}
      <section className="section awe-section-9 section-section_product_top_2">
        <section className="section_product_top section">
          <div className="container card border-0">
            <div className="title_module_main heading-bar e-tabs d-flex align-items-center flex-wrap heading-style2 justify-content-center">
              <h2 className="heading-bar__title">Bạn đang xem</h2>
              <div
                className={`tabs-select-wrap position-relative${tab2SelectOpen ? '' : ' select-hide'}`}
              >
                <div
                  className="tabs-select"
                  onClick={() => setTab2SelectOpen((o) => !o)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setTab2SelectOpen((o) => !o)}
                >
                  <span>{tab2Label}</span> <IconArrow />
                </div>
                <ul className="tabs tabs-title list-unstyled m-0 mt-2 tabs-group d-flex align-items-center">
                  {TAB2_OPTIONS.map((tab) => (
                    <li
                      key={tab.id}
                      className={`ega-small tab-link link ${tab.id === 'product_top_2-tab-2' ? 'ml-4' : ''} ${collectionTab2 === tab.id ? 'current' : ''}`}
                      onClick={() => {
                        setCollectionTab2(tab.id);
                        setTab2SelectOpen(false);
                      }}
                      role="presentation"
                    >
                      {tab.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="e-tabs">
              <div className="tab-content content_extab current">
                <div className="row mt-3 one_row" style={{ ['--limit-column' as string]: 10 }}>
                  {(collectionTab2 === 'product_top_2-tab-1'
                    ? HOT_PRODUCTS.slice(0, 5)
                    : HOT_PRODUCTS.slice(0, 5)
                  ).map((p) => (
                    <ProductCard key={`${collectionTab2}-${p.id}`} product={p} variant="collection" grid="home" />
                  ))}
                </div>
                <div className="text-center mt-3">
                  <Link to="/collections/all" className="btn btn-main btn-icon btn-pill" title="Xem tất cả">
                    Xem tất cả <IconArrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Testimonials */}
      <section className="section awe-section-11 section-section_customer_review">
        <section
          className="section_feedback section"
          style={{ ['--reviewBg' as string]: '#f5f5f5', ['--starColor' as string]: '#fabd0d' }}
        >
          <div className="container">
            <h2 className="heading-bar__title">Khách hàng đã nói gì</h2>
            <div className="feedback_body">
              <div className="row hrz-scroll text-center flex-nowrap js-slider">
                {TESTIMONIALS.map((t) => (
                  <div key={t.name} className="feedback_item">
                    <div className="feedback_item_wrap">
                      <div className="feedback_content">
                        <div className="feedback_info">
                          <div className="cusname">{t.name}</div>
                          <div className="star-vote">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <i key={s} className="fas fa-star" />
                            ))}
                          </div>
                          <p>{t.text}</p>
                        </div>
                        <div className="feedback_avatar">
                          <img loading="lazy" width={100} height={100} src={t.avatar} alt={t.name} />
                        </div>
                      </div>
                      <div className="feedback_footer" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Banner imgtext 2 */}
      <section className="section awe-section-12 section-section_imgtext_2">
        <section className="section_imgtext section style1">
          <div className="container card border-0">
            <div className="imgtext_body d-flex">
              <Link className="imgtext_img" to="/collections/all">
                <picture>
                  <img
                    loading="lazy"
                    className="img-fluid mx-auto"
                    src={ASSETS.imgtext2}
                    width={1620}
                    height={540}
                    alt="imgtext_img"
                  />
                </picture>
              </Link>
            </div>
          </div>
        </section>
      </section>

      {/* Instagram */}
      <section className="section awe-section-13 section-section_instagram">
        <section className="section_insta section">
          <div className="container card border-0">
            <h2 className="heading-bar__title">@ Follow Instagram</h2>
            <div className="insta_body hrz-scroll flex-nowrap">
              {INSTAGRAM.map((item) => (
                <a
                  key={item.image}
                  className="insta_item pos-relative embed-responsive embed-responsive-1by1"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img loading="lazy" src={item.image} alt="Instagram" />
                  <div className="d-flex insta-icon-wrap">
                    <div className="insta-icon">
                      <i className="fab fa-instagram" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
