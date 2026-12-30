// src/components/camps/CampCard.jsx
import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";
import { formatDate } from "@/lib/queryUtils";

export default function CampCard({ camp }) {
  const spotsLeft = camp.capacity > 0 ? camp.capacity - (camp.registeredCount ?? 0) : null;
  const full = spotsLeft !== null && spotsLeft <= 0;
  const isPast = new Date(camp.date) < new Date(new Date().setHours(0, 0, 0, 0));

  return (
    <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 transition-colors hover:border-teal-700">
      <div className="flex items-start gap-4">
        <div className="w-14 shrink-0 rounded-md bg-teal-800 py-2 text-center text-white" aria-hidden="true">
          <p className="text-xl font-bold leading-none">{formatDate(camp.date, { day: "numeric" })}</p>
          <p className="mt-1 text-xs uppercase tracking-wide">{formatDate(camp.date, { month: "short" })}</p>
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug text-stone-900">
            <Link
              href={`/free-camp/${camp._id}`}
              className="hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              {camp.title}
            </Link>
          </h3>
          <p className="sr-only">{formatDate(camp.date)}</p>
        </div>
      </div>

      {camp.description && <p className="mt-3 line-clamp-2 text-sm text-stone-600">{camp.description}</p>}

      <ul className="mt-4 space-y-1.5 text-sm text-stone-600">
        {camp.location && (
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
            {camp.location}
          </li>
        )}
        {camp.time && (
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
            {camp.time}
          </li>
        )}
        {spotsLeft !== null && !isPast && (
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
            {full ? "Fully booked" : `${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left`}
          </li>
        )}
      </ul>

      <div className="mt-auto pt-5">
        <Link
          href={`/free-camp/${camp._id}`}
          className={`inline-flex h-10 items-center rounded-md px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
            isPast || full
              ? "border border-stone-300 text-stone-700 hover:bg-stone-100"
              : "bg-teal-800 text-white hover:bg-teal-900"
          }`}
        >
          {isPast ? "View details" : full ? "View details" : "Register for free"}
        </Link>
      </div>
    </article>
  );
}