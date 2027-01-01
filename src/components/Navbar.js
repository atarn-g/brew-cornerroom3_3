"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-20 text-brand-50"
          : "relative z-20 bg-brand-900 text-brand-50"
      }
    >
      {/* Top slim utility bar matching the reference framing */}
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-xs text-brand-100/90 sm:px-8">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 transition-colors hover:text-brand-50"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-3.5 w-3.5"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <span>ค้นหาเมนู</span>
        </Link>

        <div className="flex items-center gap-4 text-brand-100/90">
          <Link
            href="/about"
            className="transition-colors hover:text-brand-50"
            aria-label="เกี่ยวกับร้าน"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" strokeLinecap="round" />
            </svg>
          </Link>
          <Link
            href="/menu"
            className="transition-colors hover:text-brand-50"
            aria-label="ตะกร้าเมนู"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4"
            >
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Main hairline-framed navigation bar */}
      <nav className="editorial-nav-frame" aria-label="เมนูหลัก">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch px-4 sm:px-8">
          <div className="flex items-center gap-5 text-sm sm:gap-7">
            <Link
              href="/menu"
              className="text-brand-50/90 transition-colors hover:text-brand-200"
            >
              เมนู
            </Link>
            <Link
              href="/about"
              className="text-brand-50/90 transition-colors hover:text-brand-200"
            >
              เกี่ยวกับร้าน
            </Link>
          </div>

          <Link
            href="/"
            className="editorial-logo-box flex items-center justify-center px-6 font-serif text-lg font-medium tracking-wider text-brand-50 transition-colors hover:bg-brand-50/10 sm:px-10 sm:text-2xl"
          >
            Atarn cafee
          </Link>

          <div className="flex items-center justify-end gap-5 text-sm">
            <Link
              href="/#contact"
              className="text-brand-50/90 transition-colors hover:text-brand-200"
            >
              ติดต่อ
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
