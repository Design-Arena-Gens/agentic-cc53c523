import { fetchOffers, fetchMenuItems } from "@/lib/data";
import { OffersContent } from "@/components/offers/OffersContent";

export default async function OffersPage() {
  const [offers, items] = await Promise.all([
    fetchOffers(),
    fetchMenuItems(),
  ]);

  return <OffersContent offers={offers} menuItems={items} />;
}
