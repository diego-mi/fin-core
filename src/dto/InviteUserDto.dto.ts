import type { ProjectRole } from "./ProjectRole.dto";

export type InviteUserDto = {
  userEmail?: string;
  role?: ProjectRole;
};
