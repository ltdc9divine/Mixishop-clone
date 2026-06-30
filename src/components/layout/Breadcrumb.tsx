import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface CrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: CrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <section className="bread-crumb mb-3">
      <span className="crumb-border" />
      <div className="container">
        <div className="row">
          <div className="col-12 a-left">
            <ul className="breadcrumb m-0 px-0">
              {items.map((item, i) => (
                <li key={`${item.label}-${i}`} className={i === items.length - 1 ? 'active' : undefined}>
                  {item.to ? (
                    <Link to={item.to}>
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                  <span className="mr_lr">&nbsp;/&nbsp;</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageShell({
  title,
  children,
  breadcrumb,
}: {
  title: string;
  children: ReactNode;
  breadcrumb: CrumbItem[];
}) {
  return (
    <>
      <Breadcrumb items={breadcrumb} />
      <section className="page section">
        <div className="container card py-2">
          <div className="wrap_background_aside margin-bottom-40">
            <div className="row">
              <div className="col-xs-12 col-sm-12 col-md-12">
                <div className="heading-bar">
                  <h1 className="title_page">{title}</h1>
                </div>
                <div className="content-page rte py-3">{children}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
