import { AdminProtected } from "@/components/admin/admin-protected";
import { DataTable } from "@/components/admin/data-table";
import { getGallery } from "@/lib/data";

export default async function AdminGalleryPage() {
  const rows = await getGallery();
  return (
    <AdminProtected>
      <DataTable
        title="Manage gallery"
        description="Upload images to the gallery bucket and store organized records here."
        rows={rows}
        columns={["title", "category", "image_url", "status"]}
      />
    </AdminProtected>
  );
}
