import React from 'react';
import { CategoryType } from '../types';

interface CategoryFilterProps {
  categories: CategoryType[];
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  counts: Record<CategoryType, number>;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <div className="w-full overflow-x-auto pb-4 pt-2 no-scrollbar">
      <div className="flex items-center gap-2 min-w-max justify-start md:justify-center px-4">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          const count = counts[category] || 0;

          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-heading font-bold tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-white text-black shadow-lg shadow-white/10 scale-105'
                  : 'bg-[#16181D] hover:bg-[#1e2129] text-white/70 hover:text-white border border-white/10 hover:border-cyan-500/50'
              }`}
            >
              <span>{category}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  isActive
                    ? 'bg-black/15 text-black font-extrabold'
                    : 'bg-white/10 text-zinc-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
