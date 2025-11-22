import type { BankAccountDto } from "./BankAccountDto.dto";

export type BankAccountDtoApiResponse = {
  success?: boolean;
  data?: BankAccountDto;
  notifications?: any;
};
