"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { Product } from "@/types/product";
import { Category } from "@/types/category";
import { brand } from "@/types/brand";
import { getAllProducts } from "@/lib/services/productsService";
import { getbrands } from "@/lib/services/brandService";
import { getCategories } from "@/lib/services/categoriesService";
import { FiSearch as OriginalFiSearch } from "react-icons/fi";

const FiSearch = OriginalFiSearch as React.FC<{ className?: string }>;

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<brand[]>([]);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    brand: "",
    sort: "",
    minPrice: "",
    maxPrice: "",
  });

  // Populate filters from URL search params after client mount
  useEffect(() => {
    setFilters({
      search: searchParams.get("search") || "",
      category: searchParams.get("category") || "",
      brand: searchParams.get("brand") || "",
      sort: searchParams.get("sort") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
    });
  }, [searchParams]);

  // Fetch products, categories, brands
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes, brandsRes] = await Promise.all([
          getAllProducts(),
          getCategories(),
          getbrands(),
        ]);

        setProducts(productsRes || []);
        setCategories(categoriesRes || []);
        setBrands(brandsRes || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Update URL when filters change
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      router.replace(`/products?${params.toString()}`);
    }, 300);

    return () => clearTimeout(handler);
  }, [filters, router]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      brand: "",
      sort: "",
      minPrice: "",
      maxPrice: "",
    });
    router.replace("/products");
  };

  // Local filtering
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchLower)
      );
    }

    if (filters.category) {
      result = result.filter((p) => p.category?._id === filters.category);
    }

    if (filters.brand) {
      result = result.filter((p) => p.brand?._id === filters.brand);
    }

    if (filters.minPrice) {
      result = result.filter((p) => p.price >= Number(filters.minPrice));
    }

    if (filters.maxPrice) {
      result = result.filter((p) => p.price <= Number(filters.maxPrice));
    }

    if (filters.sort) {
      switch (filters.sort) {
        case "price":
          result.sort((a, b) => a.price - b.price);
          break;
        case "-price":
          result.sort((a, b) => b.price - a.price);
          break;
        case "-ratingsAverage":
          result.sort(
            (a, b) => (b.ratingsAverage || 0) - (a.ratingsAverage || 0)
          );
          break;
        case "title":
          result.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case "-title":
          result.sort((a, b) => b.title.localeCompare(a.title));
          break;
      }
    }

    return result;
  }, [products, filters]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400 text-xl">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            All Products
          </h1>
          <p className="text-gray-600">
            Discover our complete collection of products
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800 placeholder-gray-500"
              />
            </div>

            {/* Category */}
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>

            {/* Brand */}
            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange("brand", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800"
            >
              <option value="">All Brands</option>
              {brands.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.name}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={filters.sort}
              onChange={(e) => handleFilterChange("sort", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800"
            >
              <option value="">Sort By</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="-sold">Best Selling</option>
              <option value="-ratingsAverage">Highest Rated</option>
              <option value="title">Name: A to Z</option>
              <option value="-title">Name: Z to A</option>
            </select>
          </div>

          {/* Price */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              type="number"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange("minPrice", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800"
            />
            <input
              type="number"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg 
             focus:ring-2 focus:ring-green-500 focus:border-transparent
             text-gray-800"
            />
          </div>

          <button
            onClick={clearFilters}
            className="text-green-600 hover:text-green-700 font-medium text-sm"
          >
            Clear All Filters
          </button>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            {`Showing ${filteredProducts.length} products`}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <ProductGrid
            products={filteredProducts}
            loading={false}
            isWishlistPage={false}
          />
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={clearFilters}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
