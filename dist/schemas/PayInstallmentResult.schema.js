import { z } from "zod";
export const PayInstallmentResultSchema = z.object({
    "installmentId": z.string().optional(),
    "number": z.number().optional(),
    "paidAmount": z.number().optional(),
    "paidAt": z.string().optional()
});
//# sourceMappingURL=PayInstallmentResult.schema.js.map