
// src/components/layout/Navbar.jsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCurrentUser, logout } from '@/actions/auth';
import { useCart } from '@/hooks/useCart';

const links = [
  ['Home', '/'],
  ['Tests', '/tests'],
  ['Packages', '/packages'],
  ['Offers', '/offers'],
  ['Free Camp', '/free-camp?when=all'],
  ['Doctors', '/doctors'],
  ['Career', '/career'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const [user, setUser] = useState(null);
  const { items } = useCart();
  const pathname = usePathname();
  const shouldReplace = pathname !== '/';
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close mobile menu when route changes
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Check login status after page changes
  useEffect(() => {
    getCurrentUser().then(setUser);
  }, [pathname]);

  const isActive = (href) =>
    href === '/'
      ? pathname === '/'
      : pathname.startsWith(href.split('?')[0]);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-300/30 bg-gray-300/40 text-black shadow-sm backdrop-blur-2xl transition-all duration-300">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          <Image
            src="/logo/logo.png"
            alt="Diagnostic Centre Logo"
            width={160}
            height={60}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              replace={shouldReplace}
              className={`group relative py-2 text-[13px] font-medium tracking-wide transition-all duration-300 hover:text-blue-600 ${
                isActive(href)
                  ? 'font-semibold text-blue-600'
                  : 'text-black'
              }`}
            >
              {label}

              {/* Animated Underline */}
              <span
                className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-blue-600 transition-all duration-300 ease-out ${
                  isActive(href)
                    ? 'w-full'
                    : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* User Actions */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Cart */}
          <Link
            href="/cart"
            replace={shouldReplace}
            className="group flex items-center gap-1.5 rounded-full border border-gray-400/30 bg-white/30 px-3 py-2 text-sm font-medium text-black transition-all duration-300 hover:border-blue-400/40 hover:bg-white/60 hover:text-blue-600 active:scale-95"
          >
            <span className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
              🛒
            </span>

            <span className="hidden sm:inline">Cart</span>

            <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-semibold text-white transition-transform duration-300 group-hover:scale-110">
              {items.length}
            </span>
          </Link>

          {user ? (
            <>
              {/* Dashboard */}
              <Link
                href={user.role === 'admin' ? '/admin' : '/patient'}
                replace={shouldReplace}
                className="rounded-full bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:scale-95 sm:px-4 sm:text-sm"
              >
                Dashboard
              </Link>

              {/* Logout */}
              <form action={logout} onSubmit={() => setUser(null)}>
                <button
                  type="submit"
                  className="rounded-full border border-red-300 bg-white/30 px-3 py-2 text-xs font-medium text-red-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-50 hover:shadow-sm active:scale-95 sm:px-4 sm:text-sm"
                >
                  Logout
                </button>
              </form>
            </>
          ) : (
            /* Login */
            <Link
              href="/login"
              replace={shouldReplace}
              className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:scale-95"
            >
              Login
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-gray-400/30 bg-white/30 px-3 py-2 text-xl text-black transition-all duration-300 hover:bg-white/60 hover:text-blue-600 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-gray-300/30 bg-gray-100/90 px-5 py-4 backdrop-blur-2xl duration-200 lg:hidden">

          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              replace={shouldReplace}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive(href)
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-black hover:bg-white/60 hover:text-blue-600'
              }`}
            >
              {label}
            </Link>
          ))}

        </nav>
      )}
    </header>
  );
}
