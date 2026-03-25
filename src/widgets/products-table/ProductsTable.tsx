"use client";

import { useProducts } from "@/features/products/model/useProducts";
import { useProductsStore, PAGE_SIZE } from "@/features/products/model/productsStore";
import { cn, formatPrice } from "@/shared/lib";
import type { SortField } from "@/entities/product/model/types";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Star,
  CircleEllipsis,
  CirclePlus,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AddProductModal } from "@/widgets/add-product-modal/AddProductModal";
const COLUMNS: {
  key: string;
  label: string;
  sortable?: boolean;
  sortField?: SortField;
  width?: string;
}[] = [
  { key: "checkbox", label: "", width: "w-10" },
  { key: "title", label: "Наименование", width: "w-10" },
  { key: "brand", label: "Вендор", width: "w-36" },
  { key: "id", label: "Артикул", width: "w-24" },
  { key: "rating", label: "Оценка", sortable: true, sortField: "rating", width: "w-28" },
  { key: "price", label: "Цена, ₽", sortable: true, sortField: "price", width: "w-32" },
  { key: "actions", label: "", width: "w-12" },
];

function SortIcon({
  field,
  currentField,
  direction,
}: {
  field: SortField;
  currentField: SortField | null;
  direction: "asc" | "desc";
}) {
  if (currentField !== field) return <ArrowUpDown size={14} className="text-slate-400" />;
  return direction === "asc" ? (
    <ArrowUp size={14} className="text-brand-500" />
  ) : (
    <ArrowDown size={14} className="text-brand-500" />
  );
}

