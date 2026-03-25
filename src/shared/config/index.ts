export const API_BASE_URL = "https://dummyjson.com";

export const STORAGE_KEYS = {
  TOKEN: "auth_token",
  USER: "auth_user",
} as const;

export const QUERY_KEYS = {
  PRODUCTS: "products",
  PRODUCTS_SEARCH: "products_search",
  AUTH_ME: "auth_me",
} as const;

export const PRODUCTS_LIMIT = 30;
