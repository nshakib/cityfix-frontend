import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import {
  getAssignedComplaints,
  getDepartmentComplaints,
  resolveComplaint,
  type StaffComplaintParams,
  startComplaint,
} from "@/api/staff.api";

export type StaffComplaintMode = "assigned" | "department";

// Query keys start with "complaints" so invalidating ["complaints"] refreshes every list.
export function useStaffComplaints(
  mode: StaffComplaintMode,
  params?: StaffComplaintParams,
) {
  return useQuery({
    queryKey: ["complaints", mode, params],
    queryFn: () =>
      mode === "assigned"
        ? getAssignedComplaints(params)
        : getDepartmentComplaints(params),
    placeholderData: keepPreviousData, // keeps the table visible while the next page loads
  });
}

export function useStartComplaint() {
  return useMutation({
    mutationFn: startComplaint,
  });
}

export function useResolveComplaint() {
  return useMutation({
    mutationFn: resolveComplaint,
  });
}
