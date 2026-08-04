'use client';

import { Box, Chip, IconButton, Stack, Typography } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Student } from '../services/studentApi';

type StudentTableProps = {
  rows: Student[];
  loading: boolean;
  emptyMessage: string;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
};

export function StudentTable({ rows, loading, emptyMessage, onEdit, onDelete }: StudentTableProps) {
  const columns: GridColDef<Student>[] = [
    { field: 'studentId', headerName: 'Student ID', flex: 1, minWidth: 130 },
    { field: 'firstName', headerName: 'First Name', flex: 1, minWidth: 120 },
    { field: 'lastName', headerName: 'Last Name', flex: 1, minWidth: 120 },
    { field: 'email', headerName: 'Email', flex: 1.3, minWidth: 200 },
    { field: 'department', headerName: 'Department', flex: 1, minWidth: 140 },
    { field: 'year', headerName: 'Year', flex: 0.6, minWidth: 90 },
    {
      field: 'status',
      headerName: 'Status',
      flex: 0.8,
      minWidth: 120,
      renderCell: ({ value }) => <Chip size="small" label={String(value)} color={value === 'active' ? 'success' : value === 'graduated' ? 'primary' : value === 'suspended' ? 'warning' : 'default'} variant="outlined" />
    },
    {
      field: 'dateOfBirth',
      headerName: 'Date of Birth',
      flex: 1,
      minWidth: 140,
      valueFormatter: ({ value }) => {
        if (!value) return '';
        const parsed = new Date(String(value));
        return Number.isNaN(parsed.getTime()) ? String(value) : parsed.toLocaleDateString();
      }
    },
    {
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      filterable: false,
      width: 120,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" onClick={() => onEdit(row)} aria-label="edit student">
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete(row)} aria-label="delete student">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      )
    }
  ];

  return (
    <Box sx={{ height: 720, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        getRowId={(row) => row._id}
        disableRowSelectionOnClick
        pageSizeOptions={[10, 25, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
        slots={{
          noRowsOverlay: () => (
            <Stack alignItems="center" justifyContent="center" sx={{ height: '100%' }} spacing={1}>
              <Typography variant="h6">{emptyMessage}</Typography>
            </Stack>
          )
        }}
        sx={{
          border: 'none',
          backgroundColor: 'rgba(255,255,255,0.9)',
          borderRadius: 4,
          boxShadow: '0 18px 48px rgba(15, 23, 42, 0.08)',
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: 'rgba(57, 73, 171, 0.06)',
            borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
            fontWeight: 700
          },
          '& .MuiDataGrid-cell': {
            borderBottom: '1px solid rgba(15, 23, 42, 0.06)'
          }
        }}
      />
    </Box>
  );
}
