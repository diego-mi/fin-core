import { describe, it, expect } from "vitest";
import { TransactionsService } from "../src/services/implementations/TransactionsService";

describe("Transactions service smoke test", () => {
  it("should load the service class", () => {
    expect(TransactionsService).toBeDefined();
  });
});
