import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '../components/layout/Breadcrumb';
import ProductCard from '../components/ui/ProductCard';
import { PRODUCTS } from '../data/products';

export default function Search() {
  const [params] = useSearchParams();
  const query = params.get('q') || '';

  const results = useMemo(() => {
    if (!query.trim()) return PRODUCTS;
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <Breadcrumb items={[{ label: 'Trang chủ', to: '/' }, { label: 'Tìm kiếm' }]} />
      <section className="signup section search-main wrap_background background_white">
        <div className="container card py-3 mb-4">
          <div className="row" id="search-result">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 margin-bottom-15 mt-3">
              <h1 className="title-head">
                Có {results.length} kết quả tìm kiếm phù hợp{query ? ` cho "${query}"` : ''}
              </h1>
            </div>
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 margin-bottom-30">
              <div className="products-view-grid products cls_search list_hover_pro">
                <div className="row content-col">
                  {results.map((p) => (
                    <ProductCard key={p.id} product={p} variant="collection" grid="collection" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
