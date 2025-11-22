import { z } from "zod";

export const InterestRateTypeSchema = z.object({

});

export type InterestRateType = z.infer<typeof InterestRateTypeSchema>;
