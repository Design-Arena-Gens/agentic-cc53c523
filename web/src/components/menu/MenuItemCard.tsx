"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import clsx from "clsx";
import { MenuItem } from "@/types";
import { useCart } from "@/contexts/CartContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";

type MenuItemCardProps = {
  item: MenuItem;
  compact?: boolean;
};

export const MenuItemCard = ({ item, compact = false }: MenuItemCardProps) => {
  const { addItem } = useCart();
  const { locale } = useSettings();
  const t = getDictionary(locale);

  const discountedPrice =
    item.isOffer && item.discountPercentage
      ? item.price * (1 - item.discountPercentage / 100)
      : null;

  return (
    <div
      className={clsx(
        "group relative overflow-hidden rounded-[28px] border border-orange-100 bg-white/80 p-4 shadow-lg transition hover:-translate-y-1 hover:shadow-xl",
        compact ? "md:grid md:grid-cols-[160px,1fr]" : "flex flex-col gap-4"
      )}
    >
      <div className="relative h-40 w-full overflow-hidden rounded-2xl md:h-36">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-2xl bg-orange-100 text-orange-500">
            {item.name}
          </div>
        )}
        {item.isFeatured && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-orange-500/90 px-3 py-1 text-xs font-semibold text-white shadow">
            <Star size={14} />
            مميز
          </span>
        )}
        {item.isOffer && item.discountPercentage && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-orange-500 shadow">
            -{item.discountPercentage}%
          </span>
        )}
      </div>
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">{item.name}</h3>
            <p className="text-sm text-zinc-500 line-clamp-2">
              {item.description}
            </p>
          </div>
          <Link href={`/menu/${item.id}`} className="text-xs text-orange-500 underline">
            {locale === "ar" ? "المزيد" : "Details"}
          </Link>
        </div>
        {item.ingredients && (
          <p className="text-xs text-zinc-400">
            {t.ingredients}: {item.ingredients.join("، ")}
          </p>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-orange-600">
              {discountedPrice
                ? discountedPrice.toFixed(2)
                : item.price.toFixed(2)}{" "}
              ر.س
            </span>
            {discountedPrice && (
              <span className="text-sm text-zinc-400 line-through">
                {item.price.toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={() => addItem(item)}
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600"
          >
            <ShoppingCart size={16} />
            {t.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
};
