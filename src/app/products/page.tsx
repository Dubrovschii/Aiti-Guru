"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuthStore } from "@/features/auth/model/authStore";
import { ProductsTable } from "@/widgets/products-table/ProductsTable";
import { SearchBar } from "@/widgets/search-bar/SearchBar";
import Logo from "../../../public/assets/icon/Logo.svg";
import Image from "next/image";

export default function ProductsPage() {
  const router = useRouter();
  const { isAuthenticated, user, clearSession } = useAuthStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      router.replace("/login");
    }
  }, [hydrated, isAuthenticated, router]);

  if (!hydrated || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  const handleLogout = () => {
    clearSession();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="relative mt-[10px] h-[45px] w-[45px]">
              <Image
                src={Logo as string}
                alt="image"
                fill
                className="rounded-[8px] object-cover"
                priority
              />
            </div>
            <span className="text-sm font-semibold text-slate-800">Aiti Admin</span>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-2.5">
                {user.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.image}
                    alt={user.fullName}
                    className="h-7 w-7 rounded-full object-cover ring-2 ring-brand-100"
                  />
                )}
                <span className="hidden text-sm font-medium text-slate-700 sm:block">
                  {user.fullName}
                </span>
              </div>
            )}
            <button
              onClick={handleLogout}
              title="Выйти"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-6 py-6">
        {/* Page Header */}
        <div className="mb-[30px] overflow-hidden rounded-xl border border-slate-200 bg-white px-[15px] py-[15px] shadow-card md:px-[20px] md:py-[20px] xl:px-[30px] xl:py-[28.5px]">
          <div className="flex items-center gap-[20px] md:gap-[100px] xl:gap-[200px]">
            <h1 className="text-[18px] font-bold text-slate-800 md:text-[25px] xl:text-[30px]">
              Товары
            </h1>
            <SearchBar />
          </div>
        </div>

        <ProductsTable />
      </main>
    </div>
  );
}
