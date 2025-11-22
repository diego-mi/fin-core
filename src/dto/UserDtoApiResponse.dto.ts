import type { UserDto } from "./UserDto.dto";

export type UserDtoApiResponse = {
  success?: boolean;
  data?: UserDto;
  notifications?: any;
};
