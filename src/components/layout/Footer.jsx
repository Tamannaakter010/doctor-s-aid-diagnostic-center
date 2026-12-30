
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300 mt-8">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 lg:gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                +
              </div>
              <div>
                <h2 className="text-xl font-bold text-white leading-tight">
                  Diagnostic<span className="text-blue-500"> Centre</span>
                </h2>
                <p className="text-[10px] tracking-widest text-gray-400">
                  YOUR HEALTH, OUR PRIORITY
                </p>
              </div>
            </Link>

            <p className="text-sm leading-7 text-gray-400 max-w-xs">
              Your trusted healthcare partner. We provide reliable diagnostic
              services, accurate test results and quality healthcare support.
            </p>

            {/* Social Media Links */}
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.facebook.com/share/1ccKkzbmub/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Page"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
              >
                f
              </a>

              <a
                href="https://www.facebook.com/share/v/1EXeLySL3C/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Video"
                title="Watch our Facebook video"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
              >
                ▶
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition"
              >
                ◎
              </a>

              
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-blue-400 transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition">About Us</Link></li>
              <li><Link href="/doctors" className="hover:text-blue-400 transition">Our Doctors</Link></li>
              <li><Link href="/tests" className="hover:text-blue-400 transition">All Tests</Link></li>
              <li><Link href="/packages" className="hover:text-blue-400 transition">Health Packages</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/tests" className="hover:text-blue-400 transition">Pathology Tests</Link></li>
              <li><Link href="/tests" className="hover:text-blue-400 transition">Blood Tests</Link></li>
              <li><Link href="/packages" className="hover:text-blue-400 transition">Health Checkup</Link></li>
              <li><Link href="/doctors" className="hover:text-blue-400 transition">Doctor Consultation</Link></li>
              <li><Link href="/appointment" className="hover:text-blue-400 transition">Online Appointment</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-base mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-blue-500 text-lg">📍</span>
                <p className="text-gray-400 leading-6">
                  Hazi Abdul Malek College Road,<br />
                  Jinnahpara, Shipyard,<br />
                  Khulna, Bangladesh
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-500 text-lg">📞</span>
                <a href="tel:+8801772556551" className="text-gray-400 hover:text-blue-400 transition">
                  01772556551
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-500 text-lg">✉</span>
                <a href="mailto:nasirkhandoker@gmail.com" className="text-gray-400 hover:text-blue-400 transition break-all">
                  nasirkhandoker@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-500 text-lg">🕒</span>
                <p className="text-gray-400">
                  Sat – Thu: 8:00 AM – 10:00 PM
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">

          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Diagnostic Centre. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-blue-400 transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-blue-400 transition">
              Terms & Conditions
            </Link>
            <Link href="/contact" className="hover:text-blue-400 transition">
              Support
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}
