"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabaseClient";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";

const schema = z.object({
  email: z.string().email(),
});

type FormValues = z.infer<typeof schema>;

export const ForgotPasswordForm = () => {
  const { locale } = useSettings();
  const t = getDictionary(locale);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);
    setSuccess(false);

    if (!isSupabaseConfigured) {
      setSuccess(true);
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        locale === "ar"
          ? "تعذر الاتصال بخادم المصادقة."
          : "Failed to contact the authentication service."
      );
      return;
    }

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      values.email,
      {
        redirectTo: `${window.location.origin}/reset-password`,
      }
    );

    if (resetError) {
      setError(resetError.message);
      return;
    }

    setSuccess(true);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl border border-orange-100 bg-white/70 p-8 shadow-lg backdrop-blur"
    >
      <p className="text-sm text-zinc-600">{t.passwordResetInfo}</p>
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
      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}
      {success && (
        <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-600">
          {locale === "ar"
            ? "تم إرسال رابط إعادة التعيين إلى بريدك الإلكتروني."
            : "A reset link has been sent to your email."}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "..." : t.sendResetLink}
      </button>
    </form>
  );
};
