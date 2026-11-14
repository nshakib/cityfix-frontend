"use client";

import { useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  type StaffComplaintMode,
  useResolveComplaint,
  useStaffComplaints,
  useStartComplaint,
} from "@/hooks/staff.hooks";
import { getErrorMessage } from "@/lib/error";
import {
  type Complaint,
  type ComplaintPriority,
  type ComplaintStatus,
  complaintPriorities,
} from "@/types/complaints.type";

const PAGE_SIZE = 10;
const MIN_NOTE = 5;
const MAX_NOTE = 1000;

// Statuses a complaint can have in each list. The API already limits what it returns.
const statusOptions: Record<StaffComplaintMode, ComplaintStatus[]> = {
  assigned: ["ASSIGNED", "IN_PROGRESS", "RESOLVED", "DISPUTED", "CLOSED"],
  department: ["SUBMITTED", "ACKNOWLEDGED"],
};

const copy: Record<
  StaffComplaintMode,
  { title: string; description: string; empty: string }
> = {
  assigned: {
    title: "Assigned to me",
    description:
      "Complaints an admin assigned to you. Start work, then resolve with a note.",
    empty: "Nothing is assigned to you right now.",
  },
  department: {
    title: "Department queue",
    description:
      "Complaints in your department that are still waiting for a staff member. These are read-only.",
    empty: "No unassigned complaints in your department.",
  },
};

