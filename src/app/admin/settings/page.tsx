import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getSettings } from "@/lib/data";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  const rows = Object.entries(settings).map(([key, value]) => ({
    setting: key,
    value,
  }));

  return (
    <AdminProtected>
      <DataTable
        title="Settings"
        description="Institute contact, WhatsApp, UPI, QR, maps, and message templates."
        rows={rows}
        columns={["setting", "value"]}
      />
    </AdminProtected>
  );
}
