import { getStoreSettings } from "@/lib/store-settings";
import { CheckoutForm } from "./CheckoutForm";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const settings = await getStoreSettings();
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-5 text-2xl font-extrabold tracking-tight text-midnight">Checkout</h1>
      <CheckoutForm deliveryFees={settings.delivery_fees} />
    </div>
  );
}
