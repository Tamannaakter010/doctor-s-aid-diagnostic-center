
import { getOffersPage } from "@/services/offer";
import { summaryText } from "@/lib/queryUtils";
import PageFrame from "@/components/common/PageFrame";
import SideFilters, { SortSelect } from "@/components/common/SideFilters";
import OfferCard from "@/components/offers/OfferCard";
import Pagination from "@/components/common/Pagination";
import EmptyState from "@/components/common/EmptyState";
import { Sparkles, TicketPercent, HeartPulse } from "lucide-react";

export const metadata = {
  title: "Offers & Discounts | Diagnostic Centre",
  description:
    "Current discounts and coupon codes you can use on tests, packages and vaccines.",
};

const GROUPS = [
  {
    title: "Discount type",
    type: "radio",
    options: [
      { label: "All offers", set: { type: "" } },
      { label: "Percentage off", set: { type: "percentage" } },
      { label: "Fixed amount off", set: { type: "fixed" } },
    ],
  },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "ending-soon", label: "Ending soon" },
];

export default async function OffersPage({ searchParams }) {
  const sp = await searchParams;

  const { offers, total, totalPages, page, pageSize } =
    await getOffersPage(sp);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7faff]">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-[500px] h-72 w-72 rounded-full bg-cyan-100/30 blur-3xl" />

      <div className="relative">

        {/* Hero Section */}
        <div className="mx-auto max-w-7xl px-4 pb-5 pt-2 sm:px-6 lg:px-8 lg:pt-3">

          <div className="relative overflow-hidden rounded-[24px] border border-blue-100/70 bg-gradient-to-br from-white via-blue-50/70 to-cyan-50/60 px-6 py-7 shadow-[0_12px_45px_rgba(37,99,235,0.06)] sm:px-10 sm:py-9">

            {/* Decorative Shapes */}
            <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-blue-100/30" />
            <div className="pointer-events-none absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-cyan-100/30 blur-2xl" />

            <div className="relative z-10 max-w-2xl">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600 shadow-sm">
                <Sparkles size={14} />
                Exclusive healthcare savings
              </div>

              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Special Offers &
                <span className="mt-1 block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Discounts
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Discover exclusive savings on diagnostic tests, health
                packages and vaccines. Get quality healthcare at better
                prices with our special offers.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">

                <div className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                  <TicketPercent size={18} className="text-blue-600" />
                  Exclusive deals
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                  <HeartPulse size={18} className="text-cyan-600" />
                  Better healthcare
                </div>

              </div>
            </div>

            {/* Decorative Icon */}
            <div className="pointer-events-none absolute bottom-6 right-12 hidden h-32 w-32 items-center justify-center rounded-[28px] border border-white/80 bg-white/60 shadow-[0_15px_40px_rgba(37,99,235,0.08)] backdrop-blur-md lg:flex">
              <TicketPercent
                size={68}
                strokeWidth={1.1}
                className="text-blue-500/80"
              />
              <Sparkles
                size={22}
                className="absolute right-5 top-5 text-cyan-500"
              />
            </div>

          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

          <PageFrame
            title="Explore Available Offers"
            subtitle="Find the right discount for your next healthcare booking."
            searchPlaceholder="Search offers or coupon codes..."
            filter={<SideFilters groups={GROUPS} label="Filter offers" />}
            sort={<SortSelect options={SORT_OPTIONS} />}
            summary={summaryText({
              total,
              page,
              pageSize,
              singular: "offer",
              plural: "offers",
            })}
          >

            {/* Offers Grid */}
            {offers.length === 0 ? (
              <div className="rounded-[28px] border border-slate-100 bg-white px-5 py-16 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
                <EmptyState
                  title="No offers right now"
                  description="There are no active offers that match your search. Check back soon for exciting deals and exclusive discounts."
                  actionLabel="Clear all filters"
                  actionHref="/offers"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {offers.map((o) => (
                  <div
                    key={o._id}
                    className="group min-w-0 transition-all duration-300 ease-out hover:-translate-y-1"
                  >
                    <OfferCard offer={o} />
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex justify-center border-t border-slate-200/70 pt-7">
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  basePath="/offers"
                  searchParams={sp}
                />
              </div>
            )}

          </PageFrame>
        </div>
      </div>
    </div>
  );
}
