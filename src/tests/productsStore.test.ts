import { describe, it, expect, beforeEach } from "vitest";
import { useProductsStore } from "@/features/products/model/productsStore";
import type { Product } from "@/entities/product/model/types";

const mockProduct: Product = {
  id: 1,
  title: "Test Product",
  price: 100,
  rating: 4.5,
  brand: "TestBrand",
  sku: "TST-001",
  category: "test",
  thumbnail: "",
  stock: 10,
  description: "",
};

const mockProduct2: Product = {
  ...mockProduct,
  id: 2,
  title: "Second Product",
  price: 50,
  rating: 3.0,
};

describe("useProductsStore", () => {
  beforeEach(() => {
    useProductsStore.setState({
      localProducts: [],
      sort: { field: null, direction: "asc" },
      searchQuery: "",
    });
  });

  it("should add a local product", () => {
    const { addLocalProduct } = useProductsStore.getState();

    addLocalProduct({ title: "New Item", price: 99, brand: "Brand", sku: "SKU-1" });

    const { localProducts } = useProductsStore.getState();
    expect(localProducts).toHaveLength(1);
    expect(localProducts[0]?.title).toBe("New Item");
    expect(localProducts[0]?.price).toBe(99);
    expect("isLocal" in (localProducts[0] ?? {})).toBe(true);
  });

  it("should toggle sort direction on same field", () => {
    const { setSort } = useProductsStore.getState();

    setSort("price");
    expect(useProductsStore.getState().sort).toEqual({ field: "price", direction: "asc" });

    setSort("price");
    expect(useProductsStore.getState().sort).toEqual({ field: "price", direction: "desc" });

    setSort("price");
    expect(useProductsStore.getState().sort).toEqual({ field: "price", direction: "asc" });
  });

  it("should reset direction to asc when switching to a different field", () => {
    const { setSort } = useProductsStore.getState();
    setSort("price");
    setSort("price");
    setSort("rating");
    expect(useProductsStore.getState().sort).toEqual({ field: "rating", direction: "asc" });
  });

  it("should sort products by price asc", () => {
    const { setSort, applySortToProducts } = useProductsStore.getState();
    setSort("price");
    const sorted = applySortToProducts([mockProduct, mockProduct2]);
    expect(sorted[0]?.price).toBe(50);
    expect(sorted[1]?.price).toBe(100);
  });

  it("should sort products by price desc", () => {
    const { setSort, applySortToProducts } = useProductsStore.getState();
    setSort("price");
    setSort("price");

    const sorted = applySortToProducts([mockProduct, mockProduct2]);
    expect(sorted[0]?.price).toBe(100);
    expect(sorted[1]?.price).toBe(50);
  });

  it("should update search query", () => {
    const { setSearchQuery } = useProductsStore.getState();
    setSearchQuery("iphone");
    expect(useProductsStore.getState().searchQuery).toBe("iphone");
  });

  it("mergeWithLocalProducts prepends local products before API products", () => {
    const { addLocalProduct, mergeWithLocalProducts } = useProductsStore.getState();
    addLocalProduct({ title: "Local", price: 1, brand: "B", sku: "S" });

    const merged = mergeWithLocalProducts([mockProduct]);
    expect(merged[0]?.title).toBe("Local");
    expect(merged[1]?.title).toBe("Test Product");
  });
});
