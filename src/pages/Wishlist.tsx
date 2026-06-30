import Breadcrumb from '../components/layout/Breadcrumb';
import ProductCard from '../components/ui/ProductCard';
import { useApp } from '../context/AppContext';

export default function Wishlist() {
  const { wishlist } = useApp();

  return (
    <>
      <Breadcrumb items={[{ label: 'Trang chủ', to: '/' }, { label: 'Wishlist' }]} />
      <section className="section wrap_background">
        <div className="container">
          <div className="bg_collection section">
            <div className="coll-head">
              <h1 className="title_page collection-title mb-0 pb-3">Wishlist</h1>
            </div>
            <div className="main_container collection">
              <div className="category-products products wishlist-container">
                {wishlist.length === 0 ? (
                  <p className="text-center py-4">Danh sách yêu thích trống.</p>
                ) : (
                  <div className="products-view products-view-grid collection_reponsive list_hover_pro">
                    <div className="row product-list content-col">
                      {wishlist.map((p) => (
                        <ProductCard key={p.id} product={p} variant="collection" grid="collection" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
