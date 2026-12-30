
"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { formatDate } from "@/lib/queryUtils";

const bdt = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;

export default function OfferCard({ offer }) {
  const [copied, setCopied] = useState(false);

  const headline = offer.type === "percentage" ? `${offer.value}% OFF` : `${bdt(offer.value)} OFF`;
  const title = offer.title ?? offer.name ?? offer.code;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the code is still visible to type in */
    }
  };

  return (
    <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5">
      <p className="text-3xl font-bold tracking-tight text-teal-800">{headline}</p>
      <h3 className="mt-2 text-lg font-semibold leading-snug text-stone-900">{title}</h3>
      {offer.description && <p className="mt-1.5 line-clamp-3 text-sm text-stone-600">{offer.description}</p>}

      <ul className="mt-4 space-y-1 text-sm text-stone-600">
        {offer.minAmount > 0 && <li>Minimum order {bdt(offer.minAmount)}</li>}
        {offer.type === "percentage" && offer.maxDiscount > 0 && <li>Up to {bdt(offer.maxDiscount)} off</li>}
        <li>{offer.endDate ? `Valid till ${formatDate(offer.endDate)}` : "No expiry date"}</li>
      </ul>

      <div className="mt-auto pt-5">
        {offer.code && (
          <div className="flex items-center justify-between gap-3 rounded-md border border-dashed border-teal-700 bg-teal-50 px-3 py-2">
            <code className="text-base font-semibold tracking-wider text-teal-900">{offer.code}</code>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        )}
        <Link
          href="/tests"
          className="mt-3 inline-block text-sm font-medium text-teal-800 underline-offset-2 hover:underline"
        >
          Book a test and apply at checkout
        </Link>
      </div>
    </article>
  );
}
