import { Suspense } from "react";
import IssueFineForm from "@/components/modules/fine/issue-fine-form";

export default function IssueFinePage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-muted-foreground">Loading...</div>
      }
    >
      <IssueFineForm />
    </Suspense>
  );
}
