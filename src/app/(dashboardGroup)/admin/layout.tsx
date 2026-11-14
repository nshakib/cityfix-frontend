import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import type { ReactNode } from "react";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard roles={["ADMIN", "SUPER_ADMIN"]}>
      {/* biome-ignore lint/a11y/useValidAriaRole: 'role' is used here as an application auth prop, not an ARIA role */}
      <DashboardShell role="ADMIN">{children}</DashboardShell>
    </RoleGuard>
  );
}
