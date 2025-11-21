"use client";

import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";

export default function LoginPage() {
  const { locale } = useSettings();
  const t = getDictionary(locale);

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-2xl font-semibold text-orange-600">{t.login}</h2>
      </div>
      <LoginForm />
      <div className="space-y-2 text-center text-sm text-zinc-600">
        <Link href="/forgot-password" className="text-orange-500 underline">
          {t.forgotPassword}
        </Link>
        <div className="flex items-center justify-center gap-1">
          <span>{t.noAccount}</span>
          <Link href="/register" className="text-orange-500 underline">
            {t.createAccount}
          </Link>
        </div>
      </div>
    </div>
  );
}
