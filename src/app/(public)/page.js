
import Image from 'next/image';
import Link from 'next/link';
import {
  CalendarCheck,
  Syringe,
  Package,
  Stethoscope,
  Star,
  FlaskConical,
} from 'lucide-react';
import { getHomeData } from '@/services/home';

// Cache the page and refresh it at most once a minute.
export const revalidate = 60;

/* ---------- Shared section wrapper ---------- */

function Section({ id, eyebrow, title, description, children, footer }) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="mt-12 sm:mt-16"
    >
      <header className="mx-auto mb-7 max-w-xl text-center sm:mb-9">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 sm:text-sm">
          {eyebrow}
        </p>

        <h2
          id={`${id}-heading`}
          className="mt-2 text-2xl font-bold text-gray-800 md:text-3xl"
        >
          {title}
        </h2>

        {description && (
          <p className="mt-2 text-xs text-gray-500 sm:text-sm">
            {description}
          </p>
        )}
      </header>

      {children}

      {footer && (
        <div className="mt-6 text-center sm:mt-8">
          {footer}
        </div>
      )}
    </section>
  );
}

const linkButton =
  'inline-flex items-center rounded-full px-5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:text-sm';

/* ---------- 1. Quick Access ---------- */

const QUICK_ITEMS = [
  {
    href: '/appointment',
    Icon: CalendarCheck,
    title: 'Book Appointment',
    tint: 'bg-blue-50 text-blue-600',
  },
  {
    href: '/vaccines',
    Icon: Syringe,
    title: 'Vaccines',
    tint: 'bg-green-50 text-green-600',
  },
  {
    href: '/packages',
    Icon: Package,
    title: 'Health Packages',
    tint: 'bg-purple-50 text-purple-600',
  },
  {
    href: '/doctors',
    Icon: Stethoscope,
    title: 'Find a Doctor',
    tint: 'bg-orange-50 text-orange-600',
  },
];

