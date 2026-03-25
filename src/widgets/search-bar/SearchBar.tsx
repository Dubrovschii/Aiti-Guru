"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useProductsStore } from "@/features/products/model/productsStore";
import { debounce } from "@/shared/lib";
import { cn } from "@/shared/lib";
import Input from "@/shared/ui/input/Input";

const DEBOUNCE_MS = 400;

export function SearchBar() {
  const { setSearchQuery } = useProductsStore();
  const [localValue, setLocalValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSetQuery = useCallback(
    debounce((q: unknown) => setSearchQuery(q as string), DEBOUNCE_MS),
    [setSearchQuery]
  );

  useEffect(() => {
    debouncedSetQuery(localValue);
  }, [localValue, debouncedSetQuery]);

  const handleClear = () => {
    setLocalValue("");
    setSearchQuery("");
    inputRef.current?.focus();
  };

  return (
    <div className="relative flex w-full max-w-[1023px] items-center">
      <Input
        ref={inputRef}
        type="text"
        placeholder="Поиск товаров..."
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        height={48}
        className={cn("w-[200px] md:w-[300px] xl:w-[780px]")}
        prefix={
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[24px] w-[24px] -translate-y-1/2 text-[#CACACA]" />
        }
        suffix={
          localValue ? (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          ) : null
        }
      />
    </div>
  );
}
