import { describe, it, expect } from "vitest";
import { TransactionTypesService } from "../src/services/implementations/TransactionTypesService";

describe("TransactionTypes service smoke test", () => {
  it("should load the service class", () => {
    expect(TransactionTypesService).toBeDefined();
  });
});