function Checkbox({
  checked,
  indeterminate,
  onChange,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      className={cn(
        "flex h-4 w-4 items-center justify-center rounded border transition-all duration-150",
        checked || indeterminate
          ? "border-brand-500 bg-brand-500"
          : "hover:border-brand-400 border-slate-300 bg-white"
      )}
    >
      {indeterminate && !checked ? (
        <span className="block h-0.5 w-2 rounded bg-white" />
      ) : checked ? (
        <svg viewBox="0 0 10 8" className="h-2.5 w-2.5 fill-none stroke-white stroke-2">
          <polyline points="1,4 4,7 9,1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </button>
  );
}

export function ProductsTable() {
  const { products, isLoading, isFetching, isError, error, refetch } = useProducts();
  const { sort, setSort, currentPage, setCurrentPage } = useProductsStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return products.slice(start, start + PAGE_SIZE);
  }, [products, currentPage]);

  const visiblePages = useMemo(() => {
    const pages: (number | "...")[] = [];
    const SHOW = 5;

    if (totalPages <= SHOW) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let start = Math.max(currentPage - Math.floor(SHOW / 2), 1);
    let end = start + SHOW - 1;
    if (end > totalPages) {
      end = totalPages;
      start = Math.max(end - SHOW + 1, 1);
    }

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push("...");
    }
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages) {
      if (end < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  }, [currentPage, totalPages]);

  const allSelected =
    paginatedProducts.length > 0 && paginatedProducts.every((p) => selectedIds.has(p.id));
  const someSelected = paginatedProducts.some((p) => selectedIds.has(p.id)) && !allSelected;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedProducts.forEach((p) => next.delete(p.id));
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedProducts.forEach((p) => next.add(p.id));
        return next;
      });
    }
  };

  const toggleOne = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-red-100 bg-red-50 py-16 text-center">
        <p className="text-sm font-medium text-red-600">Ошибка загрузки данных</p>
        <p className="mt-1 text-xs text-red-400">
          {error instanceof Error ? error.message : "Неизвестная ошибка"}
        </p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg border border-red-200 bg-white px-4 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
        >
          Попробовать снова
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
      <AddProductModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <div className="h-0.5 w-full bg-slate-100">
        {(isLoading || isFetching) && (
          <div className="h-full animate-[progress_1.4s_ease-in-out_infinite] bg-brand-500" />
        )}
      </div>

      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">Товары</span>
          {selectedIds.size > 0 && (
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600">
              Выбрано: {selectedIds.size}
            </span>
          )}
        </div>
        <div className="flex gap-[8px]">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            title="Обновить"
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-md border border-[#ECECEB]",
              "h-[42px] w-[42px] transition-colors hover:bg-slate-100 hover:text-slate-600",
              isFetching && "animate-spin"
            )}
          >
            <RefreshCw size={22} />
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand-500/20 transition-colors hover:bg-brand-700"
          >
            <CirclePlus size={15} />
            Добавить
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500",
                    col.key === "checkbox" && "border-l-2 border-l-transparent",
                    col.width,
                    col.sortable && "cursor-pointer select-none hover:text-slate-700"
                  )}
                  onClick={
                    col.sortable && col.sortField ? () => setSort(col.sortField!) : undefined
                  }
                >
                  {col.key === "checkbox" ? (
                    <Checkbox
                      checked={allSelected}
                      indeterminate={someSelected}
                      onChange={toggleAll}
                    />
                  ) : (
                    <div className="flex items-center gap-1.5">
                      {col.label}
                      {col.sortable && col.sortField && (
                        <SortIcon
                          field={col.sortField}
                          currentField={sort.field}
                          direction={sort.direction}
                        />
                      )}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {isLoading
              ? Array.from({ length: PAGE_SIZE }).map((_, i) => <SkeletonRow key={i} />)
              : paginatedProducts.map((product) => {
                  const isSelected = selectedIds.has(product.id);
                  return (
                    <tr
                      key={product.id}
                      onClick={() => toggleOne(product.id)}
                      className={cn(
                        "group cursor-pointer transition-colors",
                        isSelected ? "bg-brand-50/60 hover:bg-brand-50" : "hover:bg-slate-50/80"
                      )}
                    >
                      <td
                        className={cn(
                          "border-l-2 px-4 py-3 transition-colors duration-150",
                          isSelected ? "border-l-brand-500" : "border-l-transparent"
                        )}
                      >
                        <Checkbox checked={isSelected} onChange={() => toggleOne(product.id)} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {product.thumbnail ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={product.thumbnail}
                              alt={product.title}
                              className="h-8 w-8 flex-shrink-0 rounded-md bg-slate-100 object-cover"
                            />
                          ) : (
                            <div className="h-8 w-8 flex-shrink-0 rounded-md bg-slate-100" />
                          )}
                          <span className="line-clamp-1 font-medium text-slate-800">
                            {product.title}
                          </span>
                          {"isLocal" in product && (
                            <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                              Новый
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500">{product.brand}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">
                        #{Math.abs(product.id)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <Star
                            size={12}
                            className={cn(
                              "fill-current",
                              product.rating < 3.5 ? "text-red-400" : "text-amber-400"
                            )}
                          />
                          <span
                            className={cn(
                              "font-medium tabular-nums",
                              product.rating < 3.5 ? "text-red-500" : "text-slate-700"
                            )}
                          >
                            {product.rating.toFixed(1)}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-700">
                        {formatPrice(product.price)}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          title="Действия"
                          onClick={(e) => e.stopPropagation()}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-slate-100 hover:text-slate-500"
                        >
                          <CircleEllipsis size={26} color="#B2B3B9" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>

        {!isLoading && products.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm text-slate-400">Товары не найдены</p>
          </div>
        )}
      </div>

      {!isLoading && totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
          <span className="text-xs text-slate-400">
            Показано
            <span className="text-[#232323]">
              {" "}
              {(currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, products.length)}{" "}
            </span>
            из <span className="text-[#232323]">{products.length}</span>
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
                currentPage === 1
                  ? "cursor-not-allowed text-slate-300"
                  : "text-slate-500 hover:bg-slate-100"
              )}
            >
              <ChevronLeft size={15} />
            </button>

            {visiblePages.map((page, i) =>
              page === "..." ? (
                <span
                  key={i}
                  className="flex h-8 w-8 items-center justify-center text-xs text-slate-400"
                >
                  …
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium transition-colors",
                    currentPage === page
                      ? "bg-brand-500 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  )}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
                currentPage === totalPages
                  ? "cursor-not-allowed text-slate-300"
                  : "text-slate-500 hover:bg-slate-100"
              )}
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="border-l-2 border-l-transparent px-4 py-3">
        <div className="h-4 w-4 rounded bg-slate-100" />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 flex-shrink-0 rounded-md bg-slate-100" />
          <div className="h-3 w-40 rounded bg-slate-100" />
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="h-3 w-20 rounded bg-slate-100" />
      </td>
      <td className="px-4 py-3">
        <div className="h-3 w-12 rounded bg-slate-100" />
      </td>
      <td className="px-4 py-3">
        <div className="h-3 w-10 rounded bg-slate-100" />
      </td>
      <td className="px-4 py-3">
        <div className="h-3 w-16 rounded bg-slate-100" />
      </td>
      <td className="px-4 py-3">
        <div className="h-5 w-5 rounded-full bg-slate-100" />
      </td>
    </tr>
  );
}
