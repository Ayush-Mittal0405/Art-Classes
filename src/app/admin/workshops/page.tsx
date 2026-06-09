import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getWorkshops } from "@/lib/data";

export default async function AdminWorkshopsPage() {
  const rows = await getWorkshops();
  return (
    <AdminProtected>
      <DataTable
        title="Manage workshops"
        description="Workshop content, fees, UPI details, and status are dynamic Supabase records."
        rows={rows}
        columns={["title", "date", "duration", "fees", "instructor", "seats", "status"]}
      />
    </AdminProtected>
  );
}
