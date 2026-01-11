export interface Address {
  city: string;
  state: string;
}

export interface Skill {
  id: string;
  skill: string;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string; // ISO string YYYY-MM-DD
  isActive: boolean;
  skills: Skill;
  address: Address;
  projects: number;
  lastReview: string;
  performanceRating: number;
  [key: string]: any; // Allow index signature for dynamic access
}

export type FieldType = 'text' | 'number' | 'date' | 'amount' | 'singleSelect' | 'multiSelect' | 'boolean';

export interface FilterOperator {
  label: string;
  value: string;
}

export interface FieldDefinition {
  id: string; // key path (e.g., 'address.city')
  label: string;
  type: FieldType;
  options?: string[]; // For select types
}

export interface FilterCondition {
  id: string;
  fieldId: string;
  operator: string;
  value: any;
}