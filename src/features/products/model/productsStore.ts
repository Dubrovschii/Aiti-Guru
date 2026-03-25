import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type {
  AnyProduct,
  AddProductForm,
  SortState,
  SortField,
  SortDirection,
  Product,
} from "@/entities/product/model/types";

let localIdCounter = -1;

export const PAGE_SIZE = 5;

interface ProductsState {
  localProducts: AnyProduct[];
  sort: SortState;
  searchQuery: string;
  currentPage: number;
}

interface ProductsActions {
  addLocalProduct: (form: AddProductForm) => void;
  setSort: (field: SortField) => void;
  setSearchQuery: (query: string) => void;
  resetSort: () => void;
  setCurrentPage: (page: number) => void;
  applySortToProducts: (products: AnyProduct[]) => AnyProduct[];
  mergeWithLocalProducts: (apiProducts: Product[]) => AnyProduct[];
}

const DEFAULT_SORT: SortState = {
  field: null,
  direction: "asc",
};

export const useProductsStore = create<ProductsState & ProductsActions>()(
  devtools(
    (set, get) => ({
      localProducts: [],
      sort: DEFAULT_SORT,
      searchQuery: "",
      currentPage: 1,

      addLocalProduct: (form) => {
        const newProduct: AnyProduct = {
          id: localIdCounter--,
          title: form.title,
          price: form.price,
          rating: 0,
          brand: form.brand,
          sku: form.sku,
          category: "local",
          thumbnail: "",
          stock: 0,
          description: "",
          isLocal: true,
        };
        set((state) => ({
          localProducts: [newProduct, ...state.localProducts],
          currentPage: 1,
        }));
      },

      setSort: (field) => {
        set((state) => {
          const isSameField = state.sort.field === field;
          const nextDirection: SortDirection =
            isSameField && state.sort.direction === "asc" ? "desc" : "asc";
          return {
            sort: { field, direction: nextDirection },
            currentPage: 1,
          };
        });
      },

      resetSort: () => {
        set({ sort: DEFAULT_SORT, currentPage: 1 });
      },

      setSearchQuery: (query) => {
        set({ searchQuery: query, currentPage: 1 });
      },

      setCurrentPage: (page) => {
        set({ currentPage: page });
      },

      applySortToProducts: (products) => {
        const { sort } = get();
        if (!sort.field) return products;
        return [...products].sort((a, b) => {
          const valA = a[sort.field!];
          const valB = b[sort.field!];
          const multiplier = sort.direction === "asc" ? 1 : -1;
          return (valA - valB) * multiplier;
        });
      },

      mergeWithLocalProducts: (apiProducts) => {
        const { localProducts } = get();
        return [...localProducts, ...apiProducts];
      },
    }),
    { name: "ProductsStore" }
  )
);
