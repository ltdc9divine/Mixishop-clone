import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import FloatingButtons from '../ui/FloatingButtons';
import IconSprites from '../ui/IconSprites';
import PageStyles from './PageStyles';
import { BODY_IDS } from '../../data/pageStyles';

function getPageKey(pathname: string): keyof typeof BODY_IDS {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/products/')) return 'product';
  if (pathname.startsWith('/collections')) return 'collection';
  if (pathname === '/cart') return 'cart';
  if (pathname === '/checkout') return 'checkout';
  if (pathname === '/account/login') return 'account';
  if (pathname === '/account/register') return 'register';
  if (pathname === '/account/addresses') return 'addresses';
  if (pathname === '/account') return 'profile';
  if (pathname === '/pages/lien-he') return 'page.contact';
  if (pathname === '/blogs/news') return 'blog';
  if (pathname.startsWith('/search')) return 'search';
  if (pathname === '/pages/wishlist') return 'wishlist';
  return 'page';
}

function getStyleKey(pathname: string): Parameters<typeof PageStyles>[0]['page'] {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/products/')) return 'product';
  if (pathname.startsWith('/collections')) return 'collection';
  if (pathname === '/cart') return 'cart';
  if (pathname === '/checkout') return 'checkout';
  if (pathname.startsWith('/account')) return 'account';
  if (pathname === '/pages/lien-he') return 'contact';
  if (pathname === '/blogs/news') return 'blog';
  if (pathname.startsWith('/search')) return 'search';
  if (pathname === '/pages/wishlist') return 'wishlist';
  return 'page';
}

export default function Layout() {
  const { pathname } = useLocation();
  const pageKey = getPageKey(pathname);
  const styleKey = getStyleKey(pathname);

  useEffect(() => {
    document.body.id = BODY_IDS[pageKey] || 'template-page';
  }, [pageKey]);

  return (
    <>
      <IconSprites />
      <PageStyles page={styleKey} />
      <Header />
      <main className="page-wrapper">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
