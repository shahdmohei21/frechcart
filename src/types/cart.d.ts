import { Product } from "./product";

export interface CartProduct {
  product: Product;
  price: number;
  count: number;
}

export interface CartInfo {
  _id: string;
  products: CartProduct[];
}

export interface CartContextType {
  cartInfo: CartInfo;
  setCartInfo: React.Dispatch<React.SetStateAction<CartInfo>>;
  cartCount: number;
  refreshCart: () => Promise<void>;
  isError: boolean;
  isLoading: boolean;
  error: Error | null;
  handleAddingProductToCart: ({ id }: { id: string }) => Promise<void>;
  handleRemoveFromCart: ({ id }: { id: string }) => Promise<void>;
  handleUpdateProductQuantity: ({
    id,
    count,
  }: {
    id: string;
    count: number;
  }) => Promise<void>;
  handleClearCart: () => Promise<void>;
}
