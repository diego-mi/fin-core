import { z } from "zod";

export const InstallmentCalculationMethodSchema = z.object({

});

export type InstallmentCalculationMethod = z.infer<typeof InstallmentCalculationMethodSchema>;
