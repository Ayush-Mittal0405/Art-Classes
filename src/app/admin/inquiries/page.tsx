import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getInquiries } from "@/lib/data";

export default async function AdminInquiriesPage() {
  const rows = await getInquiries();
  return (
    <AdminProtected>
      <DataTable
        title="Manage inquiries"
        description="View contact form submissions and mark them resolved from Supabase."
        rows={rows}
        columns={["name", "phone", "email", "message", "status", "created_at"]}
      />
    </AdminProtected>
  );
}
