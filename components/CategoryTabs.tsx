
import React from 'react';
import { Category } from '../types';

interface CategoryTabsProps {
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({ activeCategory, onSelect }) => {
  return (
    <div className="w-full bg-[#050505] overflow-x-auto no-scrollbar flex space-x-10 px-8 py-4 border-none">
      {Object.values(Category).map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`whitespace-nowrap text-[11px] font-bold uppercase tracking-widest transition-all duration-300 relative pb-2 ${
            activeCategory === cat ? 'text-white' : 'text-gray-600 hover:text-gray-400'
          }`}
        >
          {cat}
          {activeCategory === cat && (
            <span className="absolute bottom-0 left-0 w-6 h-[2px] bg-white" />
          )}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
