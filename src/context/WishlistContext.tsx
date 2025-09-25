// src/context/WishlistContext.tsx
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "@/lib/services/wishlistApi";
import type { Product } from "../types/product";
import { WishlistContextType } from "@/types/WishlistContext";

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};

interface WishlistProviderProps {
  children: ReactNode;
}

export const WishlistProvider: React.FC<WishlistProviderProps> = ({
  children,
}) => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchWishlist = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getWishlist();
      setWishlist(data?.data || []);
    } catch (err) {
      console.error("Failed to fetch wishlist:", err);
      setError(err instanceof Error ? err : new Error("Unknown error"));
    } finally {
      setLoading(false);
    }
  }, []);

  const addItem = async (productId: string) => {
    try {
      setWishlist((prev) => [...prev, { _id: productId } as Product]);
      await addToWishlist(productId);
    } catch (err) {
      console.error("Failed to add to wishlist:", err);
      setWishlist((prev) => prev.filter((item) => item._id !== productId));
    }
  };

  const removeItem = async (productId: string) => {
    try {
      setWishlist((prev) => prev.filter((item) => item._id !== productId));
      await removeFromWishlist(productId);
    } catch (err) {
      console.error("Failed to remove from wishlist:", err);
      setWishlist((prev) => [...prev, { _id: productId } as Product]);
    }
  };

  const isInWishlist = (productId: string) =>
    wishlist.some((item) => item._id === productId);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        error,
        fetchWishlist,
        addItem,
        removeItem,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
