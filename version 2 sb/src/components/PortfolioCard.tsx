import React from 'react';
import { PortfolioItem } from '../types/portfolio';

interface PortfolioCardProps extends PortfolioItem {}

const PortfolioCard: React.FC<PortfolioCardProps> = ({
  title,
  description,
  url,
  badgeText,
  previewSrc,
  previewAlt
}) => {
  return (
    <article className="portfolio-card">
      <div className="card-thumb">
        <span className="card-badge">{badgeText}</span>
        
        <img 
          src={previewSrc} 
          alt={previewAlt} 
          loading="lazy" 
        />
        
        <a 
          className="card-overlay" 
          href={url} 
          target="_blank" 
          rel="noopener" 
          aria-label={`Open ${title}`}
        >
          Open {title}
        </a>
      </div>
      
      <div className="card-meta">
        <h3>{title}</h3>
        <p>{description}</p>
        <a 
          className="card-url" 
          href={url} 
          target="_blank" 
          rel="noopener"
        >
          {url.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗
        </a>
      </div>
    </article>
  );
};

export default PortfolioCard;