import apiClient from "@/lib/apiClient";
import type { ApiResponse } from "@/types/api.type";
import type {
  Complaint,
  ComplaintPriority,
  ComplaintStatus,
} from "@/types/complaints.type";

export type StaffComplaintParams = {
  status?: ComplaintStatus;
  priority?: ComplaintPriority;
  page?: number;
  limit?: number;
};

// Complaints assigned to the logged-in staff member.
export function getAssignedComplaints(params?: StaffComplaintParams) {
  return apiClient<ApiResponse<Complaint[]>>("/complaints/assigned", {
    query: params,
  });
}

// Unassigned complaints in the logged-in staff member's own department.
export function getDepartmentComplaints(params?: StaffComplaintParams) {
  return apiClient<ApiResponse<Complaint[]>>("/complaints/department", {
    query: params,
  });
}

// ASSIGNED (or DISPUTED, to resume) -> IN_PROGRESS
export function startComplaint(id: string) {
  return apiClient(`/complaints/${id}/start`, { method: "PATCH" });
}

// IN_PROGRESS -> RESOLVED. The API requires a resolution note.
export function resolveComplaint({ id, note }: { id: string; note: string }) {
  return apiClient(`/complaints/${id}/resolve`, {
    method: "PATCH",
    body: { resolutionProof: { note } },
  });
}
