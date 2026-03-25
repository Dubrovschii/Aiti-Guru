import { create } from "zustand";
import { STORAGE_KEYS } from "@/shared/config";
import type { AuthSession, User } from "@/entities/user/model/types";

function setCookie(name: string, value: string, persistent: boolean): void {
  const expires = persistent
    ? `; expires=${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()}`
    : "";
  document.cookie = `${name}=${value}${expires}; path=/; SameSite=Lax`;
}

function deleteCookie(name: string): void {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  setSession: (session: AuthSession, rememberMe: boolean) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState & AuthActions>()((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  setSession: (session, rememberMe) => {
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEYS.TOKEN, session.token);
    storage.setItem(STORAGE_KEYS.USER, JSON.stringify(session.user));

    setCookie(STORAGE_KEYS.TOKEN, session.token, rememberMe);

    set({
      token: session.token,
      user: session.user,
      isAuthenticated: true,
    });
  },

  clearSession: () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    sessionStorage.removeItem(STORAGE_KEYS.TOKEN);
    sessionStorage.removeItem(STORAGE_KEYS.USER);
    deleteCookie(STORAGE_KEYS.TOKEN);

    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });
  },
}));

export function hydrateAuthStore(): void {
  if (typeof window === "undefined") return;

  const token =
    localStorage.getItem(STORAGE_KEYS.TOKEN) ?? sessionStorage.getItem(STORAGE_KEYS.TOKEN);

  const userRaw =
    localStorage.getItem(STORAGE_KEYS.USER) ?? sessionStorage.getItem(STORAGE_KEYS.USER);

  if (token && userRaw) {
    try {
      const user = JSON.parse(userRaw) as User;
      useAuthStore.setState({ token, user, isAuthenticated: true });
    } catch {
      // невалидный JSON — очищаем
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }
}
