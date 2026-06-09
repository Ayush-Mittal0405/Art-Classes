import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getDemoRequests } from "@/lib/data";

export default async function AdminDemoRequestsPage() {
  const rows = await getDemoRequests();
  return (
    <AdminProtected>
      <DataTable
        title="Demo class requests"
        description="Art class lead details submitted before WhatsApp confirmation."
        rows={rows}
        columns={["student_name", "guardian_name", "student_age", "phone", "email", "class_title", "batch_title", "status", "created_at"]}
      />
    </AdminProtected>
  );
}
