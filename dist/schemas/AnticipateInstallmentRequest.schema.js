import { z } from "zod";
export const AnticipateInstallmentRequestSchema = z.object({
    "anticipatedInstallmentNumbers": z.array(z.number()).nullable().optional(),
    "recalculateInterest": z.boolean().optional()
});
//# sourceMappingURL=AnticipateInstallmentRequest.schema.js.map