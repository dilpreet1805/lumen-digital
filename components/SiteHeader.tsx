'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // check once on load (e.g. after a page refresh mid-page)
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          transparent ? 'border-transparent bg-transparent' : 'border-slate-200 bg-white/95 backdrop-blur'
        }`}
      >
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className={`text-lg font-bold tracking-tight ${transparent ? 'text-white' : 'text-slate-900'}`}
          >
            Lumen<span className={transparent ? 'text-indigo-400' : 'text-indigo-700'}>.</span>
          </Link>
          <div
            className={`flex gap-8 text-sm font-medium ${
              transparent ? 'text-slate-200' : 'text-slate-600'
            }`}
          >
            <Link href="/" className={transparent ? 'hover:text-white' : 'hover:text-slate-900'}>
              Home
            </Link>
            <Link href="/blog" className={transparent ? 'hover:text-white' : 'hover:text-slate-900'}>
              Blog
            </Link>
            <Link href="/contact" className={transparent ? 'hover:text-white' : 'hover:text-slate-900'}>
              Contact
            </Link>
          </div>
        </nav>
      </header>

      {/* On other pages, push content down so it doesn't hide under the fixed header */}
      {!isHome && <div className="h-[69px]" aria-hidden="true" />}
    </>
  );
}