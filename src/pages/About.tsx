import { PageShell } from '../components/layout/Breadcrumb';
import { ABOUT_HTML } from '../data/pageContent';

export default function About() {
  return (
    <PageShell
      title="Giới thiệu"
      breadcrumb={[{ label: 'Trang chủ', to: '/' }, { label: 'Giới thiệu' }]}
    >
      <div dangerouslySetInnerHTML={{ __html: ABOUT_HTML }} />
    </PageShell>
  );
}
