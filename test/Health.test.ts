import { describe, it, expect } from "vitest";
import { HealthService } from "../src/services/implementations/HealthService";

describe("Health service smoke test", () => {
  it("should load the service class", () => {
    expect(HealthService).toBeDefined();
  });
});
