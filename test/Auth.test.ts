import { describe, it, expect } from "vitest";
import { AuthService } from "../src/services/implementations/AuthService";

describe("Auth service smoke test", () => {
  it("should load the service class", () => {
    expect(AuthService).toBeDefined();
  });
});
