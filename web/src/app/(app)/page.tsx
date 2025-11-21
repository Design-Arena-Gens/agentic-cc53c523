import { fetchCategories, fetchMenuItems, fetchMostOrderedItems, fetchOffers } from "@/lib/data";
import { HomeContent } from "@/components/home/HomeContent";

export default async function HomePage() {
  const [categories, menuItems, mostOrdered, offers] = await Promise.all([
    fetchCategories(),
    fetchMenuItems(),
    fetchMostOrderedItems(),
    fetchOffers(),
  ]);

  return (
    <HomeContent
      categories={categories}
      menuItems={menuItems}
      mostOrdered={mostOrdered}
      offers={offers}
    />
  );
}
