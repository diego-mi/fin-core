import { describe, it, expect } from "vitest";
import { InstallmentsService } from "../src/services/implementations/InstallmentsService";

describe("Installments service smoke test", () => {
  it("should load the service class", () => {
    expect(InstallmentsService).toBeDefined();
  });
});
