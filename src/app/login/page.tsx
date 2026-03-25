import { LoginForm } from "@/features/auth/ui/LoginForm";

import Image from "next/image";
import Logo from "../../../public/assets/icon/Logo.svg";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-brand-50 p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-brand-100/30 blur-3xl" />
      </div>

      <div className="w-full max-w-[515px] rounded-[40px] border border-slate-200 bg-white/80 p-8 p-[6px] shadow-card backdrop-blur-sm">
        <div className="bg-custom-gradient h-full rounded-[40px] border border-slate-200 bg-white/80">
          <div className="mb-8 flex flex-col items-center gap-3">
            <div className="relative mt-[57px] h-[52px] w-[52px]">
              <Image
                src={Logo as string}
                alt="image"
                fill
                className="rounded-[8px] object-cover"
                priority
              />
            </div>
            <div className="h-[83px] w-full max-w-[419px] text-center">
              <h1 className="inter fw600 line-height-[150%] text-[40px] font-semibold text-[#232323]">
                Добро пожаловать!
              </h1>
              <p className="text-inner-shadow line-height-[150%] mt-[12px] text-[18px] text-[#E0E0E0]">
                Пожалуйста, авторизируйтесь
              </p>
            </div>
          </div>
          <div className="px-[58px]">
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
