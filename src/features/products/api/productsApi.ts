import { apiGet } from "@/shared/api";
import { PRODUCTS_LIMIT } from "@/shared/config";
import {
  mapProductsResponseDto,
  type ProductsResponse,
  type ProductsResponseDto,
} from "@/entities/product/model/types";

export async function getProductsApi(): Promise<ProductsResponse> {
  const dto = await apiGet<ProductsResponseDto>(
    `/products?limit=${PRODUCTS_LIMIT}&skip=0`
  );
  return mapProductsResponseDto(dto);
}

export async function searchProductsApi(query: string): Promise<ProductsResponse> {
  const dto = await apiGet<ProductsResponseDto>(
    `/products/search?q=${encodeURIComponent(query)}&limit=${PRODUCTS_LIMIT}`
  );
  return mapProductsResponseDto(dto);
}
