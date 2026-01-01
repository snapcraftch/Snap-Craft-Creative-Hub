
import React from 'react';
import { PortfolioItem } from '../types';

interface ImageModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 lg:p-12 bg-black/98 backdrop-blur-3xl animate-in fade-in duration-500"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        onClick={onClose}
        className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors z-[110] p-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>

      <div className="w-full max-w-7xl h-full flex flex-col items-center justify-center overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center animate-in zoom-in duration-700">
          <img
            src={item.url}
            alt={item.title || "Full View"}
            className="max-w-full max-h-[90vh] object-contain shadow-[0_0_80px_rgba(255,255,255,0.05)] rounded-2xl"
          />
        </div>

        {/* Subtle category indicator at bottom */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 px-6 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white font-bold whitespace-nowrap">
            {item.category}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
