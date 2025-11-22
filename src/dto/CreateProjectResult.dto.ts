import type { Currency } from "./Currency.dto";

export type CreateProjectResult = {
  projectId?: string;
  name?: string;
  description?: string;
  currency?: Currency;
  createdAt?: string;
};
