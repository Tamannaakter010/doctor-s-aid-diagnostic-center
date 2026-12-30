"use client";
import Link from "next/link";
import { Check, Clock, FlaskConical, ShoppingCart, Utensils } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const bdt = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;

export default function TestCard({ test }) {
  const { items = [], addItem, removeItem } = useCart();

  const id = String(test._id);
  const finalPrice = test.finalPrice ?? (test.discountPrice > 0 ? test.discountPrice : test.price);
  const hasDiscount = finalPrice < test.price;
  const saved = test.price - finalPrice;
  const inCart = items.some(
    (i) => String(i.id ?? i._id) === id && (i.type ?? "test") === "test"
  );

  const fasting = test.fastingRequired
    ? test.fastingHours ? `Fasting ${test.fastingHours} hrs` : "Fasting required"
    : "No fasting";

  const toggleCart = () => {
    if (inCart) {
      removeItem(id);
    } else {
      addItem({
        id,
        _id: id,
        type: "test",
        name: test.name,
        slug: test.slug,
        price: finalPrice,
        originalPrice: test.price,
        quantity: 1,
      });
    }
  };

  return (
    <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 transition-colors hover:border-teal-700">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-teal-800">{test.category?.name ?? "General"}</p>
        {test.isPopular && (
          <span className="shrink-0 rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
            Popular
          </span>
        )}
      </div>

      <h3 className="mt-2 text-lg font-semibold leading-snug text-stone-900">
        <Link
          href={`/tests/${test.slug}`}
          className="hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          {test.name}
        </Link>
      </h3>
      {test.shortName && test.shortName !== test.name && (
        <p className="mt-0.5 text-sm text-stone-500">{test.shortName}</p>
      )}

      <ul className="mt-4 space-y-1.5 text-sm text-stone-600">
        {test.sampleType && (
          <li className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-stone-400" aria-hidden="true" />
            {test.sampleType} sample
          </li>
        )}
        {test.reportTime && (
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-stone-400" aria-hidden="true" />
            Report in {test.reportTime}
          </li>
        )}
        <li className="flex items-center gap-2">
          <Utensils className="h-4 w-4 text-stone-400" aria-hidden="true" />
          {fasting}
        </li>
      </ul>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <div>
          <p className="text-xl font-bold text-stone-900">{bdt(finalPrice)}</p>
          {hasDiscount && (
            <p className="text-sm text-stone-500">
              <span className="line-through">{bdt(test.price)}</span>
              <span className="ml-2 font-medium text-emerald-700">Save {bdt(saved)}</span>
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={toggleCart}
          aria-pressed={inCart}
          className={`inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
            inCart
              ? "border border-teal-800 bg-teal-50 text-teal-900 hover:bg-teal-100"
              : "bg-teal-800 text-white hover:bg-teal-900"
          }`}
        >
          {inCart ? <Check className="h-4 w-4" aria-hidden="true" /> : <ShoppingCart className="h-4 w-4" aria-hidden="true" />}
          {inCart ? "In cart" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}