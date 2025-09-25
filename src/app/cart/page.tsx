"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { CartContext } from "@/context/CartProvider";
import { createCheckoutSession } from "@/lib/services/checkoutService";
import { isAuthenticated } from "@/lib/services/auth";
import CartItem from "@/components/cart/CartItem";
import AddressManager from "@/components/cart/AddressManager";
import OrderSummary from "@/components/cart/OrderSummary";
import { Address } from "@/types/address";
import { CartContextType, CartProduct } from "@/types/cart";
import { CheckoutSessionResponse } from "@/types/CheckoutResponse ";
const CartPage: React.FC = () => {
  const cartContext = useContext<CartContextType | null>(CartContext);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState("");
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  if (!cartContext) return null;
  const { cartInfo, isLoading, handleClearCart } = cartContext;

  const proceedToCheckout = async () => {
    if (!cartInfo?.products?.length) return;

    if (!selectedAddress) {
      setError("Please select a shipping address");
      return;
    }

    try {
      setIsUpdating(true);

      if (!cartInfo?._id) {
        setError("Cart ID not found");
        return;
      }

      const data: CheckoutSessionResponse = await createCheckoutSession(
        cartInfo._id,
        selectedAddress,
        window.location.origin
      );

      if (data.status === "success" && data.session?.url) {
        window.location.href = data.session.url;
      } else {
        setError(data.message || "Failed to create checkout session");
      }
    } catch (err: unknown) {
      console.error("Error creating checkout session:", err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to checkout");
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const getTotalPrice = () =>
    (cartInfo?.products || []).reduce(
      (total: number, item: CartProduct) => total + item.price * item.count,
      0
    );

  const getTotalItems = () =>
    (cartInfo?.products || []).reduce(
      (total: number, item: CartProduct) => total + item.count,
      0
    );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Please log in
            </h2>
            <p className="text-gray-600 mb-8">
              You need to be logged in to view your shopping cart.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cartInfo?.products?.length) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Looks like you have not added any items to your cart yet.
            </p>
            <Link
              href="/"
              className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-green-600 hover:text-green-700 mb-4 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-green-600 font-semibold text-lg">
            Total: {getTotalPrice()} EGP
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Cart Items Section */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cartInfo?.products.map((item: CartProduct, index: number) => (
                <CartItem key={item.product?._id || index} item={item} />
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <button
                onClick={handleClearCart}
                className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors"
              >
                Clear All Items
              </button>

              <div className="text-sm text-gray-500">
                {getTotalItems()} item{getTotalItems() !== 1 ? "s" : ""} in cart
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <AddressManager
              selectedAddress={selectedAddress}
              setSelectedAddress={setSelectedAddress}
              onError={setError}
            />

            <OrderSummary
              cartInfo={cartInfo}
              selectedAddress={selectedAddress}
              onCheckout={proceedToCheckout}
              isUpdating={isUpdating}
              getTotalPrice={getTotalPrice}
              getTotalItems={getTotalItems}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
