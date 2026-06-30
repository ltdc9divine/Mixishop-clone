import { PageShell } from '../components/layout/Breadcrumb';

export default function OrderTracking() {
  return (
    <PageShell
      title="Hướng dẫn kiểm tra đơn hàng"
      breadcrumb={[
        { label: 'Trang chủ', to: '/' },
        { label: 'Hướng dẫn kiểm tra đơn hàng' },
      ]}
    >
      <iframe
        src="https://onapp.haravan.com/orderstrackingphone/shop/mixishop-3"
        width="100%"
        height="500"
        frameBorder={0}
        title="Kiểm tra đơn hàng"
      />
    </PageShell>
  );
}
