"use client";

import { ReactNode } from "react";
import ScrollToTop from "../components/ScrollToTopt";
import Footer from "../components/Footer";
import Header from "../components/Header";
import CartProvider from "../context/CartProvider";
import { WishlistProvider } from "../context/WishlistContext"; // adjust path

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-1 min-h-screen relative">
            <ScrollToTop />
            {children}
          </main>
          <Footer />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
