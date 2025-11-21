import { fetchCategories, fetchMenuItems } from "@/lib/data";
import { MenuContent } from "@/components/menu/MenuContent";

export default async function MenuPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const [categories, menuItems] = await Promise.all([
    fetchCategories(),
    fetchMenuItems(),
  ]);

  return (
    <MenuContent
      categories={categories}
      menuItems={menuItems}
      initialCategory={searchParams.category}
    />
  );
}
