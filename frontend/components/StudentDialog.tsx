'use client';

import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from '@mui/material';
import { type ChangeEvent, useEffect, useMemo, useState } from 'react';
import type { Student, StudentInput, StudentStatus } from '../services/studentApi';

const statusOptions: StudentStatus[] = ['active', 'inactive', 'graduated', 'suspended'];

type FieldErrors = Partial<Record<keyof StudentInput, string>>;

type StudentDialogProps = {
  open: boolean;
  student: Student | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (data: StudentInput) => void;
};

const emptyForm: StudentInput = {
  firstName: '',
  lastName: '',
  email: '',
  studentId: '',
  dateOfBirth: '',
  department: '',
  year: 1,
  status: 'active'
};

export function StudentDialog({ open, student, submitting, onClose, onSubmit }: StudentDialogProps) {
  const [form, setForm] = useState<StudentInput>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (!open) {
      return;
    }

    setForm(
      student
        ? {
            firstName: student.firstName,
            lastName: student.lastName,
            email: student.email,
            studentId: student.studentId,
            dateOfBirth: student.dateOfBirth ? new Date(student.dateOfBirth).toISOString().slice(0, 10) : '',
            department: student.department,
            year: student.year,
            status: student.status
          }
        : emptyForm
    );
    setErrors({});
  }, [open, student]);

  const title = useMemo(() => (student ? 'Edit Student' : 'Add Student'), [student]);

  const handleChange = (field: keyof StudentInput) => (event: ChangeEvent<HTMLInputElement>) => {
    const value = field === 'year' ? Number(event.target.value) : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors: FieldErrors = {};

    if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.studentId.trim()) nextErrors.studentId = 'Student ID is required.';
    if (!form.dateOfBirth) nextErrors.dateOfBirth = 'Date of birth is required.';
    if (!form.department.trim()) nextErrors.department = 'Department is required.';
    if (!Number.isInteger(form.year) || form.year < 1) nextErrors.year = 'Year must be at least 1.';
    if (!form.status) nextErrors.status = 'Status is required.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) {
      return;
    }

    onSubmit({
      ...form,
      email: form.email.trim(),
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      studentId: form.studentId.trim(),
      department: form.department.trim()
    });
  };

  return (
    <Dialog open={open} onClose={submitting ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent sx={{ pt: 1 }}>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }}>
            <Box>
              <TextField fullWidth label="First Name" value={form.firstName} onChange={handleChange('firstName')} error={Boolean(errors.firstName)} helperText={errors.firstName} disabled={submitting} />
            </Box>
            <Box>
              <TextField fullWidth label="Last Name" value={form.lastName} onChange={handleChange('lastName')} error={Boolean(errors.lastName)} helperText={errors.lastName} disabled={submitting} />
            </Box>
            <Box>
              <TextField fullWidth label="Email" type="email" value={form.email} onChange={handleChange('email')} error={Boolean(errors.email)} helperText={errors.email} disabled={submitting} />
            </Box>
            <Box>
              <TextField fullWidth label="Student ID" value={form.studentId} onChange={handleChange('studentId')} error={Boolean(errors.studentId)} helperText={errors.studentId} disabled={submitting} />
            </Box>
            <Box>
              <TextField fullWidth label="Date of Birth" type="date" value={form.dateOfBirth} onChange={handleChange('dateOfBirth')} error={Boolean(errors.dateOfBirth)} helperText={errors.dateOfBirth} disabled={submitting} InputLabelProps={{ shrink: true }} />
            </Box>
            <Box>
              <TextField fullWidth label="Year" type="number" value={form.year} onChange={handleChange('year')} error={Boolean(errors.year)} helperText={errors.year} disabled={submitting} inputProps={{ min: 1 }} />
            </Box>
            <Box>
              <TextField fullWidth label="Department" value={form.department} onChange={handleChange('department')} error={Boolean(errors.department)} helperText={errors.department} disabled={submitting} />
            </Box>
            <Box>
              <TextField select fullWidth label="Status" value={form.status} onChange={handleChange('status')} error={Boolean(errors.status)} helperText={errors.status} disabled={submitting}>
                {statusOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} variant="outlined" disabled={submitting}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={submitting}>
          {student ? 'Update Student' : 'Create Student'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
