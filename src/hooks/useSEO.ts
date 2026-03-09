import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
}

const useSEO = ({ title, description }: SEOProps) => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} | Look For Service`;

    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const prevDesc = meta?.content || '';
    if (meta) meta.content = description;

    let ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null;
    const prevOg = ogTitle?.content || '';
    if (ogTitle) ogTitle.content = title;

    let ogDesc = document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null;
    const prevOgDesc = ogDesc?.content || '';
    if (ogDesc) ogDesc.content = description;

    return () => {
      document.title = prev;
      if (meta) meta.content = prevDesc;
      if (ogTitle) ogTitle.content = prevOg;
      if (ogDesc) ogDesc.content = prevOgDesc;
    };
  }, [title, description]);
};

export default useSEO;
