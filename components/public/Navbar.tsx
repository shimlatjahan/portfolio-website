"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0F0A1E]/85 border-b border-fuchsia-500/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-heading font-bold text-lg text-white">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-fuchsia-600 via-rose-500 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/30">
            <Sparkles className="w-4 h-4" />
          </span>
          <span>
            Shimlat<span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-amber-300">.dev</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  active
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-amber-300 font-bold"
                    : "text-slate-300 hover:text-amber-300"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 hover:opacity-90 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-rose-500/30 transition"
        >
          Hire Me
        </Link>
      </div>
    </header>
  );
}
