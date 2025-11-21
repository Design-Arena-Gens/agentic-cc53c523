"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { MenuItem } from "@/types";
import { useCart } from "@/contexts/CartContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";

export const ItemDetailActions = ({ item }: { item: MenuItem }) => {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { locale } = useSettings();
  const t = getDictionary(locale);

  const discountedPrice =
    item.isOffer && item.discountPercentage
      ? item.price * (1 - item.discountPercentage / 100)
      : null;

  const handleAdd = () => {
    addItem(item, quantity);
  };

  return (
    <div className="space-y-4 rounded-3xl border border-orange-100 bg-white/70 p-6 shadow-inner shadow-orange-100">
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold text-orange-600">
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
        {discountedPrice && item.discountPercentage && (
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
            {locale === "ar" ? "خصم" : "Save"} {item.discountPercentage}%
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 rounded-full border border-orange-200 px-3 py-2">
          <button
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="rounded-full bg-orange-100 p-2 text-orange-600 transition hover:bg-orange-200"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center text-sm font-semibold">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((prev) => prev + 1)}
            className="rounded-full bg-orange-500 p-2 text-white transition hover:bg-orange-600"
          >
            <Plus size={16} />
          </button>
        </div>
        <button
          onClick={handleAdd}
          className="flex-1 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600"
        >
          {t.addToCart}
        </button>
      </div>
    </div>
  );
};
