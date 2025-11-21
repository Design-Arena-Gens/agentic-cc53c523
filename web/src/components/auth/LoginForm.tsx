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
import { getDictionary } from "@/i18n/dictionary";
import { useSettings } from "@/contexts/SettingsContext";
import { demoLogin, setDemoUser } from "@/utils/demoAuth";
import { useAuth } from "@/contexts/AuthContext";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormValues = z.infer<typeof schema>;

export const LoginForm = () => {
  const router = useRouter();
  const { locale } = useSettings();
  const t = getDictionary(locale);
  const { setDemoUser: updateAuthState } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);

    if (isSupabaseConfigured) {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        setError("تعذر الاتصال بخدمة المصادقة.");
        return;
      }
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }
    } else {
      const demoUser = demoLogin({ email: values.email });
      if (!demoUser) {
        setError(
          locale === "ar"
            ? "لم يتم العثور على مستخدم تجريبي، يرجى إنشاء حساب أولاً."
            : "No demo user found. Please register first."
        );
        return;
      }
      setDemoUser(demoUser);
      updateAuthState({
        id: demoUser.id,
        email: demoUser.email,
        fullName: demoUser.fullName,
      });
    }

    router.push("/");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl border border-orange-100 bg-white/70 p-8 shadow-lg backdrop-blur"
    >
      <div className="space-y-2">
        <label className="block text-sm font-medium text-zinc-700">
          {t.email}
        </label>
        <input
          type="email"
          className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          placeholder="name@example.com"
          {...register("email")}
        />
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
      </div>
      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "..." : t.login}
      </button>
    </form>
  );
};
