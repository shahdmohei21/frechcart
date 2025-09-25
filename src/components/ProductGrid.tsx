// src/components/ProductGrid.tsx
import ProductCard from "./ProductCard";
import type { Product } from "../types/product";

interface ProductGridProps {
  products: Product[];
  title?: string;
  loading: boolean;
  isWishlistPage: boolean;
  onRemoveFromWishlist?: (id: string) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  title,
  isWishlistPage,
  onRemoveFromWishlist,
}) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="px-4 md:px-6 mb-6 md:mb-8">
      {title && (
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            isWishlistPage={isWishlistPage}
            onRemoveFromWishlist={
              onRemoveFromWishlist
                ? async (id: string) => {
                    onRemoveFromWishlist(id); // wrap in async so TS sees Promise<void>
                  }
                : undefined
            }
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
