import { describe, it, expect } from "vitest";
import { BankAccountsService } from "../src/services/implementations/BankAccountsService";

describe("BankAccounts service smoke test", () => {
  it("should load the service class", () => {
    expect(BankAccountsService).toBeDefined();
  });
});
