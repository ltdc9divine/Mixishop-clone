import { useEffect } from 'react';
import { PAGE_STYLES } from '../../data/pageStyles';

export default function PageStyles({ page }: { page: keyof typeof PAGE_STYLES }) {
  useEffect(() => {
    const links: HTMLLinkElement[] = [];
    PAGE_STYLES[page]?.forEach((href) => {
      if (document.querySelector(`link[href="${href}"]`)) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
      links.push(link);
    });
    return () => {
      links.forEach((l) => l.remove());
    };
  }, [page]);
  return null;
}
