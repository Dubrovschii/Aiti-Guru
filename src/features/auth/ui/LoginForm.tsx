"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock, UserRound, Check, X } from "lucide-react";
import toast from "react-hot-toast";
import { loginApi } from "@/features/auth/api/authApi";
import { useAuthStore } from "@/features/auth/model/authStore";
import { mapAuthResponseDtoToSession } from "@/entities/user/model/types";
import { cn } from "@/shared/lib";
import axios from "axios";
import Link from "next/link";
import Input from "@/shared/ui/input/Input";

const loginSchema = z.object({
  username: z.string().min(1, "Введите имя пользователя"),
  password: z.string().min(1, "Введите пароль"),
  rememberMe: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const { setSession } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "", rememberMe: false },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    try {
      const dto = await loginApi({
        username: values.username,
        password: values.password,
      });

      const session = mapAuthResponseDtoToSession(dto);

      setSession(session, values.rememberMe);
      toast.success("Добро пожаловать!");
      router.push("/products");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const serverMessage = (error.response?.data as { message?: string } | undefined)?.message;

        const isInvalidCredentials = serverMessage === "Invalid credentials";
        const message = isInvalidCredentials
          ? "Неверный логин или пароль"
          : "Ошибка сети. Попробуйте позже.";

        setError("username", { message });
        setError("password", { message: "Проверьте правильность пароля" });
        toast.error(message);
      } else {
        toast.error("Ошибка сети. Попробуйте позже.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const checked = watch("rememberMe");
  const usernameValue = watch("username");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 pb-[48px]">
      {/* Логин */}
      <Input
        {...register("username")}
        label="Логин"
        placeholder="Введите ваше имя"
        error={errors.username?.message ?? ""}
        prefix={<UserRound className="h-[24px] w-[24px] text-[#CACACA]" />}
        suffix={
          usernameValue ? (
            <button
              type="button"
              onClick={() => setValue("username", "")}
              className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 transition hover:bg-slate-300"
            >
              <X className="h-3 w-3 text-[#666]" />
            </button>
          ) : null
        }
      />

      {/* Пароль */}
      <Input
        {...register("password")}
        label="Пароль"
        placeholder="•••••••••••••••"
        type={showPassword ? "text" : "password"}
        error={errors.password?.message ?? ""}
        prefix={<Lock className="h-[24px] w-[24px] text-[#CACACA]" />}
        suffix={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-[#CACACA] hover:text-[#232323]"
          >
            {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
          </button>
        }
      />

      {/* Запомнить меня */}
      <label className="flex cursor-pointer select-none items-center gap-2">
        <input id="rememberMe" type="checkbox" {...register("rememberMe")} className="sr-only" />
        <div
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-200",
            checked ? "border-blue-500 bg-blue-500" : "border-slate-300 bg-white"
          )}
        >
          <Check
            className={cn(
              "h-3 w-3 transition-opacity duration-200",
              checked ? "text-white opacity-100" : "opacity-0"
            )}
          />
        </div>
        <span className="text-sm text-slate-700">Запомнить меня</span>
      </label>

      <button
        type="submit"
        disabled={isLoading}
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5",
          "bg-brand-600 text-sm font-semibold text-white",
          "transition-all hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/30",
          "disabled:cursor-not-allowed disabled:opacity-60"
        )}
      >
        {isLoading && <Loader2 size={16} className="animate-spin" />}
        Войти
      </button>

      <div className="child before-child after-child flex justify-center gap-[10px] text-[#EBEBEB]">
        или
      </div>

      <div className="flex justify-center gap-[10px]">
        <span className="text-[#6C6C6C]">Нет аккаунта?</span>
        <Link
          href="/register"
          className="create__link relative cursor-pointer font-bold text-brand-600"
          prefetch={true}
        >
          Создать
        </Link>
      </div>
    </form>
  );
}
