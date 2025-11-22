import { describe, it, expect } from "vitest";
import { CategoriesService } from "../src/services/implementations/CategoriesService";

describe("Categories service smoke test", () => {
  it("should load the service class", () => {
    expect(CategoriesService).toBeDefined();
  });
});
