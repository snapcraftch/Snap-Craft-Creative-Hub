
import { Category, PortfolioItem } from './types';

export const CATEGORIES = Object.values(Category);

/**
 * Maps a Category enum to a clean, URL-friendly folder name
 * for your local asset directory.
 */
const getCategoryFolder = (category: Category): string => {
  switch (category) {
    case Category.STUDIO_MEN: return 'studio-men';
    case Category.STUDIO_WOMEN: return 'studio-women';
    case Category.LIFESTYLE_MEN: return 'lifestyle-men';
    case Category.LIFESTYLE_WOMEN: return 'lifestyle-women';
    case Category.KIDS: return 'kids';
    case Category.SAREES: return 'sarees';
    case Category.LEHENGA: return 'lehenga';
    case Category.SHOES: return 'shoes';
    case Category.ACCESSORIES: return 'accessories';
    case Category.POSTERS: return 'posters';
    default: return 'misc';
  }
};

/**
 * Generates the portfolio data using local file paths.
 * To use your own images, place them in: /images/[folder-name]/[1-X].jpg
 * Updated image counts: 40 for Accessories, 20 for most others.
 */
const generatePortfolioData = (): PortfolioItem[] => {
  const items: PortfolioItem[] = [];
  
  // Skip the 'ALL' category for data generation
  const activeCategories = CATEGORIES.filter(cat => cat !== Category.ALL);

  activeCategories.forEach((cat) => {
    const folder = getCategoryFolder(cat);
    
    // Determine the number of images for this specific category
    // Accessories now at 40 (added another 10 to the previous 30)
    // Most other categories are set to 20 based on previous instructions
    let count = 20;
    
    if (cat === Category.ACCESSORIES) {
      count = 40;
    } else {
      const categoriesWith20 = [
        Category.STUDIO_MEN,
        Category.STUDIO_WOMEN,
        Category.LIFESTYLE_MEN,
        Category.LIFESTYLE_WOMEN,
        Category.KIDS,
        Category.SAREES,
        Category.LEHENGA,
        Category.SHOES,
        Category.POSTERS
      ];

      if (!categoriesWith20.includes(cat)) {
        // Fallback for any category not explicitly handled
        count = 20; 
      }
    }
    
    for (let i = 1; i <= count; i++) {
      items.push({
        id: `${folder}-${i}`,
        // Local path convention: ./images/category-name/1.jpg
        url: `./images/${folder}/${i}.jpg`,
        category: cat,
        title: `${cat} Edition #${i}`,
        description: `Professional high-resolution capture for the ${cat.toLowerCase()} collection.`
      });
    }
  });

  return items;
};

export const PORTFOLIO_ITEMS = generatePortfolioData();
