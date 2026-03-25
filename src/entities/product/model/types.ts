export interface ProductDto {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string | undefined;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ReviewDto[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  images: string[];
  thumbnail: string;
}

export interface ReviewDto {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductsResponseDto {
  products: ProductDto[];
  total: number;
  skip: number;
  limit: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  brand: string;
  sku: string;
  category: string;
  thumbnail: string;
  stock: number;
  description: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface LocalProduct extends Product {
  isLocal: true;
}

export type AnyProduct = Product | LocalProduct;

export function mapProductDtoToProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    title: dto.title,
    price: dto.price,
    rating: dto.rating,
    brand: dto.brand ?? "—",
    sku: dto.sku,
    category: dto.category,
    thumbnail: dto.thumbnail,
    stock: dto.stock,
    description: dto.description,
  };
}

export function mapProductsResponseDto(dto: ProductsResponseDto): ProductsResponse {
  return {
    products: dto.products.map(mapProductDtoToProduct),
    total: dto.total,
    skip: dto.skip,
    limit: dto.limit,
  };
}

export type SortField = "price" | "rating";
export type SortDirection = "asc" | "desc";

export interface SortState {
  field: SortField | null;
  direction: SortDirection;
}

export interface AddProductForm {
  title: string;
  price: number;
  brand: string;
  sku: string;
}
