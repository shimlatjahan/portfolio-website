"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import { LayoutDashboard, UserCircle, Code2, FolderKanban, Mail, LogOut, ExternalLink } from "lucide-react";
import { toast } from "sonner";

const navItems = [
  { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Profile & Bio", href: "/admin/dashboard/profile", icon: UserCircle },
  { name: "Skills & Tech", href: "/admin/dashboard/skills", icon: Code2 },
  { name: "Projects", href: "/admin/dashboard/projects", icon: FolderKanban },
  { name: "Messages", href: "/admin/dashboard/messages", icon: Mail },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out");
    router.push("/admin/login");
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col justify-between p-5">
      <div>
        <div className="mb-8 px-2">
          <span className="text-xs font-mono uppercase tracking-wider text-fuchsia-600 font-semibold">Portfolio CMS</span>
          <h2 className="font-heading text-xl font-bold text-slate-900 mt-0.5">Shimlat Admin</h2>
        </div>
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  active ? "bg-fuchsia-50 text-fuchsia-700 font-semibold" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="space-y-2 pt-6 border-t border-slate-100">
        <Link href="/" target="_blank" className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
          <ExternalLink className="w-4 h-4" /> View Live Site
        </Link>
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-red-600 hover:bg-red-50">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>
  );
}
