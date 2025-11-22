import { describe, it, expect } from "vitest";
import { ProjectsService } from "../src/services/implementations/ProjectsService";

describe("Projects service smoke test", () => {
  it("should load the service class", () => {
    expect(ProjectsService).toBeDefined();
  });
});
