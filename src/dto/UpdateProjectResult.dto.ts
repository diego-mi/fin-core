import type { Currency } from "./Currency.dto";

export type UpdateProjectResult = {
  projectId?: string;
  name?: string;
  description?: string;
  currency?: Currency;
  updatedAt?: string;
};
