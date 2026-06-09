import { Activity, BookOpen, Inbox, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AdminProtected } from "@/components/admin/admin-protected";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/admin/data-table";
import {
  getDemoRequests,
  getInquiries,
  getWorkshopRegistrations,
  getWorkshops,
} from "@/lib/data";

export default async function AdminDashboardPage() {
  const [demoRequests, registrations, inquiries, workshops] = await Promise.all([
    getDemoRequests(),
    getWorkshopRegistrations(),
    getInquiries(),
    getWorkshops(),
  ]);

  const stats: Array<[string, number, LucideIcon]> = [
    ["Demo leads", demoRequests.length, Users],
    ["Workshop registrations", registrations.length, BookOpen],
    ["Inquiries", inquiries.length, Inbox],
    ["Active workshops", workshops.length, Activity],
  ];

  return (
    <AdminProtected>
      <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map(([label, value, Icon]) => (
          <Card key={label as string}>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
              <Icon data-icon="inline-start" className="text-primary" />
            </CardHeader>
            <CardContent className="text-3xl font-semibold">{value as number}</CardContent>
          </Card>
        ))}
      </div>
      <DataTable
        title="Recent demo requests"
        description="New art class demo leads from the public website."
        rows={demoRequests}
        columns={["student_name", "guardian_name", "phone", "class_title", "batch_title", "status"]}
      />
      </div>
    </AdminProtected>
  );
}
