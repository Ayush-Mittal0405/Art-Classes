import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getTestimonials } from "@/lib/data";

export default async function AdminTestimonialsPage() {
  const rows = await getTestimonials();
  return (
    <AdminProtected>
      <DataTable
        title="Manage testimonials"
        description="Published testimonials show on the home page."
        rows={rows}
        columns={["name", "role", "quote", "rating", "status"]}
      />
    </AdminProtected>
  );
}
