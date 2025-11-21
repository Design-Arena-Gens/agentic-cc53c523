"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { ArrowUpRight, Percent, Sparkles } from "lucide-react";
import { type MenuCategory, type MenuItem, type Offer } from "@/types";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";
import { MenuItemCard } from "@/components/menu/MenuItemCard";

type HomeContentProps = {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  mostOrdered: MenuItem[];
  offers: Offer[];
};

export const HomeContent = ({
  categories,
  menuItems,
  mostOrdered,
  offers,
}: HomeContentProps) => {
  const { locale } = useSettings();
  const t = getDictionary(locale);

  const categoryMenuItems = useMemo(() => {
    return categories.map((category) => ({
      ...category,
      items: menuItems.filter((item) => item.categoryId === category.id),
    }));
  }, [categories, menuItems]);

  const heroHeadline =
    locale === "ar"
      ? "استمتع بنكهات حلو ومالح"
      : "Delight in Sweet & Salty flavors";
  const heroDescription =
    locale === "ar"
      ? "تجربة طعام متكاملة تجمع بين أشهى الأطباق الحلوة والمالحة، مع عروض موسمية وخصومات خاصة لأعضاء التطبيق."
      : "A complete dining experience with signature sweet and savory dishes, seasonal offers, and exclusive member discounts.";
  const heroLinkLabel = locale === "ar" ? "العروض" : "Offers";

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-[32px] border border-orange-100 bg-white/80 px-6 py-10 shadow-xl shadow-orange-100 sm:px-10">
        <div className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-orange-400/20 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1 text-sm font-medium text-orange-600">
              <Sparkles size={16} />
              {t.welcome}
            </span>
            <h1 className="text-3xl font-semibold leading-tight text-zinc-900 sm:text-4xl">
              {heroHeadline}
            </h1>
            <p className="text-sm text-zinc-600">{heroDescription}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600"
              >
                {t.exploreMenu}
                <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/offers"
                className="inline-flex items-center gap-2 rounded-full border border-orange-200 px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
              >
                {heroLinkLabel}
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white shadow-2xl shadow-orange-200 lg:h-80 lg:w-80">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                alt="Sweet & Salty Restaurant"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900">
            {t.categories}
          </h2>
          <Link
            className="text-sm text-orange-500 hover:underline"
            href="/menu"
          >
            {t.exploreMenu}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/menu?category=${category.id}`}
              className="group relative overflow-hidden rounded-3xl border border-orange-100 bg-white/70 p-4 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex flex-col gap-4">
                <div className="relative h-28 w-full overflow-hidden rounded-2xl">
                  {category.imageUrl ? (
                    <Image
                      src={category.imageUrl}
                      alt={category.name}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
                      {category.name}
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {category.name}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {categoryMenuItems
                      .find((entry) => entry.id === category.id)
                      ?.items?.length ?? 0}{" "}
                    {t.items}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900">
            {t.mostOrdered}
          </h2>
          <span className="text-sm text-zinc-500">{t.mostOrderedSubtitle}</span>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {mostOrdered.map((item) => (
            <MenuItemCard key={item.id} item={item} compact />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900">{t.offers}</h2>
          <span className="text-sm text-zinc-500">{t.offersSubtitle}</span>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="relative overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300 p-[1px] shadow-xl"
            >
              <div className="space-y-4 rounded-[28px] bg-white/95 p-6 text-zinc-800">
                <div className="flex items-center gap-3 text-orange-500">
                  <span className="rounded-full bg-orange-100 p-2">
                    <Percent size={18} />
                  </span>
                  <p className="text-sm font-semibold uppercase tracking-wide">
                    {offer.discountPercentage}% {t.offers}
                  </p>
                </div>
                <h3 className="text-xl font-semibold text-zinc-900">
                  {offer.title}
                </h3>
                <p className="text-sm text-zinc-600">{offer.description}</p>
                {offer.validUntil && (
                  <p className="text-xs text-orange-500">
                    {locale === "ar" ? "ساري حتى" : "Valid until"}{" "}
                    {new Date(offer.validUntil).toLocaleDateString(locale, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                )}
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500"
                >
                  {t.exploreMenu}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
