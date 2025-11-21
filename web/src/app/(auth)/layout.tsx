"use client";

import Link from "next/link";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale } = useSettings();
  const t = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-white to-amber-50 px-4 py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col-reverse items-center gap-10 rounded-[32px] border border-orange-100 bg-white/70 p-6 shadow-xl shadow-orange-100 backdrop-blur lg:flex-row lg:gap-16 lg:p-12">
        <div className="w-full max-w-md space-y-6">{children}</div>
        <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 text-center">
          <div className="rounded-full border border-orange-200 bg-white p-6 shadow-inner">
            <div className="rounded-full bg-gradient-to-br from-orange-500 to-amber-400 p-4 text-4xl font-semibold text-white">
              حلو ومالح
            </div>
          </div>
          <h1 className="text-2xl font-semibold text-orange-600">
            {t.welcome}
          </h1>
          <p className="max-w-sm text-sm text-zinc-600">
            استكشف أشهى الأطباق والعروض اليومية للمطعم، سجل الدخول وابدأ رحلتك
            مع حلو ومالح.
          </p>
          <Link
            href="/"
            className="rounded-full border border-orange-200 px-5 py-2 text-sm text-orange-500 transition hover:bg-orange-50"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
