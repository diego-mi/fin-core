import { z } from "zod";

export const BudgetCalculationMethodSchema = z.object({

});

export type BudgetCalculationMethod = z.infer<typeof BudgetCalculationMethodSchema>;
