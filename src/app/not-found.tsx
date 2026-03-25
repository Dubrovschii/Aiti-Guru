import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50">
      <p className="font-mono text-6xl font-bold text-slate-200">404</p>
      <p className="text-sm text-slate-500">Страница не найдена</p>
      <Link
        href="/products"
        className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
      >
        На главную
      </Link>
    </div>
  );
}
