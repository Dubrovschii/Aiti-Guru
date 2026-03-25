"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50">
      <p className="text-lg font-semibold text-slate-700">Что-то пошло не так</p>
      <p className="max-w-sm text-center text-sm text-slate-400">{error.message}</p>
      <button
        onClick={reset}
        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
      >
        Попробовать снова
      </button>
    </div>
  );
}
