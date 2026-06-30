import { Link, useLocation, Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Breadcrumb from '../layout/Breadcrumb';

interface AccountLayoutProps {
  title: string;
  children: React.ReactNode;
  breadcrumbLabel: string;
}

export default function AccountLayout({ title, children, breadcrumbLabel }: AccountLayoutProps) {
  const { user, logout } = useApp();
  const { pathname } = useLocation();

  if (!user) {
    return <Navigate to="/account/login" replace />;
  }

  const links = [
    { label: 'Thông tin tài khoản', to: '/account' },
    { label: 'Sổ địa chỉ', to: '/account/addresses' },
  ];

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Tài khoản', to: '/account' },
          { label: breadcrumbLabel },
        ]}
      />
      <section className="section">
        <div className="container margin-bottom-20 card py-2">
          <div className="wrap_background_aside margin-bottom-40">
            <div className="row">
              <div className="col-lg-3 col-md-12">
                <aside className="aside-item sidebar-account">
                  <div className="aside-title">
                    <h2 className="title-head margin-top-0">
                      <span>Tài khoản</span>
                    </h2>
                  </div>
                  <div className="aside-content">
                    <ul className="list-unstyled">
                      {links.map((l) => (
                        <li key={l.to} className={pathname === l.to ? 'active' : ''}>
                          <Link to={l.to} className="link">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <button
                          type="button"
                          className="link btn-link-style border-0 bg-transparent p-0"
                          onClick={logout}
                        >
                          Đăng xuất
                        </button>
                      </li>
                    </ul>
                  </div>
                </aside>
              </div>
              <div className="col-lg-9 col-md-12">
                <div className="heading-bar">
                  <h1 className="title_page">{title}</h1>
                </div>
                <div className="content-page py-3">{children}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
