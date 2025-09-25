"use client";

import CategoryCard from "./CategoryCard";
import { Category } from "@/types/category";

interface CategoryGridProps {
  categories: Category[];
  onCategorySelect: (category: string) => void;
  selectedCategory: string;
}

const CategoryGrid = ({
  categories,
  onCategorySelect,
  selectedCategory,
}: CategoryGridProps) => {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="px-4 md:px-6 mb-6 md:mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
        Shop Popular Categories
      </h2>

      <div className="relative">
        {/* Categories Container */}
        <div
          id="categories-container"
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 px-8 md:px-12"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* All Categories Option */}
          <div
            onClick={() => onCategorySelect("all")}
            className={`flex-shrink-0 cursor-pointer transition-all duration-300 ${
              selectedCategory === "all"
                ? "transform scale-105"
                : "hover:transform hover:scale-105"
            }`}
          >
            <div
              className={`w-24 h-24 md:w-28 md:h-28 rounded-2xl flex items-center justify-center text-2xl md:text-3xl transition-all duration-300 ${
                selectedCategory === "all"
                  ? "bg-gradient-to-br from-green-500 to-green-600 shadow-lg"
                  : "bg-gradient-to-br from-gray-100 to-gray-200 hover:from-green-100 hover:to-green-200"
              }`}
            >
              🛍️
            </div>
            <p
              className={`text-center mt-2 text-sm md:text-base font-medium ${
                selectedCategory === "all" ? "text-green-600" : "text-gray-700"
              }`}
            >
              All
            </p>
          </div>

          {categories.map((category) => (
            <div
              key={category._id}
              onClick={() => onCategorySelect(category.name)}
              className={`flex-shrink-0 cursor-pointer transition-all duration-300 ${
                selectedCategory === category.name
                  ? "transform scale-105"
                  : "hover:transform hover:scale-105"
              }`}
            >
              <CategoryCard
                category={category}
                isSelected={selectedCategory === category.name}
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default CategoryGrid;
