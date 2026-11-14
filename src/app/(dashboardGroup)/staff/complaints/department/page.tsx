import { Suspense } from "react";
import StaffComplaintList from "@/components/modules/complaint/staff-complaint-list";

export default function DepartmentComplaintsPage() {
  // useSearchParams (used inside the list) needs a Suspense boundary.
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-muted-foreground">
          Loading complaints...
        </div>
      }
    >
      <StaffComplaintList mode="department" />
    </Suspense>
  );
}
