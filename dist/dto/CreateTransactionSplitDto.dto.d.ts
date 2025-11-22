import type { Currency } from "./Currency.dto";
import type { TransactionStatus } from "./TransactionStatus.dto";
import type { SplitItemDto } from "./SplitItemDto.dto";
export type CreateTransactionSplitDto = {
    amount?: number;
    currency?: Currency;
    date?: string;
    description?: string;
    transactionTypeId?: string;
    bankAccountId?: string;
    projectId?: string;
    status?: TransactionStatus;
    splits?: SplitItemDto[];
};
//# sourceMappingURL=CreateTransactionSplitDto.dto.d.ts.map