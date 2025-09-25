import { CartInfo } from "./cart";
import { Address } from "./address";

export interface OrderSummaryProps {
  cartInfo: CartInfo | null;
  selectedAddress: Address | null;
  onCheckout: () => void;
  isUpdating: boolean;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}
