import { useQuery } from "@tanstack/react-query";
import { useShallow } from "zustand/react/shallow";
import { QUERY_KEYS } from "@/shared/config";
import { getProductsApi, searchProductsApi } from "@/features/products/api/productsApi";
import { useProductsStore } from "./productsStore";
import { useMemo } from "react";

export function useProducts() {
  const { searchQuery, localProducts, sort } = useProductsStore(
    useShallow((s) => ({
      searchQuery: s.searchQuery,
      localProducts: s.localProducts,
      sort: s.sort,
    }))
  );

  const mergeWithLocalProducts = useProductsStore.getState().mergeWithLocalProducts;
  const applySortToProducts = useProductsStore.getState().applySortToProducts;

  const isSearching = searchQuery.trim().length > 0;

  const productsQuery = useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS],
    queryFn: getProductsApi,
    staleTime: 5 * 60 * 1000,
    enabled: !isSearching,
  });

  const searchResultQuery = useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS_SEARCH, searchQuery],
    queryFn: () => searchProductsApi(searchQuery),
    staleTime: 30 * 1000,
    enabled: isSearching,
  });

  const activeQuery = isSearching ? searchResultQuery : productsQuery;

  const products = useMemo(() => {
    const apiProducts = activeQuery.data?.products ?? [];
    const merged = mergeWithLocalProducts(apiProducts);
    return applySortToProducts(merged);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuery.data, localProducts, sort]);

  return {
    products,
    isLoading: activeQuery.isLoading,
    isFetching: activeQuery.isFetching,
    isError: activeQuery.isError,
    error: activeQuery.error,
    refetch: activeQuery.refetch,
    total: activeQuery.data?.total ?? 0,
  };
}
