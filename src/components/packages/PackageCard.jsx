"use client";
import Link from "next/link";
import { Check, ClipboardList, Clock, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const bdt = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;

export default function PackageCard({ pkg }) {
  const { items = [], addItem, removeItem } = useCart();

  const id = String(pkg._id);
  const finalPrice = pkg.finalPrice ?? (pkg.discountPrice > 0 ? pkg.discountPrice : pkg.price);
  const hasDiscount = finalPrice < pkg.price;
  const saved = pkg.price - finalPrice;
  const inCart = items.some((i) => String(i.id ?? i._id) === id && i.type === "package");

  const toggleCart = () => {
    if (inCart) {
      removeItem(id);
    } else {
      addItem({
        id,
        _id: id,
        type: "package",
        name: pkg.name,
        slug: pkg.slug,
        price: finalPrice,
        originalPrice: pkg.price,
        quantity: 1,
      });
    }
  };

  return (
    <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 transition-colors hover:border-teal-700">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-snug text-stone-900">
          <Link
            href={`/packages/${pkg.slug}`}
            className="hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {pkg.name}
          </Link>
        </h3>
        {pkg.isPopular && (
          <span className="shrink-0 rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
            Popular
          </span>
        )}
      </div>

      {pkg.description && (
        <p className="mt-2 line-clamp-2 text-sm text-stone-600">{pkg.description}</p>
      )}

      <ul className="mt-4 space-y-1.5 text-sm text-stone-600">
        <li className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-stone-400" aria-hidden="true" />
          {pkg.testCount > 0
            ? `Includes ${pkg.testCount} ${pkg.testCount === 1 ? "test" : "tests"}`
            : "Multiple tests included"}
        </li>
        {pkg.reportTime && (
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-stone-400" aria-hidden="true" />
            Report in {pkg.reportTime}
          </li>
        )}
      </ul>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <div>
          <p className="text-xl font-bold text-stone-900">{bdt(finalPrice)}</p>
          {hasDiscount && (
            <p className="text-sm text-stone-500">
              <span className="line-through">{bdt(pkg.price)}</span>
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