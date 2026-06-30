import { PageShell } from '../components/layout/Breadcrumb';
import { PRIVACY_HTML } from '../data/pageContent';

export default function PrivacyPolicy() {
  return (
    <PageShell
      title="Chính sách bảo mật"
      breadcrumb={[{ label: 'Trang chủ', to: '/' }, { label: 'Chính sách bảo mật' }]}
    >
      <div dangerouslySetInnerHTML={{ __html: PRIVACY_HTML }} />
    </PageShell>
  );
}
