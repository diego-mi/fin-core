export type RecurringTransactionDto = {
    id?: string;
    description?: string;
    amount?: number;
    currency?: string;
    projectId?: string;
    transactionTypeId?: string;
    bankAccountId?: string;
    categoryId?: string;
    frequency?: string;
    startDate?: string;
    endDate?: string;
    nextOccurrenceDate?: string;
    isMandatory?: boolean;
    mandatoryReason?: string;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
};
//# sourceMappingURL=RecurringTransactionDto.dto.d.ts.map