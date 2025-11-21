"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/contexts/AuthContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabaseClient";
import { UserProfile } from "@/types";

const schema = z.object({
  fullName: z.string().min(2).max(120),
  phone: z.string().optional(),
  address: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const STORAGE_KEY = "sweet-salty-profile";

export const ProfileForm = () => {
  const { user } = useAuth();
  const { locale } = useSettings();
  const t = getDictionary(locale);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      address: "",
    },
  });

  useEffect(() => {
    const loadProfile = async () => {
      setStatus("loading");
      setError(null);

      if (isSupabaseConfigured && user) {
        const supabase = createSupabaseBrowserClient();
        if (!supabase) {
          setStatus("idle");
          return;
        }
        const { data, error: fetchError } = await supabase
          .from("profiles")
          .select("full_name, phone, address")
          .eq("id", user.id)
          .maybeSingle();

        if (fetchError) {
          setError(fetchError.message);
          setStatus("error");
          return;
        }

        if (data) {
          reset({
            fullName: data.full_name ?? "",
            phone: data.phone ?? "",
            address: data.address ?? "",
          });
        }
        setStatus("idle");
        return;
      }

      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as UserProfile;
          reset({
            fullName: parsed.fullName ?? "",
            phone: parsed.phone ?? "",
            address: parsed.address ?? "",
          });
        } catch (e) {
          console.error(e);
        }
      }
      setStatus("idle");
    };

    loadProfile();
  }, [reset, user]);

  const onSubmit = async (values: FormValues) => {
    setStatus("loading");
    setError(null);

    if (isSupabaseConfigured && user) {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        setStatus("error");
        setError(
          locale === "ar"
            ? "تعذر الاتصال بالخادم."
            : "Unable to reach the server."
        );
        return;
      }

      const { error: upsertError } = await supabase.from("profiles").upsert({
        id: user.id,
        full_name: values.fullName,
        phone: values.phone,
        address: values.address,
        updated_at: new Date().toISOString(),
      });

      if (upsertError) {
        setError(upsertError.message);
        setStatus("error");
        return;
      }

      setStatus("success");
      return;
    }

    const profile: UserProfile = {
      id: "demo",
      fullName: values.fullName,
      phone: values.phone ?? "",
      address: values.address ?? "",
      language: locale,
      notificationsEnabled: true,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setStatus("success");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-[28px] border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-zinc-700">
            {t.fullName}
          </label>
          <input
            type="text"
            {...register("fullName")}
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700">
            {t.phone}
          </label>
          <input
            type="tel"
            {...register("phone")}
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700">
            {t.address}
          </label>
          <textarea
            rows={3}
            {...register("address")}
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>
      </div>
      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}
      {status === "success" && (
        <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-600">
          {locale === "ar"
            ? "تم حفظ الملف الشخصي بنجاح."
            : "Profile saved successfully."}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "..." : t.saveChanges}
      </button>
    </form>
  );
};
