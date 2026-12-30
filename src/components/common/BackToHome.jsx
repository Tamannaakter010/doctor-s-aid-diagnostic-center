// src/components/common/BackToHome.js
'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function BackToHome() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // shudhu top-level page e (/tests, /doctors...), Home ar detail page e na
    const isTopLevel = pathname.split('/').filter(Boolean).length === 1;
    if (!isTopLevel) return;

    // extra history entry, jeno Back dile popstate fire hoy
    window.history.pushState({ backGuard: true }, '', window.location.href);

    const onPop = () => router.replace('/');
    window.addEventListener('popstate', onPop);

    return () => window.removeEventListener('popstate', onPop);
  }, [pathname, router]);

  return null;
}