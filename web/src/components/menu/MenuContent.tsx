"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { useSettings } from "@/contexts/SettingsContext";
import { getDictionary } from "@/i18n/dictionary";
import { MenuItem, MenuCategory } from "@/types";
import { MenuItemCard } from "@/components/menu/MenuItemCard";

type MenuContentProps = {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  initialCategory?: string;
};

export const MenuContent = ({
  categories,
  menuItems,
  initialCategory,
}: MenuContentProps) => {
  const { locale } = useSettings();
  const t = getDictionary(locale);
  const [category, setCategory] = useState<string | undefined>(initialCategory);
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = category ? item.categoryId === category : true;
      const matchesQuery = query
        ? item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
        : true;
      return matchesCategory && matchesQuery;
    });
  }, [category, menuItems, query]);

  return (
    <div className="space-y-10">
      <header className="space-y-4 rounded-[28px] border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">
              {t.menu}
            </h1>
            <p className="text-sm text-zinc-500">{t.exploreMenu}</p>
          </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setCategory(undefined)}
            className={clsx(
              "rounded-full border px-4 py-2 text-sm transition",
              category === undefined
                ? "border-orange-500 bg-orange-500 text-white"
                : "border-orange-200 text-orange-600 hover:bg-orange-50"
            )}
          >
            {locale === "ar" ? "الكل" : "All"}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm transition",
                  category === cat.id
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "border-orange-200 text-orange-600 hover:bg-orange-50"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
        <div className="relative">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.searchMenu}
            className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredItems.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="rounded-3xl border border-orange-100 bg-white/60 p-8 text-center text-sm text-zinc-500">
          {locale === "ar"
            ? "لا توجد نتائج مطابقة لبحثك."
            : "No items match your search."}
        </div>
      )}
    </div>
  );
};
