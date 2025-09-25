"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { Star, ShoppingCart, Heart, Eye } from "lucide-react";
import { useCart } from "@/context/CartProvider";
import { useWishlist } from "@/context/WishlistContext";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  isWishlistPage?: boolean;
  onRemoveFromWishlist?: (id: string) => Promise<void>;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlistPage = false,
  onRemoveFromWishlist,
}) => {
  const { handleAddingProductToCart } = useCart();
  const { addItem, removeItem, isInWishlist: checkWishlist } = useWishlist();

  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [animate, setAnimate] = useState(false);

  const inWishlist = checkWishlist(product._id);

  const toggleWishlist = async () => {
    if (wishlistLoading) return;
    setWishlistLoading(true);
    try {
      if (inWishlist) {
        if (isWishlistPage && onRemoveFromWishlist) {
          await onRemoveFromWishlist(product._id);
        } else {
          await removeItem(product._id);
        }
      } else {
        await addItem(product._id);
      }
    } finally {
      setWishlistLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (cartLoading) return;
    setCartLoading(true);
    try {
      await handleAddingProductToCart({ id: product._id });

      // trigger bounce animation
      setAnimate(true);
      setTimeout(() => setAnimate(false), 500);
    } catch (err) {
      console.error("Add to cart failed:", err);
    } finally {
      setCartLoading(false);
    }
  };
  return (
    <div
      style={{ animation: "fadeInUp 0.5s ease-out forwards" }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-4 group transform hover:-translate-y-2 border border-gray-100 overflow-hidden relative"
    >
      {/* Product Image & Hover Buttons */}
      <div className="relative mb-4 w-full h-40 md:h-48">
        <div className="relative overflow-hidden rounded-xl w-full h-full">
          <Image
            src={product.imageCover || "/placeholder.svg"}
            alt={product.title}
            width={400}
            height={300}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 flex flex-col gap-2">
          <button
            onClick={toggleWishlist}
            disabled={wishlistLoading}
            className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 border border-white/20"
          >
            <Heart
              className={`w-4 h-4 transition-colors duration-300 ${
                inWishlist
                  ? "fill-red-500 text-red-500"
                  : "text-red-500 hover:fill-current"
              }`}
            />
          </button>

          <Link href={`/products/${product._id}`}>
            <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 border border-white/20">
              <Eye className="w-4 h-4 text-blue-500 transition-colors duration-300" />
            </button>
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div className="relative z-10">
        <div className="inline-block bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-green-200">
          {product.category?.name || "Electronics"}
        </div>

        <h3 className="font-bold text-gray-900 mb-3 line-clamp-2 text-sm md:text-base leading-tight group-hover:text-green-700 transition-colors duration-300">
          {product.title}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 transition-all duration-300 ${
                  i < Math.floor(product.ratingsAverage || 4)
                    ? "fill-current text-yellow-400 drop-shadow-sm"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 font-medium">
            {(product.ratingsAverage || 4.0).toFixed(1)}
          </span>
          <span className="text-xs text-gray-400">
            ({product.ratingsQuantity || 0})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            {product.priceAfterDiscount &&
            product.priceAfterDiscount < product.price ? (
              <>
                <span className="font-bold text-green-600 text-lg">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-sm text-gray-400 line-through">
                  {product.price} EGP
                </span>
              </>
            ) : (
              <span className="font-bold text-gray-900 text-lg">
                {product.price} EGP
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={cartLoading}
            className={`bg-gradient-to-r from-green-500 to-green-600 
              hover:from-green-600 hover:to-green-700 text-white p-3 
              rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 
              transform hover:scale-110 ${
                cartLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
          >
            <ShoppingCart
              className={`w-5 h-5 transition-transform duration-300 
                hover:animate-bounce ${animate ? "animate-bounce" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Inline keyframes */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
