import { z } from "zod";

export const TransactionStatusSchema = z.object({

});

export type TransactionStatus = z.infer<typeof TransactionStatusSchema>;
