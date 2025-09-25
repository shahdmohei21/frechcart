"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { toast } from "react-toastify";
import * as cartApi from "@/lib/services/cartApi";
import Swal from "sweetalert2";
import { CartInfo, CartContextType } from "@/types/cart";

export const CartContext = createContext<CartContextType | null>(null);

export default function CartProvider({ children }: { children: ReactNode }) {
  const [cartInfo, setCartInfo] = useState<CartInfo>({ _id: "", products: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const handleFetchCartItems = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await cartApi.getCart();
      if (response.status === "success") {
        setCartInfo(response.data);
      }
    } catch (err) {
      setIsError(true);
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAddingProductToCart: CartContextType["handleAddingProductToCart"] =
    async ({ id }) => {
      try {
        const response = await cartApi.addToCart(id);
        if (response.status === "success") {
          toast.success("Product added to cart");
          await handleFetchCartItems();
        }
      } catch (err) {
        setIsError(true);
        setError(err as Error);
        toast.error("Failed to add product to cart");
      }
    };

  const handleRemoveFromCart: CartContextType["handleRemoveFromCart"] = async ({
    id,
  }) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        iconColor: "#d33",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        const response = await cartApi.removeFromCart(id);
        if (response.status === "success") {
          await handleFetchCartItems();
          toast.success("Item removed from cart");
        }
      }
    } catch (err) {
      toast.error("Failed to remove item");
      throw err;
    }
  };

  const handleUpdateProductQuantity: CartContextType["handleUpdateProductQuantity"] =
    async ({ id, count }) => {
      try {
        setCartInfo((prev) => ({
          ...prev,
          products: prev.products.map((item) =>
            item.product._id === id ? { ...item, count } : item
          ),
        }));

        const response = await cartApi.updateCartItemQuantity(id, count);

        if (response.status !== "success") {
          await handleFetchCartItems();
          toast.error("Failed to update quantity");
        }
      } catch (err) {
        console.error("Failed to update quantity:", err);
        toast.error("Failed to update quantity");
        await handleFetchCartItems();
      }
    };

  const handleClearCart: CartContextType["handleClearCart"] = async () => {
    try {
      const result = await Swal.fire({
        title: "Clear entire cart?",
        text: "This will remove all items from your cart!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, clear cart!",
      });

      if (result.isConfirmed) {
        const response = await cartApi.clearCart();
        if (response.message === "success") {
          await handleFetchCartItems();
          toast.success("Cart cleared successfully");
        }
      }
    } catch (err) {
      toast.error("Failed to clear cart");
      throw err;
    }
  };

  const cartCount =
    cartInfo?.products?.reduce((sum, item) => sum + (item.count || 0), 0) || 0;

  useEffect(() => {
    handleFetchCartItems();
  }, [handleFetchCartItems]);

  return (
    <CartContext.Provider
      value={{
        cartInfo,
        setCartInfo,
        cartCount,
        refreshCart: handleFetchCartItems,
        isError,
        isLoading,
        error,
        handleAddingProductToCart,
        handleRemoveFromCart,
        handleUpdateProductQuantity,
        handleClearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
