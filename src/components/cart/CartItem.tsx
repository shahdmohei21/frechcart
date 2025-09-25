"use client";

import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";
import { CartProduct as CartItemType } from "@/types/cart";
import { useCart } from "@/context/CartProvider";

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { handleRemoveFromCart, handleUpdateProductQuantity } = useCart();

  const productId = item.product?._id;

  return (
    <div className="bg-white rounded-lg p-4 mb-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={
              item.product?.imageCover ||
              "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop"
            }
            alt={item.product?.title || "Product"}
            width={80}
            height={80}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
            {item.product?.title || "Product Name"}
          </h3>
          <p className="text-green-600 font-semibold mb-3">
            Price: {item.price} EGP
          </p>

          {productId && (
            <button
              onClick={() => handleRemoveFromCart({ id: productId })}
              className="inline-flex items-center text-red-600 hover:text-red-700 text-sm font-medium transition-colors"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Remove
            </button>
          )}
        </div>

        <div className="flex items-center border border-green-500 rounded-lg">
          <button
            aria-label="Decrease quantity"
            onClick={() =>
              productId &&
              handleUpdateProductQuantity({
                id: productId,
                count: item.count - 1,
              })
            }
            disabled={item.count <= 1}
            className="w-8 h-8 flex items-center justify-center text-green-600 hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-l-lg"
          >
            <Minus className="w-4 h-4" />
          </button>

          <span className="w-8 h-8 flex items-center justify-center text-green-600 font-medium bg-green-50">
            {item.count}
          </span>

          <button
            aria-label="Increase quantity"
            onClick={() =>
              productId &&
              handleUpdateProductQuantity({
                id: productId,
                count: item.count + 1,
              })
            }
            className="w-8 h-8 flex items-center justify-center text-green-600 hover:bg-green-50 transition-colors rounded-r-lg"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
