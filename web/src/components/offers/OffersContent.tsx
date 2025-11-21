"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { Offer, MenuItem } from "@/types";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";
import { MenuItemCard } from "@/components/menu/MenuItemCard";

type OffersContentProps = {
  offers: Offer[];
  menuItems: MenuItem[];
};

export const OffersContent = ({ offers, menuItems }: OffersContentProps) => {
  const { locale } = useSettings();
  const t = getDictionary(locale);

  const itemsWithOffers = useMemo(() => {
    return menuItems.filter((item) => item.isOffer);
  }, [menuItems]);

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-zinc-900">{t.offers}</h1>
        <p className="text-sm text-zinc-500">{t.offersSubtitle}</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="relative overflow-hidden rounded-[28px] border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100"
          >
            <div className="absolute -left-10 top-10 h-24 w-24 rounded-full bg-orange-200/40 blur-2xl" />
            <div className="absolute -right-10 bottom-10 h-32 w-32 rounded-full bg-amber-200/40 blur-3xl" />
            <div className="relative space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                خصم {offer.discountPercentage}%
              </span>
              <h2 className="text-xl font-semibold text-zinc-900">
                {offer.title}
              </h2>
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
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-zinc-900">
          {locale === "ar" ? "الأصناف ضمن العروض" : "Menu items on offer"}
        </h2>
        <div
          className={clsx(
            "grid gap-6",
            itemsWithOffers.length > 1 ? "md:grid-cols-2" : undefined
          )}
        >
          {itemsWithOffers.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
        {itemsWithOffers.length === 0 && (
          <p className="rounded-3xl border border-orange-100 bg-white/60 p-8 text-center text-sm text-zinc-500">
            {locale === "ar"
              ? "لا توجد أصناف عليها عروض حالياً."
              : "No items on offer at the moment."}
          </p>
        )}
      </section>
    </div>
  );
};
