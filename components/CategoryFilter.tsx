
import React from 'react';
import { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  const allCategories: (Category | 'all')[] = ['all', ...categories];

  return (
    <div className="flex justify-center flex-wrap gap-3 mb-10">
      {allCategories.map(category => {
        const isActive = selectedCategory === category;
        const buttonText = category === 'all' ? 'الكل' : category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500
              ${isActive
                ? 'bg-yellow-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-yellow-100 border border-gray-200'
              }
            `}
          >
            {buttonText}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
