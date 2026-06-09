import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getWorkshopRegistrations } from "@/lib/data";

export default async function AdminWorkshopRegistrationsPage() {
  const rows = await getWorkshopRegistrations();
  return (
    <AdminProtected>
      <DataTable
        title="Workshop registrations"
        description="Review payment screenshots and update payment/registration status in Supabase."
        rows={rows}
        columns={["name", "phone", "email", "workshop_title", "payment_screenshot_url", "payment_status", "registration_status", "created_at"]}
      />
    </AdminProtected>
  );
}
