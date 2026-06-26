import { fetchDiscountCodes } from "@/lib/data";
import DiscountManager from "@/components/admin/DiscountManager";

export const metadata = {
  title: "Discount Codes",
};

export default async function AdminDiscountsPage() {
  const discounts = await fetchDiscountCodes();

  return (
    <div>
      <h1 className="heading-section">Discount Management</h1>
      <p className="text-body mt-2 text-sm">
        Create and validate promotional discount codes for checkout.
      </p>
      <div className="mt-8">
        <DiscountManager discounts={discounts} />
      </div>
    </div>
  );
}
