import { z } from "zod";

export const ImportStatusSchema = z.object({

});

export type ImportStatus = z.infer<typeof ImportStatusSchema>;
