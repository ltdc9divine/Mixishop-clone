import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { NAV_LINKS, ASSETS } from '../../data/products';
import { IconArrow } from '../ui/IconSprites';

function TopBanner() {
  const { showTopBanner, setShowTopBanner } = useApp();
  if (!showTopBanner) return null;
  return (
    <div className="top-banner position-relative" style={{ background: '#14B8B9' }}>
      <div className="container text-center px-0">
        <Link
          style={{ color: '#ffffff' }}
          className="position-relative d-block"
          to="/"
          title="WEBSITE CHÍNH THỨC CỦA MIXISHOP"
        >
          WEBSITE CHÍNH THỨC CỦA MIXISHOP
        </Link>
        <button
          type="button"
          className="close"
          aria-label="Close"
          style={{
            zIndex: 9,
            position: 'absolute',
            right: 15,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: '#fff',
            fontSize: 20,
            cursor: 'pointer',
          }}
          onClick={() => {
            setShowTopBanner(false);
            sessionStorage.setItem('top-banner', 'true');
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}

export default function Header() {
  const { cartCount, wishlist, user, searchOpen, setSearchOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight / 2);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  return (
    <>
      <TopBanner />
      <header className={`ega-header ega-pos--relative header${scrolled ? ' active' : ''}`}>
        <div className="header-wrap container">
          <div
            className="toggle-nav btn menu-bar mr-4 ml-0 p-0 d-lg-none d-flex text-white"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setMobileOpen(true);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setMobileOpen(true)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </div>
          <div id="logo">
            <Link to="/" className="logo-wrapper">
              <img className="img-fluid" src={ASSETS.logo} alt="logo MixiShop" width={134} height={45} />
            </Link>
          </div>

          <div className="navigation--horizontal d-lg-flex align-items-center d-none">
            <div className="navigation-wrapper navigation-horizontal-wrapper">
              <nav>
                <ul className="navigation navigation-horizontal list-group list-group-flush scroll">
                  {NAV_LINKS.map((link) => (
                    <li key={link.path} className="menu-item list-group-item">
                      <Link to={link.path} className="menu-item__link" title={link.label}>
                        {'icon' in link && link.icon && (
                          <img src={link.icon} alt={link.label} />
                        )}
                        <span>{link.label}</span>
                        {link.children && (
                          <i className="float-right" data-toggle-submenu>
                            <IconArrow />
                          </i>
                        )}
                      </Link>
                      {link.children && (
                        <div className="submenu scroll default">
                          <ul className="submenu__list container">
                            {link.children.map((child) => (
                              <li key={child.path} className="submenu__item submenu__item--main">
                                <Link className="link" to={child.path} title={child.label}>
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="header-right ega-d--flex">
            <div
              className="icon-action header-right__icons"
              style={{ ['--header-grid-template' as string]: 'repeat(4, 1fr)' }}
            >
              <span
                className="header-icon icon-action__search icon-action__search--desktop toggle_form_search"
                onClick={() => setSearchOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSearchOpen(true)}
              >
                <i className="fas fa-search" />
              </span>
              <div id="icon-account" className="ega-color--inherit header-icon icon-account d-none d-md-block d-lg-block">
                <i className="fas fa-user" />
                <div className="account-action">
                  {user ? (
                    <>
                      <Link to="/account" title="Tài khoản">Tài khoản</Link>
                      <Link to="/account/addresses" title="Sổ địa chỉ">Sổ địa chỉ</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/account/login" title="Đăng nhập">Đăng nhập</Link>
                      <Link to="/account/register" title="Đăng ký">Đăng ký</Link>
                    </>
                  )}
                </div>
              </div>
              <Link to="/pages/wishlist" className="wishlist-link" title="Sản phẩm yêu thích" style={{ fontSize: 22 }}>
                <i className="far fa-heart" style={{ verticalAlign: 'top' }} />
                <span>{wishlist.length}</span>
              </Link>
              <div className="mini-cart text-xs-center">
                <Link className="header-icon cart-count ega-color--inherit" to="/cart" title="Giỏ hàng">
                  <i className="fas fa-shopping-cart" />
                  <span className="count_item count_item_pr">{cartCount}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="mixi-search-backdrop" onClick={() => setSearchOpen(false)} role="presentation">
          <div className="mixi-search-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Tìm kiếm">
            <button type="button" className="mixi-search-close" aria-label="Đóng" onClick={() => setSearchOpen(false)}>
              ×
            </button>
            <form className="ega-form-search" onSubmit={handleSearch}>
              <div className="input-group search-bar custom-input-group">
                <input
                  type="text"
                  className="input-group-field form-control"
                  placeholder="Tìm theo tên sản phẩm..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
                <input type="hidden" name="type" value="product" />
                <span className="input-group-btn btn-action">
                  <button type="submit" className="btn text-white h-100">
                    <i className="fas fa-search" />
                  </button>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}

      {mobileOpen && (
        <>
          <nav className="mobile-nav-panel open" id="mobile-menu" aria-label="Menu di động">
            <div className="mobile-nav-panel__head media d-flex user-menu">
              <i className="fas fa-user-circle mr-3 align-self-center" />
              <div className="media-body d-md-flex flex-column flex-grow-1">
                {user ? (
                  <Link to="/account" className="d-block" title="Tài khoản" onClick={() => setMobileOpen(false)}>
                    Tài khoản
                  </Link>
                ) : (
                  <>
                    <Link to="/account/login" className="d-block" title="Tài khoản" onClick={() => setMobileOpen(false)}>
                      Tài khoản
                    </Link>
                    <small>
                      <Link to="/account/login" title="Đăng nhập" onClick={() => setMobileOpen(false)}>
                        Đăng nhập
                      </Link>
                    </small>
                  </>
                )}
              </div>
              <button
                type="button"
                className="mobile-nav-panel__close"
                aria-label="Đóng menu"
                onClick={() => setMobileOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="mobile-menu-body scroll">
              <nav>
                <ul className="navigation list-group list-group-flush scroll">
                  {NAV_LINKS.map((link) => (
                    <li key={link.path} className="menu-item list-group-item">
                      <Link
                        to={link.path}
                        className="menu-item__link"
                        title={link.label}
                        onClick={() => !link.children && setMobileOpen(false)}
                      >
                        {'icon' in link && link.icon && <img src={link.icon} alt={link.label} />}
                        <span>{link.label}</span>
                        {link.children && (
                          <i className="float-right">
                            <IconArrow />
                          </i>
                        )}
                      </Link>
                      {link.children?.map((c) => (
                        <Link
                          key={c.path}
                          to={c.path}
                          className="d-block"
                          style={{ padding: '10px 20px 10px 40px', fontSize: 14 }}
                          onClick={() => setMobileOpen(false)}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </nav>
          <div
            className="mobile-nav-overlay-custom menu-overlay"
            onClick={() => setMobileOpen(false)}
            role="presentation"
            aria-hidden="true"
          />
        </>
      )}
    </>
  );
}
