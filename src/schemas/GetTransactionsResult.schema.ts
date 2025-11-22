import { z } from "zod";
import { TransactionDtoSchema } from "./TransactionDto.schema";

export const GetTransactionsResultSchema = z.object({
  "transactions": z.array(TransactionDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional(),
  "totalPages": z.number().optional()
});

export type GetTransactionsResult = z.infer<typeof GetTransactionsResultSchema>;
