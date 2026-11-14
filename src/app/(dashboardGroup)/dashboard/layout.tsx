import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import type { ReactNode } from "react";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <RoleGuard roles={["CITIZEN"]}>
      {/* biome-ignore lint/a11y/useValidAriaRole: 'role' is used here as an application auth prop, not an ARIA role */}
      <DashboardShell role="CITIZEN">{children}</DashboardShell>
    </RoleGuard>
  );
};

export default DashboardLayout;
