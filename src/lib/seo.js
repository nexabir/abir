import { useEffect } from 'react';

export const SITE_URL = 'https://nexabir.com';

export const absoluteUrl = (value) => {
  if (!value) return undefined;
  return /^https?:\/\//.test(value) ? value : `${SITE_URL}${value.startsWith('/') ? '' : '/'}${value}`;
};

// Sets a <meta> tag and returns a function that puts the previous value back.
const setMeta = (key, value, attr = 'name') => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  const created = !el;
  if (created) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute('content');
  el.setAttribute('content', value);
  return () => {
    if (created) el.remove();
    else el.setAttribute('content', previous);
  };
};

// Page-level head for routes whose content loads after the first render (blog posts, projects).
// Defaults come from index.html and are restored when the page unmounts.
export const usePageHead = ({ title, description, image, url, jsonLd }) => {
  useEffect(() => {
    if (!title) return undefined;
    const restores = [];

    const previousTitle = document.title;
    document.title = title;
    restores.push(() => { document.title = previousTitle; });

    restores.push(setMeta('og:title', title, 'property'));
    restores.push(setMeta('twitter:title', title));
    if (description) {
      restores.push(setMeta('description', description));
      restores.push(setMeta('og:description', description, 'property'));
      restores.push(setMeta('twitter:description', description));
    }
    if (image) {
      restores.push(setMeta('og:image', image, 'property'));
      restores.push(setMeta('twitter:image', image));
    }
    if (url) {
      restores.push(setMeta('og:url', url, 'property'));
      let canonical = document.head.querySelector('link[rel="canonical"]');
      const previousHref = canonical?.getAttribute('href');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', url);
      restores.push(() => {
        if (previousHref) canonical.setAttribute('href', previousHref);
        else canonical.remove();
      });
    }
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'page-jsonld';
      script.textContent = jsonLd;
      document.head.appendChild(script);
      restores.push(() => script.remove());
    }

    return () => restores.forEach((restore) => restore());
  }, [title, description, image, url, jsonLd]);
};
