"use client";

import Link from "next/link";
import { OrderSummaryProps } from "@/types/order";

const OrderSummary = ({
  cartInfo,
  selectedAddress,
  onCheckout,
  isUpdating,
  getTotalPrice,
  getTotalItems,
}: OrderSummaryProps) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 sticky top-4">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Items ({getTotalItems()})</span>
          <span>{getTotalPrice()} EGP</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className="text-green-600 font-medium">Free</span>
        </div>
        <div className="border-t border-gray-200 pt-3">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span className="text-green-600">{getTotalPrice()} EGP</span>
          </div>
        </div>
      </div>

      <button
        onClick={onCheckout}
        disabled={isUpdating || !cartInfo?.products?.length || !selectedAddress}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-medium transition-all mb-4 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {isUpdating ? (
          <div className="flex items-center justify-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Processing...
          </div>
        ) : (
          "Proceed to Checkout"
        )}
      </button>

      <Link
        href="/"
        className="w-full border border-green-600 text-green-600 hover:bg-green-50 py-3 px-4 rounded-lg font-medium transition-all text-center block hover:shadow-sm"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSummary;
