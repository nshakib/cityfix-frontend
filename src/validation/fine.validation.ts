import { z } from "zod";

// Mirrors disputeFineSchema on the backend (body part).
export const disputeSchema = z.object({
  reason: z.string().trim().min(20, "Please explain in at least 20 characters"),
});

export type DisputeSchemaType = z.infer<typeof disputeSchema>;

export const issueFineSchema = z
  .object({
    mode: z.enum(["complaint", "guest"]),
    complaintId: z.string(),
    guestName: z.string().trim(),
    guestContact: z.string().trim(),
    category: z.string().min(1, "Select a category"),
    amount: z
      .string()
      .refine((value) => Number(value) > 0, "Amount must be greater than zero"),
    reason: z.string().trim().min(10, "Reason must be at least 10 characters"),
  })
  .superRefine((data, ctx) => {
    if (data.mode === "complaint" && !data.complaintId) {
      ctx.addIssue({
        code: "custom",
        path: ["complaintId"],
        message: "Select the complaint this fine relates to",
      });
    }
    if (data.mode === "guest") {
      if (data.guestName.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["guestName"],
          message: "Enter the person's name",
        });
      }
      if (data.guestContact.length < 5) {
        ctx.addIssue({
          code: "custom",
          path: ["guestContact"],
          message: "Enter an email address or phone number",
        });
      }
    }
  });

export type IssueFineSchemaType = z.infer<typeof issueFineSchema>;
