import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { cn, debounce, formatPrice } from "@/shared/lib";

describe("cn", () => {
  it("merges class names correctly", () => {
    expect(cn("a", "b")).toBe("a b");
    expect(cn("px-2", "px-4")).toBe("px-4"); // tailwind-merge
    expect(cn("text-red-500", false && "hidden", "font-bold")).toBe(
      "text-red-500 font-bold"
    );
  });
});

describe("formatPrice", () => {
  it("formats zero", () => {
    expect(formatPrice(0)).toContain("0");
  });

  it("formats a typical price", () => {
    const formatted = formatPrice(99.99);
    expect(formatted).toContain("99");
  });
});

describe("debounce", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("should not call the function immediately", () => {
    const fn = vi.fn();
    const debouncedFn = debounce(fn, 300);
    debouncedFn("arg");
    expect(fn).not.toHaveBeenCalled();
  });

  it("should call the function after the delay", () => {
    const fn = vi.fn();
    const debouncedFn = debounce(fn, 300);
    debouncedFn("arg");
    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledOnce();
    expect(fn).toHaveBeenCalledWith("arg");
  });

  it("should cancel previous call if invoked again within delay", () => {
    const fn = vi.fn();
    const debouncedFn = debounce(fn, 300);
    debouncedFn("first");
    vi.advanceTimersByTime(100);
    debouncedFn("second");
    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledOnce();
    expect(fn).toHaveBeenCalledWith("second");
  });
});
