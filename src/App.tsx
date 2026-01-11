import { useEffect, useState, useMemo } from 'react';
import {
  Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress, Chip
} from '@mui/material';
import type { Employee, FilterCondition } from './types';
import { fetchEmployees } from './data';
import { applyFilters } from './utils/filterLogic';
import { FilterBuilder } from './components/FilterBuilder';

function App() {
  const [data, setData] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterCondition[]>([]);

  useEffect(() => {
    fetchEmployees().then((response) => {
      setData(response as Employee[]);
      setLoading(false);
    });
  }, []);

  // Performance Optimization: Only re-calculate when filters or data change
  const filteredData = useMemo(() => {
    return applyFilters(data, filters);
  }, [data, filters]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Employee Directory
      </Typography>

      <FilterBuilder filters={filters} setFilters={setFilters} />

      <Box sx={{ mb: 2, display: 'flex', gap: 2 }}>
        <Chip label={`Total: ${data.length}`} variant="outlined" />
        <Chip label={`Showing: ${filteredData.length}`} color="primary" />
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: '#eee' }}>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Salary</TableCell>
              <TableCell>Joining Date</TableCell>
              <TableCell>Skills</TableCell>
              <TableCell>Location</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  <Typography color="text.secondary">No results found matching your filters.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.role}</TableCell>
                  <TableCell>{row.department}</TableCell>
                  <TableCell>${row.salary.toLocaleString()}</TableCell>
                  <TableCell>{row.joinDate}</TableCell>
                  <TableCell>{row.skills.skill}
                    {/* {row.skills.slice(0, 2).map(skill => (
                      <Chip key={skill.id} label={skill.skill} size="small" sx={{ mr: 0.5 }} />
                    ))}
                    {row.skills.length > 2 && `+${row.skills.length - 2}`} */}
                  </TableCell>
                  <TableCell>{row.address.city}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

import { Box } from '@mui/material'; // Added missing import
export default App;