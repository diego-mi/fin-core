import { describe, it, expect } from "vitest";
import { ApiService } from "../src/services/implementations/ApiService";

describe("Api service smoke test", () => {
  it("should load the service class", () => {
    expect(ApiService).toBeDefined();
  });
});
