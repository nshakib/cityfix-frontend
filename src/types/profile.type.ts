import type { profileSchema } from "@/validation";
import type z from "zod";

export type ProfileSchemaType = z.infer<typeof profileSchema>;
