
import React, { useState, useCallback } from 'react';
import { Category, PortfolioItem } from './types';
import { PORTFOLIO_ITEMS } from './constants';
import Header from './components/Header';
import CategoryTabs from './components/CategoryTabs';
import ImageGrid from './components/ImageGrid';
import ImageModal from './components/ImageModal';

import { rotateArray } from './utils';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.ALL);
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);
  const [visitCounts, setVisitCounts] = useState<Record<string, number>>({});

  const filteredItems = React.useMemo(() => {
    const items = activeCategory === Category.ALL
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);

    // Deterministic rotation based on visits:
    // "Set 1" (count 0), "Set 2" (count 1), etc.
    // We rotate by a chunk (e.g., 5) to make it look significantly different each time.
    const count = visitCounts[activeCategory] || 0;
    return rotateArray(items, count * 5);
  }, [activeCategory, visitCounts]);

  const handleCategoryChange = useCallback((category: Category) => {
    setVisitCounts(prev => ({
      ...prev,
      [category]: (prev[category] || 0) + 1
    }));
    setActiveCategory(category);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <Header />
      <CategoryTabs activeCategory={activeCategory} onSelect={handleCategoryChange} />

      <main className="flex-1 px-8 py-10 lg:px-12">
        {/* Collection Section Header */}
        <section className="mb-12">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.4em] text-gray-600 font-bold">Collection View</p>
              <h2 className="text-5xl lg:text-6xl font-serif font-bold tracking-tight">{activeCategory}</h2>
            </div>
          </div>
        </section>

        {/* The Grid */}
        <ImageGrid key={activeCategory} items={filteredItems} onImageClick={setSelectedImage} />

        {/* Footer */}
        <footer className="mt-32 pt-20 pb-20 border-t border-white/5 flex flex-col items-center justify-center gap-4">
          <div className="text-center">
            <h3 className="text-xl font-bold tracking-tighter uppercase mb-1">SNAP CRAFT</h3>
            <p className="text-[9px] uppercase tracking-[0.4em] text-gray-600 font-bold">Creative Hub</p>
          </div>
        </footer>
      </main>

      <ImageModal item={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  );
};

export default App;
