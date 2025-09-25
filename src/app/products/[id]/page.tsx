"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { getProduct, getAllProducts } from "@/lib/services/productsService";
import { useCart } from "@/context/CartProvider";
import { useWishlist } from "@/context/WishlistContext";
import ProductGrid from "@/components/ProductGrid";
import type { Product } from "@/types/product";
import type { CartContextType } from "@/types/cart";
import type { WishlistContextType } from "@/types/WishlistContext";
import { isAuthenticated } from "@/lib/services/auth";

type TabType = "details" | "reviews" | "shipping";

export default function ProductDetails() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { handleAddingProductToCart, cartCount } = useCart() as CartContextType;
  const { addItem, removeItem, isInWishlist } =
    useWishlist() as WishlistContextType;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [addingToCart, setAddingToCart] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<TabType>("details");
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [wishlistLoading, setWishlistLoading] = useState<boolean>(false);

  const fetchRelatedProducts = useCallback(
    async (categoryId: string): Promise<void> => {
      try {
        const response: Product[] = await getAllProducts();
        const related = response
          .filter(
            (p: Product) => p.category?._id === categoryId && p._id !== id
          )
          .slice(0, 6);
        setRelatedProducts(related);
      } catch (error) {
        console.log("Failed to fetch related products:", error);
      }
    },
    [id]
  );

  const fetchProduct = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      const response: Product = await getProduct(id);
      setProduct(response);
      if (response.category?._id) {
        fetchRelatedProducts(response.category._id);
      }
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }, [id, fetchRelatedProducts]);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id, fetchProduct]);

  const handleAddToCart = async (): Promise<void> => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    if (!product) return;

    try {
      setAddingToCart(true);
      for (let i = 0; i < quantity; i++) {
        await handleAddingProductToCart({ id: product._id });
      }
    } catch (error) {
      console.error("Failed to add product to cart:", error);
    } finally {
      setAddingToCart(false);
    }
  };

  const toggleWishlist = async (): Promise<void> => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    if (!product || wishlistLoading) return;
    setWishlistLoading(true);

    try {
      const inWishlist = isInWishlist(product._id);
      if (inWishlist) {
        await removeItem(product._id);
      } else {
        await addItem(product._id);
      }
    } catch (error) {
      console.error("Failed to toggle wishlist:", error);
    } finally {
      setWishlistLoading(false);
    }
  };

  const handleGoToCart = (): void => {
    router.push("/cart");
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-yellow-400 text-lg">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-yellow-400 text-lg">
          ☆
        </span>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-gray-300 text-lg">
          ☆
        </span>
      );
    }

    return stars;
  };

  function LoadingSkeleton() {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="space-y-4">
            <div className="bg-gray-200 animate-pulse h-96 rounded-lg"></div>
            <div className="flex space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-200 animate-pulse h-20 w-20 rounded-lg"
                ></div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-gray-200 animate-pulse h-8 rounded"></div>
            <div className="bg-gray-200 animate-pulse h-4 rounded w-3/4"></div>
            <div className="bg-gray-200 animate-pulse h-6 rounded w-1/2"></div>
            <div className="bg-gray-200 animate-pulse h-12 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          <p>Error: {error}</p>
          <button
            onClick={() => router.push("/")}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p>Product not found</p>
          <button
            onClick={() => router.push("/")}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const allImages: string[] = [
    product.imageCover,
    ...(product.images || []),
  ].filter(Boolean) as string[];
  const inWishlist: boolean = isInWishlist(product._id);

  return (
    <div className="bg-white min-h-screen">
      {/* Product Details Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-gray-50 rounded-lg overflow-hidden">
              <div className="w-full h-96 relative">
                <Image
                  src={allImages[selectedImage] || "/placeholder.svg"}
                  alt={product.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                />
              </div>
              {/* Stock Status Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                  {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>
              {/* Wishlist Button */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <button
                  onClick={toggleWishlist}
                  disabled={wishlistLoading}
                  className={`bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 ${
                    wishlistLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  aria-label={
                    inWishlist ? "Remove from wishlist" : "Add to wishlist"
                  }
                >
                  <svg
                    className={`w-5 h-5 transition-colors duration-300 ${
                      inWishlist ? "text-red-500 fill-current" : "text-gray-600"
                    }`}
                    fill={inWishlist ? "currentColor" : "none"}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
                <button
                  className="bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-shadow"
                  aria-label="Share product"
                >
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Thumbnail Images */}
            {allImages.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {allImages.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors relative ${
                      selectedImage === index
                        ? "border-green-500"
                        : "border-gray-200"
                    }`}
                    aria-label={`View image ${index + 1}`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.title} ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(product.ratingsAverage || 4.8)}
                  <span className="text-sm text-gray-600 ml-2">
                    {product.ratingsAverage || 4.8} (
                    {product.ratingsQuantity || 18} reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="text-4xl font-bold text-gray-900">
              {product.price} EGP
            </div>

            <div className="text-gray-600 leading-relaxed">
              {product.description}
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Quantity:
              </label>
              <div className="text-sm text-blue-600">
                Only {product.quantity} left in stock
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span
                  className="w-12 text-center font-medium"
                  role="spinbutton"
                  aria-valuenow={quantity}
                >
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.quantity, quantity + 1))
                  }
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  aria-label="Increase quantity"
                  disabled={quantity >= product.quantity}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={addingToCart || product.quantity === 0}
                className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                  />
                </svg>
                <span>
                  {addingToCart ? "Adding to cart..." : "Add to Cart"}
                </span>
              </button>

              <button
                onClick={handleGoToCart}
                className="w-full bg-gray-100 text-gray-900 py-4 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                  />
                </svg>
                <span>Go to Cart ({cartCount})</span>
              </button>
            </div>

            {/* Shipping Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-gray-900">Free Delivery</div>
                  <div className="text-sm text-gray-600">
                    Free shipping on orders over $50
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    30 Days Return
                  </div>
                  <div className="text-sm text-gray-600">
                    Satisfaction guaranteed or money back
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="max-w-6xl mx-auto mt-12">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8" role="tablist">
              {(["details", "reviews", "shipping"] as TabType[]).map(
                (tab: TabType) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    role="tab"
                    aria-selected={activeTab === tab}
                    className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                      activeTab === tab
                        ? "border-green-500 text-green-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {tab === "details"
                      ? "Product Details"
                      : tab === "reviews"
                      ? "Reviews"
                      : "Shipping & Returns"}
                  </button>
                )
              )}
            </nav>
          </div>

          <div className="py-8" role="tabpanel">
            {activeTab === "details" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Product Description
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {product.brand && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Brand
                    </h3>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 relative">
                        <Image
                          src={product.brand.image || "/placeholder.svg"}
                          alt={product.brand.name}
                          fill
                          className="object-contain"
                          sizes="48px"
                        />
                      </div>
                      <span className="font-medium">{product.brand.name}</span>
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Certifications
                  </h3>
                  <div className="flex space-x-4">
                    <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                      ✓ USDA Organic
                    </span>
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                      ✓ Non-GMO
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <div className="text-gray-500 mb-4">
                    <svg
                      className="w-16 h-16 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No reviews yet
                  </h3>
                  <p className="text-gray-600">
                    Be the first to review this product
                  </p>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Shipping Information
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Free shipping on orders over $50</li>
                      <li>• Standard delivery: 3-5 business days</li>
                      <li>• Express delivery: 1-2 business days</li>
                      <li>• Same day delivery available in select areas</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Return Policy
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• 30-day return window</li>
                      <li>• Items must be in original condition</li>
                      <li>• Free returns for defective items</li>
                      <li>• Refund processed within 5-7 business days</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="max-w-6xl mx-auto mt-16">
            <ProductGrid
              products={relatedProducts}
              title="You May Also Like"
              loading={false}
              isWishlistPage={false}
            />
          </div>
        )}
      </div>
    </div>
  );
}