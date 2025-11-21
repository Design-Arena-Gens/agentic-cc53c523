"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBasket, Settings, UserCircle, Home } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";
import clsx from "clsx";

const navItems = [
  { href: "/", icon: Home, key: "home" },
  { href: "/menu", icon: Menu, key: "menu" },
  { href: "/cart", icon: ShoppingBasket, key: "cart" },
  { href: "/profile", icon: UserCircle, key: "profile" },
  { href: "/settings", icon: Settings, key: "settings" },
];

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const { locale } = useSettings();
  const t = getDictionary(locale);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <header className="sticky top-0 z-20 backdrop-blur bg-white/80 border-b border-orange-100 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="حلو ومالح"
              width={44}
              height={44}
              className="rounded-full border border-orange-200 bg-white p-2 shadow-sm"
            />
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-orange-600">
                حلو ومالح
              </span>
              <span className="text-xs text-zinc-500">Sweet & Salty</span>
            </div>
          </Link>
          <nav className="hidden gap-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-2 rounded-full px-4 py-2 text-sm transition",
                    isActive
                      ? "bg-orange-500 text-white shadow"
                      : "text-zinc-600 hover:bg-orange-100"
                  )}
                >
                  <Icon size={18} />
                  <span>{t[item.key]}</span>
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            {user ? (
              <button
                onClick={signOut}
                className="rounded-full border border-orange-200 px-4 py-2 text-sm text-orange-600 transition hover:bg-orange-50"
              >
                {t.logout}
              </button>
            ) : (
              <Link
                href="/login"
                className="rounded-full border border-orange-200 px-4 py-2 text-sm text-orange-600 transition hover:bg-orange-50"
              >
                {t.login}
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto min-h-[calc(100vh-160px)] max-w-6xl px-4 pb-16 pt-8 sm:px-6">
        {children}
      </main>
      <footer className="border-t border-orange-100 bg-white/80 py-6 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} حلو ومالح. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
};
