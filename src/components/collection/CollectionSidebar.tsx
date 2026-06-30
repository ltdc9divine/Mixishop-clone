import { THEME } from '../../data/pageContent';

const COLORS = [
  { id: 'do', label: 'Đỏ', img: `${THEME}/color_5.png?v=178` },
  { id: 'cam', label: 'Cam', img: `${THEME}/color_5.png?v=178` },
  { id: 'tim', label: 'Tím', img: `${THEME}/color_10.png?v=178` },
  { id: 'xanh', label: 'Xanh', img: `${THEME}/color_1.png?v=178` },
  { id: 'den', label: 'Đen', img: `${THEME}/color_2.png?v=178` },
  { id: 'trang', label: 'Trắng', img: `${THEME}/color_3.png?v=178` },
];

interface CollectionSidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export default function CollectionSidebar({ open, onClose }: CollectionSidebarProps) {
  return (
    <aside className={`scroll card py-2 dqdt-sidebar sidebar left-content${open ? ' active' : ''}`}>
      <div className="wrap_background_aside asidecollection">
        <div className="filter-content aside-filter">
          <div className="filter-container">
            <button type="button" className="btn d-block d-lg-none open-filters p-0" onClick={onClose}>
              <i className="fa fa-arrow-left mr-3" /> <b className="d-inline">Tìm theo</b>
            </button>
            <aside className="aside-item filter-tag-style-1">
              <div className="aside-title">
                <h2 className="title-head margin-top-0">
                  <span>Màu sắc</span>
                </h2>
              </div>
              <div className="aside-content filter-group clearfix scroll">
                <ul style={{ overflow: 'visible' }}>
                  {COLORS.map((c) => (
                    <li key={c.id} className="filter-item color filter-item--check-box filter-item--green">
                      <span>
                        <label className="custom-checkbox color" htmlFor={`filter-tag-${c.id}`}>
                          <input type="checkbox" id={`filter-tag-${c.id}`} readOnly />
                          <i
                            className={`fa ${c.id}`}
                            style={{
                              ['--filter-color' as string]: `url(${c.img}) no-repeat center center`,
                              backgroundSize: 'cover',
                            }}
                          />
                          {c.label}
                        </label>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </aside>
  );
}