// "IN_PROGRESS" -> "In progress"
const label = (value: string) => {
  const text = value.replace(/_/g, " ").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const selectClass =
  "h-9 rounded-md border border-input bg-background px-3 text-sm";

function ResolvePanel({
  complaint,
  onDone,
}: {
  complaint: Complaint;
  onDone: () => void;
}) {
  const queryClient = useQueryClient();
  const { mutate: resolve, isPending } = useResolveComplaint();
  const [note, setNote] = useState("");

  const trimmed = note.trim();
  const isValid = trimmed.length >= MIN_NOTE && trimmed.length <= MAX_NOTE;

  const onResolve = () => {
    resolve(
      { id: complaint.id, note: trimmed },
      {
        onSuccess: () => {
          toast.success("Complaint marked as resolved");
          queryClient.invalidateQueries({ queryKey: ["complaints"] });
          onDone();
        },
        onError: (err) =>
          toast.error(
            getErrorMessage(
              err,
              "Could not resolve this complaint. Please try again.",
            ),
          ),
      },
    );
  };

  return (
    <section
      aria-label="Resolve complaint"
      className="flex flex-col gap-4 rounded-lg border p-4 sm:max-w-md"
    >
      <div>
        <h2 className="font-medium">Resolve complaint</h2>
        <p className="text-sm text-muted-foreground">
          {complaint.title} · {complaint.location}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="resolution-note">What was done?</Label>
        <textarea
          id="resolution-note"
          rows={4}
          maxLength={MAX_NOTE}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Describe the fix so the citizen can confirm it."
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
        />
        <p className="text-xs text-muted-foreground">
          At least {MIN_NOTE} characters · {trimmed.length}/{MAX_NOTE}
        </p>
      </div>

      <div className="flex gap-2">
        <Button onClick={onResolve} disabled={!isValid || isPending}>
          {isPending ? "Saving..." : "Mark as resolved"}
        </Button>
        <Button variant="outline" onClick={onDone} disabled={isPending}>
          Cancel
        </Button>
      </div>
    </section>
  );
}

export default function StaffComplaintList({
  mode,
}: {
  mode: StaffComplaintMode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const [resolving, setResolving] = useState<Complaint | null>(null);
  const {
    mutate: start,
    isPending: isStarting,
    variables: startingId,
  } = useStartComplaint();

  const isAssigned = mode === "assigned";
  const statuses = statusOptions[mode];

  // Filters live in the URL so reloads and shared links keep them.
  const rawStatus = searchParams.get("status");
  const rawPriority = searchParams.get("priority");
  const status = statuses.includes(rawStatus as ComplaintStatus)
    ? (rawStatus as ComplaintStatus)
    : undefined;
  const priority = complaintPriorities.includes(
    rawPriority as ComplaintPriority,
  )
    ? (rawPriority as ComplaintPriority)
    : undefined;
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const { data, isPending, isError, isFetching } = useStaffComplaints(mode, {
    status,
    priority,
    page,
    limit: PAGE_SIZE,
  });

  const complaints = data?.data ?? [];
  const meta = data?.meta;
  const hasFilters = !!status || !!priority;

  const updateParams = (changes: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    const query = next.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  const handleStart = (complaint: Complaint) => {
    start(complaint.id, {
      onSuccess: () => {
        toast.success("Work started");
        queryClient.invalidateQueries({ queryKey: ["complaints"] });
      },
      onError: (err) =>
        toast.error(
          getErrorMessage(
            err,
            "Could not start this complaint. Please try again.",
          ),
        ),
    });
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <header>
        <h1 className="text-xl font-semibold">{copy[mode].title}</h1>
        <p className="text-sm text-muted-foreground">
          {copy[mode].description}
        </p>
      </header>

      {resolving && (
        <ResolvePanel
          key={resolving.id}
          complaint={resolving}
          onDone={() => setResolving(null)}
        />
      )}

      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="status-filter">Status</Label>
          <select
            id="status-filter"
            className={selectClass}
            value={status ?? ""}
            onChange={(e) =>
              updateParams({
                status: e.target.value || undefined,
                page: undefined,
              })
            }
          >
            <option value="">All statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {label(s)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="priority-filter">Priority</Label>
          <select
            id="priority-filter"
            className={selectClass}
            value={priority ?? ""}
            onChange={(e) =>
              updateParams({
                priority: e.target.value || undefined,
                page: undefined,
              })
            }
          >
            <option value="">All priorities</option>
            {complaintPriorities.map((p) => (
              <option key={p} value={p}>
                {label(p)}
              </option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <Button
            variant="ghost"
            onClick={() =>
              updateParams({
                status: undefined,
                priority: undefined,
                page: undefined,
              })
            }
          >
            Clear filters
          </Button>
        )}
      </div>

      {isPending && (
        <p className="text-sm text-muted-foreground">Loading complaints...</p>
      )}
      {isError && (
        <p className="text-sm text-destructive">
          Could not load complaints. Refresh to try again.
        </p>
      )}

      {!isPending && !isError && complaints.length === 0 && (
        <p className="text-sm text-muted-foreground">
          {hasFilters ? "No complaints match these filters." : copy[mode].empty}
        </p>
      )}

      {complaints.length > 0 && (
        <div
          className={`overflow-x-auto rounded-lg border transition-opacity ${
            isFetching ? "opacity-60" : ""
          }`}
        >
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Complaint</th>
                <th className="px-4 py-3 font-medium">Category</th>
                {isAssigned && (
                  <th className="px-4 py-3 font-medium">Citizen</th>
                )}
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Submitted</th>
                {isAssigned && (
                  <th className="px-4 py-3 text-right font-medium">Action</th>
                )}
              </tr>
            </thead>
            <tbody>
              {complaints.map((complaint) => {
                const isStartingThis =
                  isStarting && startingId === complaint.id;
                return (
                  <tr
                    key={complaint.id}
                    className="border-b align-top last:border-b-0"
                  >
                    <td className="max-w-xs px-4 py-3">
                      <p className="font-medium">{complaint.title}</p>
                      <p className="text-muted-foreground">
                        {complaint.location}
                      </p>
                      <p className="mt-1 line-clamp-2 text-muted-foreground">
                        {complaint.description}
                      </p>
                      {complaint.status === "DISPUTED" && (
                        <p className="mt-1 text-xs text-destructive">
                          The citizen disputed the resolution. Resume work to
                          fix it.
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p>{complaint.category.name}</p>
                      <p className="text-muted-foreground">
                        {complaint.department.name}
                      </p>
                    </td>
                    {isAssigned && (
                      <td className="px-4 py-3">
                        <p>{complaint.citizen.name}</p>
                        {complaint.citizen.citizen?.contactNumber && (
                          <p className="text-muted-foreground">
                            {complaint.citizen.citizen.contactNumber}
                          </p>
                        )}
                      </td>
                    )}
                    <td
                      className={`px-4 py-3 ${
                        complaint.priority === "URGENT"
                          ? "font-medium text-destructive"
                          : ""
                      }`}
                    >
                      {label(complaint.priority)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full border px-2 py-0.5 text-xs">
                        {label(complaint.status)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {new Date(complaint.submittedAt).toLocaleDateString()}
                    </td>
                    {isAssigned && (
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        {(complaint.status === "ASSIGNED" ||
                          complaint.status === "DISPUTED") && (
                          <Button
                            size="sm"
                            disabled={isStartingThis}
                            onClick={() => handleStart(complaint)}
                          >
                            {isStartingThis
                              ? "Starting..."
                              : complaint.status === "DISPUTED"
                                ? "Resume work"
                                : "Start work"}
                          </Button>
                        )}
                        {complaint.status === "IN_PROGRESS" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setResolving(complaint)}
                          >
                            Resolve
                          </Button>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {meta && meta.total > 0 && (
        <div className="flex items-center justify-between gap-4 text-sm">
          <p className="text-muted-foreground">
            Page {meta.page} of {Math.max(meta.totalPages, 1)} · {meta.total}{" "}
            {meta.total === 1 ? "complaint" : "complaints"}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => updateParams({ page: String(page - 1) })}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= meta.totalPages}
              onClick={() => updateParams({ page: String(page + 1) })}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
