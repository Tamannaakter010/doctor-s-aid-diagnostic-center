
import Link from "next/link";

export default function DoctorCard({ doctor }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Doctor Image */}
      <Link
        href={`/doctors/${doctor._id}`}
        className="relative block aspect-[5/3] overflow-hidden bg-blue-50"
      >
        {doctor.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={doctor.image}
            alt={doctor.name}
            className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-bold text-blue-300">
            {doctor.name?.[0]?.toUpperCase() || "D"}
          </div>
        )}

        {doctor.specialty && (
          <span className="absolute left-2 top-2 max-w-[85%] truncate rounded-md bg-white/95 px-2 py-1 text-[10px] font-semibold text-blue-700 shadow-sm">
            {doctor.specialty}
          </span>
        )}
      </Link>

      {/* Doctor Details */}
      <div className="p-3">

        <Link href={`/doctors/${doctor._id}`}>
          <h3 className="truncate text-sm font-bold text-gray-800 transition hover:text-blue-600">
            {doctor.name}
          </h3>
        </Link>

        {doctor.designation && (
          <p className="mt-1 truncate text-xs text-gray-500">
            {doctor.designation}
          </p>
        )}

        <div className="mt-2 flex items-center justify-between gap-1">
          <span className="text-[11px] text-gray-500">
            {doctor.experience > 0
              ? `${doctor.experience} yrs exp.`
              : "Specialist"}
          </span>

          <span className="text-sm font-bold text-blue-700">
            ৳{Number(doctor.fee || 0).toLocaleString("en-BD")}
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href={`/doctors/${doctor._id}`}
            className="rounded-lg border border-gray-200 px-2 py-2 text-center text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Profile
          </Link>

          <Link
            href={`/appointment?doctor=${doctor._id}`}
            className="rounded-lg bg-blue-600 px-2 py-2 text-center text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            Book Now
          </Link>
        </div>

      </div>
    </article>
  );
}
