"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, deliveryFee, total } =
    useCart();
  const { locale } = useSettings();
  const t = getDictionary(locale);
  const introText =
    locale === "ar"
      ? "راجع طلباتك وعدل الكميات قبل إتمام الطلب."
      : "Review your selections and adjust quantities before checkout.";
  const emptyLabel =
    locale === "ar"
      ? "لا توجد أصناف في السلة حالياً."
      : "There are no items in your cart yet.";
  const backToMenu =
    locale === "ar" ? "تصفح القائمة" : "Browse the menu";
  const orderSummary =
    locale === "ar" ? "ملخص الطلب" : "Order summary";
  const totalCurrency = locale === "ar" ? "ر.س" : "SAR";

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-zinc-900">{t.cart}</h1>
        <p className="text-sm text-zinc-500">{introText}</p>
      </header>
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[32px] border border-orange-100 bg-white/70 p-10 text-center shadow-lg shadow-orange-100">
          <p className="text-sm text-zinc-500">{emptyLabel}</p>
          <Link
            href="/menu"
            className="rounded-full border border-orange-200 px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
          >
            {backToMenu}
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-3xl border border-orange-100 bg-white/75 p-4 shadow-sm md:flex-row md:items-center"
              >
                <div className="relative h-28 w-full overflow-hidden rounded-2xl md:h-24 md:w-32">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-orange-100 text-orange-500">
                      {item.name}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-zinc-500 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <div className="flex items-center gap-3 rounded-full border border-orange-200 px-3 py-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="text-sm text-orange-500"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="text-sm text-orange-500"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-sm font-semibold text-orange-600">
                      {(
                        (item.isOffer && item.discountPercentage
                          ? item.price * (1 - item.discountPercentage / 100)
                          : item.price) * item.quantity
                      ).toFixed(2)} {totalCurrency}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="self-start rounded-full border border-red-200 p-2 text-red-500 transition hover:bg-red-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <aside className="space-y-4 rounded-3xl border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100">
            <h2 className="text-lg font-semibold text-zinc-900">{orderSummary}</h2>
            <div className="space-y-3 text-sm text-zinc-600">
              <div className="flex items-center justify-between">
                <span>{t.subtotal}</span>
                <span>
                  {subtotal.toFixed(2)} {totalCurrency}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.deliveryFee}</span>
                <span>
                  {deliveryFee.toFixed(2)} {totalCurrency}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-orange-100 pt-3 text-base font-semibold text-orange-600">
                <span>{t.total}</span>
                <span>
                  {total.toFixed(2)} {totalCurrency}
                </span>
              </div>
            </div>
            <button className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600">
              {t.checkout}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
