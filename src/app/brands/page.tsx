// src/app/brands/page.tsx  (Next.js App Router)
"use client";
import Image from "next/image";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiSearch } from "react-icons/fi";
import { IconContext } from "react-icons";
import { getbrands } from "@/lib/services/brandService";
import { brand } from "@/types/brand";

const BrandsPage: React.FC = () => {
  const [brands, setBrands] = useState<brand[]>([]);
  const [filteredBrands, setFilteredBrands] = useState<brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = brands.filter((brand) =>
        brand.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBrands(filtered);
    } else {
      setFilteredBrands(brands);
    }
  }, [searchTerm, brands]);

  const fetchBrands = async () => {
    try {
      const response = await getbrands();
      setBrands(response || []);
      setFilteredBrands(response || []);
    } catch (error) {
      console.error("Error fetching brands:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-6">
                  <div className="h-24 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            All Brands
          </h1>
          <p className="text-gray-600">
            Explore products from your favorite brands
          </p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-6">
          <IconContext.Provider
            value={{
              className:
                "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400",
            }}
          >
            <FiSearch />
          </IconContext.Provider>
          <input
            type="text"
            placeholder="Search brands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800 placeholder-gray-500"
          />
        </div>
      </div>
      {/* Results */}
      <div className="mb-4">
        <p className="text-gray-600">Showing {filteredBrands.length} brands</p>
      </div>
      {filteredBrands.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {filteredBrands.map((brand) => (
            <Link
              key={brand._id}
              href={`/products?brand=${brand._id}`}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 text-center group"
            >
              <div className="mb-4 flex justify-center">
                <Image
                  src={brand.image || "/placeholder.svg"}
                  alt={brand.name}
                  width={64} // equivalent to w-16
                  height={64} // equivalent to h-16
                  className="object-contain group-hover:scale-110 transition-transform"
                />
              </div>
              <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                {brand.name}
              </h3>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🏷️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No brands found
          </h3>
          <p className="text-gray-600">Try adjusting your search terms</p>
        </div>
      )}
    </div>
  );
};

export default BrandsPage;
