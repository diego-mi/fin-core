import { z } from "zod";
import { TransactionTypeDtoSchema } from "./TransactionTypeDto.schema";

export const GetTransactionTypesResultSchema = z.object({
  "transactionTypes": z.array(TransactionTypeDtoSchema).nullable().optional(),
  "totalCount": z.number().optional(),
  "page": z.number().optional(),
  "pageSize": z.number().optional(),
  "totalPages": z.number().optional()
});

export type GetTransactionTypesResult = z.infer<typeof GetTransactionTypesResultSchema>;
