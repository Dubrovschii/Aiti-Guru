"use client";
import type { FC } from "react";
import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

export enum PaginationVariant {
  PAGE = "page",
  CHAPTER = "chapter",
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onNextPage: () => void;
  onPrevPage: () => void;
  onPageChange: (page: number) => void;
  variant?: PaginationVariant;
  className?: string;
}

const PAGES_TO_SHOW = 5;

const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onNextPage,
  onPrevPage,
  onPageChange,
  variant,
  className,
}) => {
  const visiblePagesArray = useMemo(() => {
    const pagesArray: (number | string)[] = [];

    if (totalPages <= PAGES_TO_SHOW) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let start = Math.max(currentPage - Math.floor(PAGES_TO_SHOW / 2), 1);
    let end = start + PAGES_TO_SHOW - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(end - PAGES_TO_SHOW + 1, 1);
    }

    if (start > 1) {
      pagesArray.push(1);
      if (start > 2) pagesArray.push("...");
    }

    for (let i = start; i <= end; i++) {
      pagesArray.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pagesArray.push("...");
      pagesArray.push(totalPages);
    }

    return pagesArray;
  }, [currentPage, totalPages]);

  if (variant === PaginationVariant.CHAPTER) {
    return (
      <div
        className={clsx(
          "bg-card-primary flex h-[52px] w-fit min-w-[300px] items-center justify-between gap-x-16 rounded-[12px]",
          className
        )}
      >
        <button
          onClick={onPrevPage}
          disabled={currentPage === 1}
          className={clsx(
            "flex h-[52px] w-[52px] items-center justify-center rounded-l-[12px] rounded-r-none transition-colors",
            currentPage > 1 ? "hover:bg-hover-overlay" : "cursor-not-allowed opacity-50"
          )}
        >
          <ChevronLeft className="text-[#ccc]" />
        </button>

        <span className="text-text-primary text-[18px] font-medium leading-[150%]">
          Глава {currentPage}
        </span>

        <button
          onClick={onNextPage}
          disabled={currentPage === totalPages}
          className={clsx(
            "flex h-[52px] w-[52px] items-center justify-center rounded-l-none rounded-r-[12px] transition-colors",
            currentPage < totalPages ? "hover:bg-hover-overlay" : "cursor-not-allowed opacity-50"
          )}
        >
          <ChevronRight className="text-[#ccc]" />
        </button>
      </div>
    );
  }

  if (totalPages <= 1) return null;

  return (
    <div className="flex w-full items-center justify-between">
      <button
        onClick={onPrevPage}
        disabled={currentPage === 1}
        className={clsx(
          "flex h-[44px] w-[44px] items-center justify-center rounded-l-[12px] rounded-r-none transition-colors",
          currentPage > 1 ? "hover:bg-hover-overlay" : "cursor-not-allowed opacity-50"
        )}
      >
        <ChevronLeft className="text-[#ccc]" />
      </button>

      <div className="flex items-center gap-x-1">
        {visiblePagesArray.map((page, index) => (
          <div
            key={index}
            onClick={() => {
              if (page !== "..." && page !== currentPage) {
                onPageChange(Number(page));
              }
            }}
            className={clsx(
              "flex h-[44px] w-[44px] items-center justify-center rounded-[10px] text-[16px] leading-[24px]",
              {
                "bg-brand-primary text-text-inverted cursor-default font-semibold":
                  page === currentPage,
                "hover:bg-hover-overlay cursor-pointer font-normal text-[#797FEA]":
                  page !== currentPage && page !== "...",
                "text-text-muted cursor-default": page === "...",
              }
            )}
          >
            {page}
          </div>
        ))}
      </div>

      <button
        onClick={onNextPage}
        disabled={currentPage === totalPages}
        className={clsx(
          "flex h-[44px] w-[44px] items-center justify-center rounded-l-none rounded-r-[12px] transition-colors",
          currentPage < totalPages ? "hover:bg-hover-overlay" : "cursor-not-allowed opacity-50"
        )}
      >
        <ChevronRight className="text-[#ccc]" />
      </button>
    </div>
  );
};

export default Pagination;
