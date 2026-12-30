
// src/app/(public)/contact/page.js
// Single file, no additional imports required.
// No Navbar/Footer here — (public)/layout.js already provides them.

const SITE = {
  name: "Diagnostic Centre",
  phone: "01772556551",
  phoneIntl: "+8801772556551",
  whatsapp: "8801772556551",
  email: "info@diagnosticcentre.com", // TODO: Replace with your actual email address
  address: ["Hazi Abdul Malek College Road", "Jinnahpara, Shipyard", "Khulna"],
};

const fullAddress = SITE.address.join(", ");
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

export const metadata = {
  title: "Contact Us",
  description: `Contact ${SITE.name} — phone, email and location.`,
};

const icons = {
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  mail: (<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>),
  pin: (<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>),
};

function Icon({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

function InfoCard({ icon, title, children, href, action }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
        <Icon name={icon} />
      </div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
      <div className="mt-2 text-lg font-medium leading-snug text-slate-900">{children}</div>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="mt-4 inline-block text-sm font-medium text-teal-700 hover:underline"
      >
        {action} →
      </a>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Contact Us
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Get in Touch With Us
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Have questions about tests, packages, or appointments?
            Call us, send us a WhatsApp message, or visit us directly.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`tel:${SITE.phoneIntl}`} className="rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700">
              Call {SITE.phone}
            </a>

            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" className="rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-5 md:grid-cols-3">
          <InfoCard icon="phone" title="Phone" href={`tel:${SITE.phoneIntl}`} action="Call Now">
            {SITE.phone}
          </InfoCard>

          <InfoCard icon="mail" title="Email" href={`mailto:${SITE.email}`} action="Send Email">
            <span className="break-all">{SITE.email}</span>
          </InfoCard>

          <InfoCard icon="pin" title="Address" href={mapLink} action="View on Map">
            {SITE.address[0]}
            <br />
            {SITE.address[1]}, {SITE.address[2]}
          </InfoCard>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <iframe
            title={`${SITE.name} location`}
            src={mapEmbed}
            className="h-[380px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <p className="border-t p-5 text-sm text-slate-600">
            {fullAddress}
          </p>
        </div>
      </section>
    </>
  );
}
