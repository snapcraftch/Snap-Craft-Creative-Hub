
import React from 'react';
import { PortfolioItem } from '../types';

interface ImageGridProps {
  items: PortfolioItem[];
  onImageClick: (item: PortfolioItem) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ items, onImageClick }) => {
  return (
    <div className="columns-1 md:columns-2 lg:columns-4 gap-4 space-y-4">
      {items.map((item, index) => (
        <ImageCard key={item.id} item={item} index={index} onImageClick={onImageClick} />
      ))}
    </div>
  );
};

const ImageCard: React.FC<{ item: PortfolioItem, index: number, onImageClick: (item: PortfolioItem) => void }> = ({ item, index, onImageClick }) => {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div
      className="relative group cursor-pointer overflow-hidden rounded-2xl bg-[#0a0a0a] break-inside-avoid mb-4 animate-fade-up opacity-0"
      style={{ animationDelay: `${Math.min(index, 10) * 10}ms` }}
      onClick={() => onImageClick(item)}
    >
      <img
        src={item.url}
        alt={item.title || "Portfolio Image"}
        className={`w-full h-auto transition-[transform,opacity] duration-300 ease-out group-hover:scale-105 block ${loaded ? 'opacity-90 group-hover:opacity-100' : 'opacity-0'}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
      {/* Minimal overlay for interaction feedback */}
      <div className={`absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${loaded ? '' : 'hidden'}`} />
    </div>
  );
};

export default ImageGrid;
