import { describe, it, expect } from "vitest";
import { ImportsService } from "../src/services/implementations/ImportsService";

describe("Imports service smoke test", () => {
  it("should load the service class", () => {
    expect(ImportsService).toBeDefined();
  });
});