function QuickAccess() {
  return (
    <nav aria-label="Quick access" className="w-full max-w-3xl">
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
        {QUICK_ITEMS.map(({ href, Icon, title, tint }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex h-full flex-col items-center justify-center gap-2 rounded-xl border border-white/70 bg-white/95 px-2 py-3 shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-95 sm:flex-row sm:gap-2 sm:py-4"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 ${tint}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>

              <span className="text-center text-xs font-semibold text-gray-800 sm:text-left md:text-sm">
                {title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------- 2. Hero ---------- */

function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative h-[420px] w-full overflow-hidden rounded-2xl sm:h-[480px] md:h-[540px]"
    >
      <Image
        src="/images/banner.jpg"
        alt="Diagnostic centre reception and laboratory"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/20" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-4 text-center text-white sm:gap-8">
        <div>
          <h1
            id="hero-heading"
            className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl"
          >
            Your Health,
            <br className="sm:hidden" /> Our Priority
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm text-gray-100 sm:text-base md:text-lg">
            Accurate diagnostics. Trusted doctors. Affordable packages, all in
            one place.
          </p>
        </div>

        <QuickAccess />
      </div>
    </section>
  );
}

/* ---------- 3. Test Card ---------- */

function TestCard({ test }) {
  const hasDiscount =
    !!test.discountPrice && test.discountPrice < test.price;

  return (
    <Link
      href={`/tests/${test.slug}`}
      className="group relative block overflow-hidden rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:p-4"
    >
      <div
        aria-hidden="true"
        className="absolute -right-7 -top-7 h-20 w-20 rounded-full bg-blue-100/50 transition-transform duration-500 group-hover:scale-150"
      />

      <div className="relative mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-md md:h-10 md:w-10">
        <FlaskConical className="h-5 w-5" aria-hidden="true" />
      </div>

      <p className="relative line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-gray-800 md:text-base">
        {test.name}
      </p>

      <p className="relative mt-1 text-sm font-bold text-blue-600">
        ৳{hasDiscount ? test.discountPrice : test.price}

        {hasDiscount && (
          <span className="ml-1 text-xs font-normal text-gray-400 line-through">
            <span className="sr-only">Original price </span>
            ৳{test.price}
          </span>
        )}
      </p>

      <p className="relative mt-2 text-xs text-gray-500">
        View Details →
      </p>
    </Link>
  );
}

/* ---------- 4. Doctor Card ---------- */

function DoctorCard({ doctor }) {
  return (
    <Link
      href={`/doctors/${doctor._id}`}
      className="group block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        {doctor.image ? (
          <Image
            src={doctor.image}
            alt={`Portrait of ${doctor.name}`}
            fill
            sizes="(max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-bold text-gray-300">
            {doctor.name?.charAt(0)}
          </div>
        )}
      </div>

      <div className="p-3 text-center">
        <h3 className="line-clamp-1 text-sm font-bold text-gray-800 transition-colors group-hover:text-blue-600 sm:text-base">
          {doctor.name}
        </h3>

        {doctor.specialty && (
          <p className="mt-0.5 line-clamp-1 text-xs text-gray-500 sm:text-sm">
            {doctor.specialty}
          </p>
        )}
      </div>
    </Link>
  );
}

/* ---------- 5. Post Card ---------- */

function PostCard({ post }) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 hover:shadow-lg">
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-gray-100">
        {post.image ? (
          <Image
            src={post.image}
            alt={post.title || 'Health news'}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            No image available
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <span className="text-[11px] font-semibold uppercase text-blue-600 sm:text-xs">
          {post.category || 'Health News'}
        </span>

        <h3 className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm font-bold text-gray-800 sm:text-base">
          <Link
            href={`/news/${post.slug || post._id || post.id}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-xs leading-5 text-gray-500">
          {post.description}
        </p>

        <span
          aria-hidden="true"
          className="mt-auto pt-4 text-right text-xs font-semibold text-blue-600 transition-transform duration-300 group-hover:translate-x-1 sm:text-sm"
        >
          View Details →
        </span>
      </div>
    </article>
  );
}

/* ---------- 6. Package Card ---------- */

function PackageCard({ pkg }) {
  const discount = pkg.discountPrice ?? 0;
  const hasDiscount = discount > 0 && pkg.price > discount;
  const testCount = Array.isArray(pkg.tests) ? pkg.tests.length : 0;

  return (
    <Link
      href={`/packages/${pkg.slug}`}
      className="group relative flex h-full w-full flex-col items-center overflow-hidden rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:p-4"
    >
      <div
        aria-hidden="true"
        className="absolute -right-7 -top-7 h-20 w-20 rounded-full bg-blue-100/50 transition-transform duration-500 group-hover:scale-150"
      />

      {pkg.isPopular && (
        <span className="absolute right-2 top-2 rounded-full bg-orange-500 px-2 py-1 text-[10px] font-bold text-white">
          Popular
        </span>
      )}

      <div className="relative mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-md md:h-10 md:w-10">
        <Package className="h-5 w-5" aria-hidden="true" />
      </div>

      <p className="relative line-clamp-2 min-h-[2.5rem] w-full text-sm font-semibold text-gray-800 md:text-base">
        {pkg.name}
      </p>

      <p className="relative mt-1 text-xs text-gray-500">
        {testCount} {testCount === 1 ? 'test' : 'tests'} included
      </p>

      <div className="relative mt-2 flex flex-wrap items-center justify-center gap-1.5">
        <span className="text-sm font-bold text-blue-600 md:text-base">
          ৳{hasDiscount ? discount : pkg.price}
        </span>

        {hasDiscount && (
          <span className="text-xs text-gray-400 line-through">
            ৳{pkg.price}
          </span>
        )}
      </div>

      {hasDiscount && (
        <p className="relative mt-1 text-[11px] font-semibold text-green-600">
          Save ৳{pkg.price - discount}
        </p>
      )}

      <p className="relative mt-auto pt-3 text-xs font-semibold text-blue-600">
        View Details →
      </p>
    </Link>
  );
}

/* ---------- 7. Homepage ---------- */

export default async function HomePage() {
  let data = {};

  try {
    data = await getHomeData();
  } catch (err) {
    console.error('Failed to load home data:', err);
  }

  const {
    popularTests = [],
    doctors = [],
    packages = [],
    posts = [],
  } = data;

  return (
    <main className="mx-auto w-full max-w-7xl px-3 py-3 sm:px-5 lg:px-6">

      {/* Hero with Quick Access */}
      <Hero />

      {/* Popular Tests */}
      {popularTests.length > 0 && (
        <Section
          id="tests"
          eyebrow="Our services"
          title="Popular Tests"
          footer={
            <Link
              href="/tests"
              className={`${linkButton} border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white`}
            >
              View All Tests →
            </Link>
          }
        >
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {popularTests.map((test) => (
              <TestCard key={test._id} test={test} />
            ))}
          </div>
        </Section>
      )}

      {/* Doctors */}
      {doctors.length > 0 && (
        <Section
          id="doctors"
          eyebrow="Meet our experienced team"
          title="Our Dedicated Doctors Team"
          description="Experienced and professional doctors dedicated to providing the best healthcare services."
          footer={
            <Link
              href="/doctors"
              className={`${linkButton} bg-blue-600 text-white hover:bg-blue-700`}
            >
              View More Doctors →
            </Link>
          }
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        </Section>
      )}

      {/* Health News */}
      {posts.length > 0 && (
        <Section
          id="news"
          eyebrow="Health information"
          title="Doctor’s Talk & Latest News"
          description="Get expert health advice, medical information and the latest healthcare updates."
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </Section>
      )}

    {/* Health Packages */}
{packages.length > 0 && (
  <Section
    id="packages"
    eyebrow="Health packages"
    title="Affordable Checkup Packages"
    description="Choose the right health package for you and your family. Get complete health screening at affordable prices."
    footer={
      <Link
        href="/packages"
        className={`${linkButton} border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white`}
      >
        View All Packages →
      </Link>
    }
  >
    <div className="mx-auto flex w-full flex-wrap justify-center gap-4 sm:gap-5">
      {packages.slice(0, 4).map((pkg) => (
        <div
          key={pkg._id}
          className="w-[calc(50%-8px)] sm:w-[calc(50%-10px)] lg:w-[240px] xl:w-[260px]"
        >
          <PackageCard pkg={pkg} />
        </div>
      ))}
    </div>
  </Section>
)}
    </main>
  );
}
