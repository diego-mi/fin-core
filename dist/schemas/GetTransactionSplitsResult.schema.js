import { z } from "zod";
import { GetTransactionSplitItemResultSchema } from "./GetTransactionSplitItemResult.schema";
export const GetTransactionSplitsResultSchema = z.object({
    "transactionId": z.string().optional(),
    "splits": z.array(GetTransactionSplitItemResultSchema).nullable().optional()
});
//# sourceMappingURL=GetTransactionSplitsResult.schema.js.map