"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabaseClient";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";
import { demoRegister, setDemoUser } from "@/utils/demoAuth";
import { useAuth } from "@/contexts/AuthContext";

const schema = z
  .object({
    fullName: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    confirmPassword: z.string().min(6),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type FormValues = z.infer<typeof schema>;

export const RegisterForm = () => {
  const router = useRouter();
  const { locale } = useSettings();
  const t = getDictionary(locale);
  const { setDemoUser: updateAuthState } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);
    setSuccess(false);

    if (isSupabaseConfigured) {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        setError(
          locale === "ar"
            ? "تعذر إنشاء الاتصال بخادم المصادقة."
            : "Unable to connect to the authentication service."
        );
        return;
      }
      const { error: signUpError } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: {
            full_name: values.fullName,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      setSuccess(true);
      router.push("/login");
      return;
    }

    const demoUser = demoRegister({
      email: values.email,
      fullName: values.fullName,
    });
    setDemoUser(demoUser);
    updateAuthState({
      id: demoUser.id,
      email: demoUser.email,
      fullName: demoUser.fullName,
    });
    setSuccess(true);
    router.push("/");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl border border-orange-100 bg-white/70 p-8 shadow-lg backdrop-blur"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <label className="block text-sm font-medium text-zinc-700">
            {t.fullName}
          </label>
          <input
            type="text"
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
            placeholder="أدخل اسمك الكامل"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-xs text-red-500">{errors.fullName.message}</p>
          )}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="block text-sm font-medium text-zinc-700">
            {t.email}
          </label>
          <input
            type="email"
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
            placeholder="name@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700">
            {t.password}
          </label>
          <input
            type="password"
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-red-500">{errors.password.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700">
            {t.confirmPassword}
          </label>
          <input
            type="password"
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
            placeholder="••••••••"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>
      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}
      {success && (
        <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-600">
          {locale === "ar"
            ? "تم إنشاء الحساب بنجاح."
            : "Account created successfully."}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "..." : t.register}
      </button>
    </form>
  );
};
