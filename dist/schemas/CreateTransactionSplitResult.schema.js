import { z } from "zod";
import { TransactionSplitItemResultSchema } from "./TransactionSplitItemResult.schema";
export const CreateTransactionSplitResultSchema = z.object({
    "transactionId": z.string().optional(),
    "splits": z.array(TransactionSplitItemResultSchema).nullable().optional()
});
//# sourceMappingURL=CreateTransactionSplitResult.schema.js.map