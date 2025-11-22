import { z } from "zod";
export const InstallmentSimulationItemSchema = z.object({
    "number": z.number().optional(),
    "dueDate": z.string().optional(),
    "principalAmount": z.number().optional(),
    "interestAmount": z.number().optional(),
    "totalAmount": z.number().optional(),
    "remainingBalance": z.number().optional()
});
//# sourceMappingURL=InstallmentSimulationItem.schema.js.map