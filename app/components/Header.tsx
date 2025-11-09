"use client";

import Link from "next/link";
import fa from "../locals/fa";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-lg text-gray-900">
          {fa.brandTitle}
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-gray-700 hover:text-gray-900">
            {fa.navHome}
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-gray-900">
            {fa.navProducts}
          </Link>
          <Link href="/dashboard" className="text-gray-700 hover:text-gray-900">
            {fa.navDashboard}
          </Link>
          <Link href="/Login" className="text-indigo-700 hover:text-indigo-800 font-semibold">
            {fa.navLogin}
          </Link>
        </div>
      </nav>
    </header>
  );
}


