"use client";

import Link from "next/link";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";

export default function ForgotPasswordPage() {
  const { locale } = useSettings();
  const t = getDictionary(locale);

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-2xl font-semibold text-orange-600">
          {t.forgotPassword}
        </h2>
      </div>
      <ForgotPasswordForm />
      <div className="space-y-2 text-center text-sm text-zinc-600">
        <div className="flex items-center justify-center gap-1">
          <span>{t.rememberPassword}</span>
          <Link href="/login" className="text-orange-500 underline">
            {t.login}
          </Link>
        </div>
      </div>
    </div>
  );
}
