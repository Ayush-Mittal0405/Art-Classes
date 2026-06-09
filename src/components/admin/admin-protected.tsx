import { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/admin";

export async function AdminProtected({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  return (
    <AdminShell email={admin.email} demoMode={admin.demoMode}>
      {children}
    </AdminShell>
  );
}
