import { useEffect } from 'react';

const usePageMeta = (title, faviconPath) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (faviconPath) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = faviconPath;
    }
  }, [title, faviconPath]);
};

export default usePageMeta;