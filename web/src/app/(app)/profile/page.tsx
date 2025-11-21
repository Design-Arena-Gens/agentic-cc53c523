"use client";

import { ProfileForm } from "@/components/profile/ProfileForm";
import { useAuth } from "@/contexts/AuthContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";
import Link from "next/link";

export default function ProfilePage() {
  const { user } = useAuth();
  const { locale } = useSettings();
  const t = getDictionary(locale);

  if (!user) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-[32px] border border-orange-100 bg-white/70 p-10 text-center shadow-lg shadow-orange-100">
        <p className="text-sm text-zinc-500">
          {locale === "ar"
            ? "يرجى تسجيل الدخول للوصول إلى ملفك الشخصي."
            : "Please log in to access your profile."}
        </p>
        <Link
          href="/login"
          className="rounded-full border border-orange-200 px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
        >
          {t.login}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-zinc-900">{t.profile}</h1>
        <p className="text-sm text-zinc-500">
          {locale === "ar"
            ? "قم بتحديث معلوماتك الشخصية لتجربة أفضل."
            : "Keep your details up to date for a better experience."}
        </p>
      </header>
      <ProfileForm />
    </div>
  );
}
