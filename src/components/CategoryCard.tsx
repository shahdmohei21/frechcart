"use client";

import Image from "next/image";
import { Category } from "@/types/category";

interface CategoryCardProps {
  category: Category;
  isSelected: boolean;
}

const CategoryCard = ({ category, isSelected }: CategoryCardProps) => {
  const imageUrl =
    category.image ||
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=120&h=80&fit=crop" ||
    "/placeholder.svg";

  return (
    <div className="group cursor-pointer">
      <div
        className={`rounded-2xl p-4 mb-2 flex items-center justify-center h-24 md:h-28 transition-all duration-300 ${
          isSelected
            ? "bg-gradient-to-br from-green-500 to-green-600 shadow-lg transform scale-105"
            : "bg-gradient-to-br from-gray-100 to-gray-200 hover:from-green-100 hover:to-green-200 hover:shadow-md"
        }`}
      >
        <div className="relative w-16 h-12 md:w-20 md:h-16">
          <Image
            src={imageUrl}
            alt={category.name}
            fill
            className={`object-cover rounded-lg transition-all duration-300 ${
              isSelected ? "brightness-110" : ""
            }`}
            sizes="(max-width: 768px) 64px, 80px"
            priority={isSelected} // make selected category load faster
          />
        </div>
      </div>
      <p
        className={`text-center text-sm md:text-base font-medium transition-colors duration-300 ${
          isSelected
            ? "text-green-600 font-semibold"
            : "text-gray-700 group-hover:text-green-600"
        }`}
      >
        {category.name}
      </p>
    </div>
  );
};

export default CategoryCard;
