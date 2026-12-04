import Link from "next/link";
import { Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-fuchsia-500/20 bg-[#090614] text-slate-400 py-8 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p>© 2026 Shimlat Jahan Sonia. Crafted with passion & code.</p>
        <div className="flex items-center gap-6">
          <Link href="/projects" className="hover:text-fuchsia-400 transition">Projects</Link>
          <Link href="/contact" className="hover:text-amber-300 transition">Contact</Link>
          <Link
            href="/admin/login"
            title="Admin Login"
            className="text-slate-600 hover:text-fuchsia-400 transition"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
