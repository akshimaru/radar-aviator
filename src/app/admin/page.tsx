import { AdminOverview } from "@/components/dashboard/admin-overview";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function AdminPage() {
  return (
    <DashboardShell>
      <AdminOverview />
    </DashboardShell>
  );
}

