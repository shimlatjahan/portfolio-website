import { Suspense } from "react";
import { requireAdminPage } from "@/lib/admin-guard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

async function ProtectedDashboardShell({ children }: { children: React.ReactNode }) {
  await requireAdminPage();
  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <AdminSidebar />
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 text-sm">
          Verifying admin session...
        </div>
      }
    >
      <ProtectedDashboardShell>{children}</ProtectedDashboardShell>
    </Suspense>
  );
}
