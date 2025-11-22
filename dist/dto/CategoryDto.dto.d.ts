import type { CategoryTagDto } from "./CategoryTagDto.dto";
export type CategoryDto = {
    id?: string;
    name?: string;
    description?: string;
    color?: string;
    icon?: string;
    projectId?: string;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    tags?: CategoryTagDto[];
};
//# sourceMappingURL=CategoryDto.dto.d.ts.map