import { describe, it, expect } from "vitest";
import { RecurringTransactionsService } from "../src/services/implementations/RecurringTransactionsService";

describe("RecurringTransactions service smoke test", () => {
  it("should load the service class", () => {
    expect(RecurringTransactionsService).toBeDefined();
  });
});
