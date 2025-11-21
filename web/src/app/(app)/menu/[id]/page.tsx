import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { fetchMenuItems } from "@/lib/data";
import { ItemDetailActions } from "@/components/menu/ItemDetailActions";

export default async function MenuItemPage({
  params,
}: {
  params: { id: string };
}) {
  const items = await fetchMenuItems();
  const item = items.find((entry) => entry.id === params.id);

  if (!item) {
    notFound();
  }

  return (
    <div className="grid gap-10 rounded-[32px] border border-orange-100 bg-white/80 p-6 shadow-lg shadow-orange-100 lg:grid-cols-[1.2fr,1fr]">
      <div className="relative h-96 overflow-hidden rounded-3xl">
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
      <div className="space-y-6">
        <div className="space-y-3">
          <Link href="/menu" className="text-sm text-orange-500 underline">
            العودة إلى القائمة
          </Link>
          <h1 className="text-3xl font-semibold text-zinc-900">{item.name}</h1>
          <p className="text-sm text-zinc-600">{item.description}</p>
        </div>
        {item.ingredients && (
          <div className="space-y-2 rounded-2xl bg-orange-50/70 p-4 text-sm text-orange-700">
            <h3 className="font-semibold text-orange-600">المكونات</h3>
            <p>{item.ingredients.join("، ")}</p>
          </div>
        )}
        <ItemDetailActions item={item} />
      </div>
    </div>
  );
}
