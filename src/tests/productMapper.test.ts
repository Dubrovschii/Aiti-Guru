import { describe, it, expect } from "vitest";
import {
  mapProductDtoToProduct,
  mapProductsResponseDto,
  type ProductDto,
  type ProductsResponseDto,
} from "@/entities/product/model/types";

const mockDto: ProductDto = {
  id: 1,
  title: "iPhone 9",
  description: "An apple mobile which is nothing like apple",
  category: "smartphones",
  price: 549.99,
  discountPercentage: 12.96,
  rating: 4.69,
  stock: 94,
  tags: ["smartphones"],
  brand: "Apple",
  sku: "RCH45Q1A",
  weight: 1,
  dimensions: { width: 2.26, height: 4.86, depth: 0.27 },
  warrantyInformation: "1 year warranty",
  shippingInformation: "Ships in 1 month",
  availabilityStatus: "In Stock",
  reviews: [],
  returnPolicy: "30 days return policy",
  minimumOrderQuantity: 1,
  meta: {
    createdAt: "2024-05-23T08:56:21.618Z",
    updatedAt: "2024-05-23T08:56:21.618Z",
    barcode: "0764947970207",
    qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
  },
  images: ["https://cdn.dummyjson.com/products/images/smartphones/iPhone%209/1.png"],
  thumbnail: "https://cdn.dummyjson.com/products/images/smartphones/iPhone%209/thumbnail.png",
};

describe("mapProductDtoToProduct", () => {
  it("should map all required fields correctly", () => {
    const product = mapProductDtoToProduct(mockDto);

    expect(product.id).toBe(1);
    expect(product.title).toBe("iPhone 9");
    expect(product.price).toBe(549.99);
    expect(product.rating).toBe(4.69);
    expect(product.brand).toBe("Apple");
    expect(product.sku).toBe("RCH45Q1A");
    expect(product.category).toBe("smartphones");
    expect(product.thumbnail).toBe(mockDto.thumbnail);
  });

  it("should use fallback '—' when brand is undefined", () => {
    // Создаем новый объект, копируя все поля кроме brand
    const dtoNoBrand: ProductDto = {
      ...mockDto,
      brand: undefined, // здесь можно просто указать undefined, если brand optional
    };

    const product = mapProductDtoToProduct(dtoNoBrand);
    expect(product.brand).toBe("—");
  });

  it("should NOT include raw DTO fields in the domain model", () => {
    const product = mapProductDtoToProduct(mockDto) as unknown as Record<string, unknown>;

    expect(product.discountPercentage).toBeUndefined();
    expect(product.meta).toBeUndefined();
    expect(product.reviews).toBeUndefined();
    expect(product.images).toBeUndefined();
  });
});

describe("mapProductsResponseDto", () => {
  it("should map all products and preserve pagination fields", () => {
    const dto: ProductsResponseDto = {
      products: [mockDto],
      total: 100,
      skip: 0,
      limit: 30,
    };

    const response = mapProductsResponseDto(dto);

    expect(response.total).toBe(100);
    expect(response.skip).toBe(0);
    expect(response.limit).toBe(30);
    expect(response.products).toHaveLength(1);
    expect(response.products[0]?.title).toBe("iPhone 9");
  });

  it("should return empty products array for empty input", () => {
    const dto: ProductsResponseDto = { products: [], total: 0, skip: 0, limit: 30 };
    const response = mapProductsResponseDto(dto);
    expect(response.products).toHaveLength(0);
  });
});
