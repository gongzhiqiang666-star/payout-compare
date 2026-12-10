import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/affiliates';

export interface DocumentHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
}

export function useDocumentHead({ title, description, canonicalPath }: DocumentHeadProps): void {
  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    const canonicalHref = `${SITE_CONFIG.siteUrl}${canonicalPath === '/' ? '' : canonicalPath}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;
  }, [title, description, canonicalPath]);
}
