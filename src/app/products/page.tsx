// app/products/page.tsx
import ProductsPage from "@/components/ProductsPage"; // keep your component in a separate file
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsPage />
    </Suspense>
  );
}
