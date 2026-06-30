import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/products';

export default function BlogSidebar() {
  return (
    <aside className="aside-item blog-sidebar sidebar-category collection-category margin-bottom-25">
      <div className="aside-title">
        <h2 className="title-head margin-top-0 cate">
          <span>Danh mục tin tức</span>
        </h2>
      </div>
      <div className="aside-content">
        <nav className="nav-category navbar-toggleable-md">
          <ul className="nav navbar-pills flex-column">
            <li className="nav-item">
              <Link className="nav-link link" to="/">
                Trang chủ
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link" to="/pages/about-us">
                Giới thiệu
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/collections/all" className="nav-link link">
                Sản phẩm
              </Link>
              <i className="fa fa-caret-down" />
              <ul className="dropdown-menu">
                {CATEGORIES.map((c) => (
                  <li key={c.slug} className="nav-item">
                    <Link className="nav-link link" to={`/collections/${c.slug}`}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <Link className="nav-link link" to="/blogs/news">
                Blog
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link" to="/pages/lien-he">
                Liên hệ
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}
