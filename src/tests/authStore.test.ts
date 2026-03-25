import { describe, it, expect, beforeEach } from "vitest";
import { useAuthStore } from "@/features/auth/model/authStore";
import type { AuthSession } from "@/entities/user/model/types";

const mockSession: AuthSession = {
  token: "test-token-123",
  user: {
    id: 1,
    username: "emilys",
    email: "emily@example.com",
    fullName: "Emily Smith",
    image: "https://example.com/avatar.png",
  },
};

describe("useAuthStore", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    useAuthStore.setState({ token: null, user: null, isAuthenticated: false });
  });

  it("should save to localStorage when rememberMe=true", () => {
    const { setSession } = useAuthStore.getState();
    setSession(mockSession, true);

    expect(localStorage.getItem("auth_token")).toBe("test-token-123");
    expect(sessionStorage.getItem("auth_token")).toBeNull();
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(useAuthStore.getState().user?.username).toBe("emilys");
  });

  it("should save to sessionStorage when rememberMe=false", () => {
    const { setSession } = useAuthStore.getState();
    setSession(mockSession, false);

    expect(sessionStorage.getItem("auth_token")).toBe("test-token-123");
    expect(localStorage.getItem("auth_token")).toBeNull();
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });

  it("should clear both storages on clearSession", () => {
    localStorage.setItem("auth_token", "test");
    sessionStorage.setItem("auth_token", "test");

    const { clearSession } = useAuthStore.getState();
    clearSession();

    expect(localStorage.getItem("auth_token")).toBeNull();
    expect(sessionStorage.getItem("auth_token")).toBeNull();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });
});
