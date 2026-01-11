import type { FieldDefinition, FilterOperator, FieldType } from './types';

export const OPERATORS: Record<FieldType, FilterOperator[]> = {
    text: [
        { label: 'Equals', value: 'equals' },
        { label: 'Contains', value: 'contains' },
        { label: 'Starts With', value: 'startsWith' },
        { label: 'Ends With', value: 'endsWith' },
        { label: 'Does Not Contain', value: 'doesNotContain' },
    ],
    number: [
        { label: 'Equals', value: 'equals' },
        { label: 'Greater Than', value: 'gt' },
        { label: 'Less Than', value: 'lt' },
        { label: 'Greater or Equal', value: 'gte' },
        { label: 'Less or Equal', value: 'lte' },
    ],
    amount: [
        { label: 'Between', value: 'between' },
    ],
    date: [
        { label: 'Between', value: 'between' },
    ],
    singleSelect: [
        { label: 'Is', value: 'is' },
        { label: 'Is Not', value: 'isNot' },
    ],
    multiSelect: [
        { label: 'In', value: 'in' },
        { label: 'Not In', value: 'notIn' },
    ],
    boolean: [
        { label: 'Is', value: 'is' },
    ],
};

export const FIELD_DEFINITIONS: FieldDefinition[] = [
    { id: 'name', label: 'Name', type: 'text' },
    { id: 'role', label: 'Role', type: 'text' },
    { id: 'salary', label: 'Salary', type: 'amount' },
    { id: 'projects', label: 'Projects', type: 'number' },
    { id: 'joinDate', label: 'Join Date', type: 'date' },
    { id: 'department', label: 'Department', type: 'singleSelect', options: ['Engineering', 'Sales', 'HR', 'Marketing', 'Product'] },
    { id: 'skills.skill', label: 'Skills', type: 'multiSelect', options: ['React', 'TypeScript', 'Node.js', 'Python', 'Java'] },
    { id: 'isActive', label: 'Active Status', type: 'boolean' },
    { id: 'address.city', label: 'City', type: 'text' }, // Nested field example
];