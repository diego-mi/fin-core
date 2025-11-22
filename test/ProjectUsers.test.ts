import { describe, it, expect } from "vitest";
import { ProjectUsersService } from "../src/services/implementations/ProjectUsersService";

describe("ProjectUsers service smoke test", () => {
  it("should load the service class", () => {
    expect(ProjectUsersService).toBeDefined();
  });
});
