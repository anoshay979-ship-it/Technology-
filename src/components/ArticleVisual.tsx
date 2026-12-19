import React, { useState } from 'react';
import { Monitor } from 'lucide-react';
import type { Article } from '../types/blog';
import { getResponsiveSrcSet } from '../utils/images';
import { ArticleDiagram } from './ArticleDiagram';

interface ArticleVisualProps {
  article: Article;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export const ArticleVisual: React.FC<ArticleVisualProps> = ({
  article,
  className = '',
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
}) => {
  const [imgError, setImgError] = useState(false);

  if (article.image && !imgError) {
    const srcSet = getResponsiveSrcSet(article.image.src, false);
    return (
      <img
        src={article.image.src}
        srcSet={srcSet || undefined}
        sizes={srcSet ? sizes : undefined}
        alt={article.image.alt}
        width={article.image.width}
        height={article.image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (article.diagramVariant) {
    return (
      <ArticleDiagram
        variant={article.diagramVariant}
        title={article.diagramAlt || article.title}
        className={className}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#0B1220] via-[#13203A] to-[#1E3A8A] text-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center ${className}`}
      role="img"
      aria-label={article.image?.alt || article.title}
    >
      <Monitor className="w-8 h-8 text-[#22D3EE] mb-2" aria-hidden="true" />
      <p className="text-sm font-medium max-w-xs text-slate-200">{article.title}</p>
    </div>
  );
};
