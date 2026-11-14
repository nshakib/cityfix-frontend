"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGetMe } from "@/hooks/auth.hook";
import { useGetCategories } from "@/hooks/category.hook";
import { useComplaintsForFine, useCreateFine } from "@/hooks/fine.hook";
import type { CreateFinePayload } from "@/types/fine.type";
import {
  issueFineSchema,
  type IssueFineSchemaType,
} from "@/validation/fine.validation";

const money = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
});

const errorMessage = (err: any, fallback: string) =>
  err?.data?.message ?? fallback;

const selectClass =
  "h-9 rounded-md border border-input bg-background px-3 text-sm";

function FieldError({ message }: { message?: string }) {
  return message ? <p className="text-sm text-destructive">{message}</p> : null;
}

export default function IssueFineForm() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  // Staff can link here from a complaint: /staff/fines/new?complaintId=...
  const complaintFromUrl = searchParams.get("complaintId") ?? "";

  const { data: meData, isPending: loadingMe } = useGetMe();
  const { data: categoryData, isPending: loadingCategories } =
    useGetCategories();
  const { data: complaintData, isPending: loadingComplaints } =
    useComplaintsForFine();
  const { mutate: issueFine, isPending } = useCreateFine();

  const [issued, setIssued] = useState<{
    amount: number;
    recipient: string;
  } | null>(null);

  const departmentId = meData?.data?.departmentId ?? null;

  // The backend only lets staff fine categories from their own department.
  const categories = useMemo(
    () =>
      (categoryData?.data ?? []).filter((c) => c.departmentId === departmentId),
    [categoryData, departmentId],
  );
  const complaints = useMemo(
    () =>
      (complaintData?.data ?? []).filter(
        (c) => c.departmentId === departmentId,
      ),
    [complaintData, departmentId],
  );

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<IssueFineSchemaType>({
    resolver: zodResolver(issueFineSchema),
    defaultValues: {
      mode: "complaint",
      complaintId: complaintFromUrl,
      guestName: "",
      guestContact: "",
      category: "",
      amount: "",
      reason: "",
    },
  });

  const mode = watch("mode");

  const onSubmit = (values: IssueFineSchemaType) => {
    const amount = Number(values.amount);
    let payload: CreateFinePayload;
    let recipient: string;

    if (values.mode === "complaint") {
      const complaint = complaints.find((c) => c.id === values.complaintId);
      if (!complaint) {
        toast.error("Select a valid complaint.");
        return;
      }
      payload = {
        citizenId: complaint.citizenId,
        complaintId: complaint.id,
        amount,
        reason: values.reason,
        category: values.category,
      };
      recipient = complaint.citizen.name;
    } else {
      payload = {
        guestName: values.guestName,
        guestContact: values.guestContact,
        amount,
        reason: values.reason,
        category: values.category,
      };
      recipient = values.guestName;
    }

    issueFine(payload, {
      onSuccess: () => {
        toast.success("Fine issued");
        queryClient.invalidateQueries({ queryKey: ["fines"] });
        setIssued({ amount, recipient });
        reset();
      },
      onError: (err: any) =>
        toast.error(
          errorMessage(err, "Could not issue the fine. Please try again."),
        ),
    });
  };

  if (loadingMe) {
    return <div className="p-6 text-sm text-muted-foreground">Loading...</div>;
  }

  if (!departmentId) {
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-2 p-6">
        <h1 className="text-xl font-semibold">Issue a fine</h1>
        <p className="text-sm text-muted-foreground">
          You are not assigned to a department yet, so you cannot issue fines.
          Ask an admin to add you to one.
        </p>
      </div>
    );
  }

  if (issued) {
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-4 p-6">
        <h1 className="text-xl font-semibold">Fine issued</h1>
        <p className="text-sm text-muted-foreground">
          A fine of{" "}
          <span className="font-medium text-foreground">
            {money.format(issued.amount)}
          </span>{" "}
          was issued to{" "}
          <span className="font-medium text-foreground">
            {issued.recipient}
          </span>
          .
        </p>
        <div className="flex gap-2">
          <Button onClick={() => setIssued(null)}>Issue another fine</Button>
          <Button variant="outline" asChild>
            <Link href="/staff">Back to dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 p-6">
      <header>
        <h1 className="text-xl font-semibold">Issue a fine</h1>
        <p className="text-sm text-muted-foreground">
          You can only fine for categories that belong to your department.
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium">Who is the fine for?</legend>
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" value="complaint" {...register("mode")} />
            The citizen who filed a complaint
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="radio" value="guest" {...register("mode")} />
            Someone without a CityFix account
          </label>
        </fieldset>

        {mode === "complaint" ? (
          <div className="flex flex-col gap-2">
            <Label htmlFor="complaintId">Complaint</Label>
            <select
              id="complaintId"
              aria-invalid={!!errors.complaintId}
              className={selectClass}
              {...register("complaintId")}
            >
              <option value="">
                {loadingComplaints
                  ? "Loading complaints..."
                  : "Select a complaint"}
              </option>
              {complaints.map((complaint) => (
                <option key={complaint.id} value={complaint.id}>
                  {complaint.title} · {complaint.citizen.name}
                </option>
              ))}
            </select>
            {!loadingComplaints && complaints.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No complaints in your department right now.
              </p>
            )}
            <FieldError message={errors.complaintId?.message} />
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-2">
              <Label htmlFor="guestName">Name</Label>
              <Input
                id="guestName"
                aria-invalid={!!errors.guestName}
                {...register("guestName")}
              />
              <FieldError message={errors.guestName?.message} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="guestContact">Email or phone</Label>
              <Input
                id="guestContact"
                aria-invalid={!!errors.guestContact}
                {...register("guestContact")}
              />
              <FieldError message={errors.guestContact?.message} />
            </div>
          </>
        )}

        <div className="flex flex-col gap-2">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            aria-invalid={!!errors.category}
            className={selectClass}
            {...register("category")}
          >
            <option value="">
              {loadingCategories
                ? "Loading categories..."
                : "Select a category"}
            </option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
          {!loadingCategories && categories.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Your department has no categories yet. Ask an admin to add one.
            </p>
          )}
          <FieldError message={errors.category?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="amount">Amount (BDT)</Label>
          <Input
            id="amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            aria-invalid={!!errors.amount}
            {...register("amount")}
          />
          <FieldError message={errors.amount?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="reason">Reason</Label>
          <textarea
            id="reason"
            rows={4}
            aria-invalid={!!errors.reason}
            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            {...register("reason")}
          />
          <FieldError message={errors.reason?.message} />
        </div>

        <Button
          type="submit"
          className="self-start"
          disabled={isPending || categories.length === 0}
        >
          {isPending ? "Issuing..." : "Issue fine"}
        </Button>
      </form>
    </div>
  );
}
