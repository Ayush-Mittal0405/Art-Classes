import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getArtClasses } from "@/lib/data";

export default async function AdminClassesPage() {
  const rows = await getArtClasses();
  return (
    <AdminProtected>
      <DataTable
        title="Manage art classes"
        description="Add/edit/archive these records in Supabase; changes appear on the website without redeploy."
        rows={rows}
        columns={["title", "art_type", "age_group", "duration", "instructor", "seats", "status"]}
      />
    </AdminProtected>
  );
}
