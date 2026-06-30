import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumb from '../components/layout/Breadcrumb';
import CollectionSidebar from '../components/collection/CollectionSidebar';
import ProductCard from '../components/ui/ProductCard';
import { CATEGORIES, getProductsByCategory } from '../data/products';

export default function ProductList() {
  const { category } = useParams<{ category?: string }>();
  const categorySlug = category || 'all';
  const [sort, setSort] = useState('created-desc');
  const [filterOpen, setFilterOpen] = useState(false);

  const categoryInfo = CATEGORIES.find((c) => c.slug === categorySlug);
  const title = categorySlug === 'all' ? 'Tất cả sản phẩm' : categoryInfo?.name || 'Sản phẩm';

  const products = useMemo(() => {
    let list = getProductsByCategory(categorySlug);
    switch (sort) {
      case 'alpha-asc':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'alpha-desc':
        list = [...list].sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    return list;
  }, [categorySlug, sort]);

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: title },
        ]}
      />
      <section className="section wrap_background">
        <div className="container">
          <div className="bg_collection section">
            <div className="coll-head">
              <h1 className="title_page collection-title mb-0 pb-3">{title}</h1>
              <div className="coll-sortby d-flex justify-content-between align-items-center">
                <div className="sortPagiBar">
                  <div className="sort-cate clearfix">
                    <div id="sort-by" className="d-flex align-items-baseline">
                      <label className="left">
                        <span>Sắp xếp: </span>
                      </label>
                      <select className="content_ul" value={sort} onChange={(e) => setSort(e.target.value)}>
                        <option value="alpha-asc">Tên A → Z</option>
                        <option value="alpha-desc">Tên Z → A</option>
                        <option value="price-asc">Giá tăng dần</option>
                        <option value="price-desc">Giá giảm dần</option>
                        <option value="created-desc">Hàng mới</option>
                      </select>
                    </div>
                  </div>
                </div>
                <button type="button" className="btn open-filters d-lg-none d-block p-0" onClick={() => setFilterOpen(true)}>
                  <i className="fa fa-filter" />
                  <span>Lọc</span>
                </button>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-3 col-md-12 col-sm-12">
                <CollectionSidebar open={filterOpen} onClose={() => setFilterOpen(false)} />
              </div>
              <div className="col-lg-9 col-md-12 col-sm-12">
                <div className="main_container collection">
                  <div className="category-products products">
                    <div className="products-view products-view-grid collection_reponsive list_hover_pro">
                      <div className="row product-list content-col">
                        {products.map((p) => (
                          <ProductCard key={p.id} product={p} variant="collection" grid="collection" />
                        ))}
                      </div>
                    </div>
                    {products.length === 0 && (
                      <p className="text-center py-4">Không có sản phẩm trong danh mục này.</p>
                    )}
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
