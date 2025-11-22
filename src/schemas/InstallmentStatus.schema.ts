import { z } from "zod";

export const InstallmentStatusSchema = z.object({

});

export type InstallmentStatus = z.infer<typeof InstallmentStatusSchema>;
