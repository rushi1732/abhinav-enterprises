import { useEffect } from 'react';

/**
 * Updates document <title> and meta description per route for clean SPA SEO & screen-reader navigation.
 */
export function useDocumentMeta(title, description) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Abhinav Enterprises`
      : 'Abhinav Enterprises | Civil Construction & Infrastructure EPC';

    document.title = fullTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute('content', description);
      }
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', fullTitle);
    }
  }, [title, description]);
}
