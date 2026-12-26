import { useEffect } from 'react';
import { getSeo } from '../data/seo';

function set(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.head.appendChild(document.createElement(tag));
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
}

export default function usePageMeta(path) {
  useEffect(() => {
    const seo = getSeo(path);
    document.title = seo.title;
    set('meta[name="description"]', 'meta', { name: 'description', content: seo.description });
    set('link[rel="canonical"]', 'link', { rel: 'canonical', href: seo.url });
    set('meta[property="og:title"]', 'meta', { property: 'og:title', content: seo.title });
    set('meta[property="og:description"]', 'meta', { property: 'og:description', content: seo.description });
    set('meta[property="og:url"]', 'meta', { property: 'og:url', content: seo.url });
    set('meta[name="robots"]', 'meta', { name: 'robots', content: seo.found ? 'index,follow' : 'noindex' });
  }, [path]);
}
