import type { Employee, FilterCondition } from '../types';

const getNestedValue = (obj: any, path: string) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

export const applyFilters = (data: Employee[], filters: FilterCondition[]): Employee[] => {
    if (filters.length === 0) return data;

    return data.filter((item) => {
        // AND Logic: All filters must pass
        return filters.every((filter) => {
            const itemValue = getNestedValue(item, filter.fieldId);

            // Handle null/undefined values
            if (itemValue === undefined || itemValue === null) return false;

            switch (filter.operator) {
                // Text Operators
                case 'equals': return String(itemValue).toLowerCase() === String(filter.value).toLowerCase();
                case 'contains': return String(itemValue).toLowerCase().includes(String(filter.value).toLowerCase());
                case 'startsWith': return String(itemValue).toLowerCase().startsWith(String(filter.value).toLowerCase());
                case 'endsWith': return String(itemValue).toLowerCase().endsWith(String(filter.value).toLowerCase());
                case 'doesNotContain': return !String(itemValue).toLowerCase().includes(String(filter.value).toLowerCase());

                // Number Operators
                case 'gt': return Number(itemValue) > Number(filter.value);
                case 'lt': return Number(itemValue) < Number(filter.value);
                case 'gte': return Number(itemValue) >= Number(filter.value);
                case 'lte': return Number(itemValue) <= Number(filter.value);

                // Boolean & Single Select
                case 'is': return itemValue === filter.value;
                case 'isNot': return itemValue !== filter.value;

                // Multi-Select (Arrays)
                case 'in':

                    if (Array.isArray(itemValue)) {
                        return itemValue.some(val => (filter.value as string[]).includes(val));
                    }
                    return (filter.value as string[]).includes(String(itemValue));

                case 'notIn':
                    if (Array.isArray(itemValue)) {
                        return !itemValue.some(val => (filter.value as string[]).includes(val));
                    }
                    return !(filter.value as string[]).includes(String(itemValue));

                // Ranges (Date & Amount)
                case 'between':
                    if (!filter.value || !filter.value.min || !filter.value.max) return true;
                    return itemValue >= filter.value.min && itemValue <= filter.value.max;

                default: return true;
            }
        });
    });
};