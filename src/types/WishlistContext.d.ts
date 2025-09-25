export interface WishlistContextType {
  wishlist: Product[];
  loading: boolean;
  error: Error | null;
  fetchWishlist: () => Promise<void>;
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
}
