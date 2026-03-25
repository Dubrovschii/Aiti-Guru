"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useProductsStore } from "@/features/products/model/productsStore";
import { cn } from "@/shared/lib";

const addProductSchema = z.object({
  title: z.string().min(1, "Введите наименование").max(120, "Слишком длинное название"),
  price: z
    .number({ invalid_type_error: "Введите цену" })
    .positive("Цена должна быть больше 0")
    .max(1_000_000, "Слишком большая цена"),
  brand: z.string().min(1, "Введите вендора"),
  sku: z.string().min(1, "Введите артикул"),
});

type AddProductFormValues = z.infer<typeof addProductSchema>;

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddProductModal({ open, onClose }: AddProductModalProps) {
  const { addLocalProduct } = useProductsStore();
  const overlayRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddProductFormValues>({
    resolver: zodResolver(addProductSchema),
  });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onSubmit = async (values: AddProductFormValues) => {
    await new Promise((r) => setTimeout(r, 300));
    addLocalProduct(values);
    toast.success("Товар успешно добавлен");
    reset();
    onClose();
  };

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-800">Добавить товар</h2>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-6">
          <Field label="Наименование *" error={errors.title?.message}>
            <input
              type="text"
              placeholder="Название товара"
              {...register("title")}
              className={inputClass(!!errors.title)}
            />
          </Field>

          <Field label="Цена *" error={errors.price?.message}>
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              {...register("price", { valueAsNumber: true })}
              className={inputClass(!!errors.price)}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Вендор *" error={errors.brand?.message}>
              <input
                type="text"
                placeholder="Apple"
                {...register("brand")}
                className={inputClass(!!errors.brand)}
              />
            </Field>

            <Field label="Артикул *" error={errors.sku?.message}>
              <input
                type="text"
                placeholder="SKU-001"
                {...register("sku")}
                className={inputClass(!!errors.sku)}
              />
            </Field>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-lg",
                "bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white",
                "transition-colors hover:bg-brand-600",
                "disabled:cursor-not-allowed disabled:opacity-60"
              )}
            >
              {isSubmitting && <Loader2 size={14} className="animate-spin" />}
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white",
    "placeholder:text-slate-400 outline-none transition-all",
    "focus:ring-2",
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-400/20"
      : "border-slate-200 focus:border-brand-500 focus:ring-brand-500/20"
  );
}
