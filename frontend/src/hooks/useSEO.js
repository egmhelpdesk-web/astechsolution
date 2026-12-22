import { useEffect } from 'react';

const DEFAULT_TITLE = 'AS Tech Solution Pvt. Ltd. | Premium Casino Equipment & Interior Solutions';
const DEFAULT_DESC =
  'AS Tech Solution Pvt. Ltd. is an international premium provider of casino equipment, gaming tables, poker accessories, roulette tables, slot machines, casino interiors, installation, maintenance and custom casino projects.';

function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Lightweight SEO hook — sets document title, description, keywords and
 * Open Graph tags per page.
 *
 * @param {{title?: string, description?: string, keywords?: string}} options
 */
export default function useSEO({
  title,
  description,
  keywords,
} = {}) {
  useEffect(() => {
    document.title = title
      ? `${title} | AS Tech Solution Pvt. Ltd.`
      : DEFAULT_TITLE;

    setMeta('description', description || DEFAULT_DESC);
    if (keywords) setMeta('keywords', keywords);
    setMeta('og:title', title || DEFAULT_TITLE);
    setMeta('og:description', description || DEFAULT_DESC);

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('description', DEFAULT_DESC);
      setMeta('og:description', DEFAULT_DESC);
    };
  }, [title, description, keywords]);
}

