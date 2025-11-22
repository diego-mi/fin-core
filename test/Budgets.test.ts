import { describe, it, expect } from "vitest";
import { BudgetsService } from "../src/services/implementations/BudgetsService";

describe("Budgets service smoke test", () => {
  it("should load the service class", () => {
    expect(BudgetsService).toBeDefined();
  });
});
