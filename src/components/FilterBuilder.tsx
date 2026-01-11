import React from 'react';
import {
    Box, Button, IconButton, Paper, MenuItem, Select, TextField, Switch, FormControlLabel, Chip, OutlinedInput, Stack
} from '@mui/material';
import { Trash2, Plus } from 'lucide-react';
import type { FilterCondition } from '../types';
import { FIELD_DEFINITIONS, OPERATORS } from '../config';
import './FilterBuilder.css';

interface FilterBuilderProps {
    filters: FilterCondition[];
    setFilters: React.Dispatch<React.SetStateAction<FilterCondition[]>>;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({ filters, setFilters }) => {

    const addFilter = () => {
        const newFilter: FilterCondition = {
            id: crypto.randomUUID(),
            fieldId: FIELD_DEFINITIONS[0].id,
            operator: OPERATORS[FIELD_DEFINITIONS[0].type][0].value,
            value: ''
        };
        setFilters([...filters, newFilter]);
    };
    
    const removeFilter = (id: string) => {
        setFilters(filters.filter(f => f.id !== id));
    };

    const updateFilter = (id: string, key: keyof FilterCondition, val: any) => {
        setFilters(filters.map(f => {
            if (f.id === id) {

                if (key === 'fieldId') {
                    const field = FIELD_DEFINITIONS.find(d => d.id === val);
                    return {
                        ...f,
                        [key]: val,
                        operator: field ? OPERATORS[field.type][0].value : '',
                        value: ''
                    };
                }
                return { ...f, [key]: val };
            }
            return f;
        }));
    };

    return (
        <Paper sx={{ p: 3, mb: 3, backgroundColor: '#f8f9fa' }} elevation={0} variant="outlined">
            <Stack spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className='sub-heading'>Filter Data</div>
                    <Button startIcon={<Plus size={18} />} variant="contained" onClick={addFilter}>
                        Add Filter
                    </Button>
                </div>

                {filters.length === 0 && (<p className='body'>No filters applied</p>)}

                {filters.map((filter) => {
                    const fieldDef = FIELD_DEFINITIONS.find(f => f.id === filter.fieldId);
                    if (!fieldDef) return null;

                    return (
                        <Box key={filter.id} sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>

                            {/* 1. Select Field */}
                            <Select
                                size="small"
                                value={filter.fieldId}
                                onChange={(e) => updateFilter(filter.id, 'fieldId', e.target.value)}
                                sx={{ minWidth: 150, bgcolor: 'background.paper' }}
                            >
                                {FIELD_DEFINITIONS.map(field => (
                                    <MenuItem key={field.id} value={field.id}>{field.label}</MenuItem>
                                ))}
                            </Select>

                            {/* 2. Select Operator */}
                            <Select
                                size="small"
                                value={filter.operator}
                                onChange={(e) => updateFilter(filter.id, 'operator', e.target.value)}
                                sx={{ minWidth: 150, bgcolor: 'background.paper' }}
                            >
                                {OPERATORS[fieldDef.type].map(op => (
                                    <MenuItem key={op.value} value={op.value}>{op.label}</MenuItem>
                                ))}
                            </Select>

                            {/* 3. Dynamic Input */}
                            <Box sx={{ flexGrow: 1, minWidth: 200 }}>
                                <ValueInput
                                    type={fieldDef.type}
                                    operator={filter.operator}
                                    value={filter.value}
                                    options={fieldDef.options}
                                    onChange={(val:any) => updateFilter(filter.id, 'value', val)}
                                />
                            </Box>

                            <IconButton color="error" onClick={() => removeFilter(filter.id)}>
                                <Trash2 size={18} />
                            </IconButton>
                        </Box>
                    );
                })}
            </Stack>
        </Paper>
    );
};

// Sub-component for rendering specific inputs
const ValueInput = ({ type, operator, value, onChange, options }: any) => {

    if (operator === 'between') {
        return (
            <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                    size="small"
                    type={type === 'date' ? 'date' : 'number'}
                    placeholder="Min"
                    value={value?.min || ''}
                    onChange={(e) => onChange({ ...value, min: e.target.value })}
                    fullWidth
                />
                <TextField
                    size="small"
                    type={type === 'date' ? 'date' : 'number'}
                    placeholder="Max"
                    value={value?.max || ''}
                    onChange={(e) => onChange({ ...value, max: e.target.value })}
                    fullWidth
                />
            </Box>
        );
    }

    if (type === 'boolean') {
        return (
            <FormControlLabel
                control={<Switch checked={!!value} onChange={(e) => onChange(e.target.checked)} />}
                label={value ? "True" : "False"}
            />
        );
    }

    if (type === 'multiSelect') {
        return (
            <Select
                multiple
                size="small"
                value={Array.isArray(value) ? value : []}
                onChange={(e) => onChange(e.target.value)}
                input={<OutlinedInput />}
                renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {(selected as string[]).map((val) => <Chip key={val} label={val} size="small" />)}
                    </Box>
                )}
                fullWidth
                sx={{ bgcolor: 'background.paper' }}
            >
                {options?.map((opt: string) => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                ))}
            </Select>
        );
    }

    if (type === 'singleSelect') {
        return (
            <Select
                size="small"
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                fullWidth
                sx={{ bgcolor: 'background.paper' }}
            >
                {options?.map((opt: string) => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                ))}
            </Select>
        );
    }

    // Default Text/Number Input
    return (
        <TextField
            size="small"
            type={type === 'number' ? 'number' : 'text'}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            fullWidth
            placeholder="Value..."
            sx={{ bgcolor: 'background.paper' }}
        />
    );
};