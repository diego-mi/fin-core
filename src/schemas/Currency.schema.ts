import { z } from "zod";

export const CurrencySchema = z.object({

});

export type Currency = z.infer<typeof CurrencySchema>;
