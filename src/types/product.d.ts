export interface Product {
  _id: string;
  id: string; // some APIs use id in addition to _id
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  images: string[];
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  category: ProductCategory;
  brand: ProductBrand;
  subcategory?: ProductSubcategory[];
  createdAt: string;
  updatedAt: string;
}
export interface ProductResponse {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: Product[];
}

