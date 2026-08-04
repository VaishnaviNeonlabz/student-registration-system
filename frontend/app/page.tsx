'use client';

import { useEffect, useMemo, useState } from 'react';
import { Box, Button, Card, Container, LinearProgress, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { createStudent, deleteStudent, getStudents, updateStudent, type Student, type StudentInput } from '../services/studentApi';
import { SearchBar } from '../components/SearchBar';
import { StudentTable } from '../components/StudentTable';
import { StudentDialog } from '../components/StudentDialog';
import { DeleteDialog } from '../components/DeleteDialog';
import { SnackbarAlert } from '../components/SnackbarAlert';

type SnackbarState = {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'info' | 'warning';
};

export default function Page() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [snackbar, setSnackbar] = useState<SnackbarState>({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;

    const loadStudents = async () => {
      setLoading(true);
      try {
        const data = await getStudents(debouncedSearch);
        if (active) {
          setStudents(data);
        }
      } catch (error) {
        if (active) {
          setSnackbar({ open: true, message: error instanceof Error ? error.message : 'Unable to complete the request.', severity: 'error' });
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadStudents();

    return () => {
      active = false;
    };
  }, [debouncedSearch]);

  const emptyMessage = useMemo(() => (debouncedSearch ? 'No matching students found.' : 'No students found.'), [debouncedSearch]);

  const openAddDialog = () => {
    setSelectedStudent(null);
    setDialogOpen(true);
  };

  const openEditDialog = (student: Student) => {
    setSelectedStudent(student);
    setDialogOpen(true);
  };

  const handleDialogSubmit = async (payload: StudentInput) => {
    setSubmitting(true);
    try {
      if (selectedStudent) {
        const updated = await updateStudent(selectedStudent._id, payload);
        setStudents((current) => current.map((student) => (student._id === updated._id ? updated : student)));
        setSnackbar({ open: true, message: 'Student updated successfully.', severity: 'success' });
      } else {
        const created = await createStudent(payload);
        setStudents((current) => [created, ...current]);
        setSnackbar({ open: true, message: 'Student created successfully.', severity: 'success' });
      }
      setDialogOpen(false);
    } catch (error) {
      setSnackbar({ open: true, message: error instanceof Error ? error.message : 'Unable to complete the request.', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) {
      return;
    }

    setDeleting(true);
    try {
      await deleteStudent(deleteTarget._id);
      setStudents((current) => current.filter((student) => student._id !== deleteTarget._id));
      setSnackbar({ open: true, message: 'Student deleted successfully.', severity: 'success' });
      setDeleteTarget(null);
    } catch (error) {
      setSnackbar({ open: true, message: error instanceof Error ? error.message : 'Unable to complete the request.', severity: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', py: { xs: 3, md: 6 } }}>
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <Card sx={{ p: { xs: 3, md: 4 }, position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(57,73,171,0.08), rgba(15,118,110,0.05))', pointerEvents: 'none' }} />
            <Stack spacing={3} sx={{ position: 'relative' }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 2, alignItems: 'center' }}>
                <Box>
                  <Stack spacing={1}>
                    <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 1.4 }}>
                      University Dashboard
                    </Typography>
                    <Typography variant="h3">Student Registration System</Typography>
                    <Typography variant="body1" color="text.secondary">
                      Manage student records, search instantly, and keep enrollment data accurate from a single modern dashboard.
                    </Typography>
                  </Stack>
                </Box>
                <Box>
                  <Stack spacing={1.5} alignItems={{ xs: 'stretch', md: 'flex-end' }}>
                    <SearchBar value={search} onChange={setSearch} loading={loading} />
                    <Button variant="contained" startIcon={<AddIcon />} onClick={openAddDialog} sx={{ px: 2.5, alignSelf: { xs: 'stretch', md: 'flex-end' } }}>
                      Add Student
                    </Button>
                  </Stack>
                </Box>
              </Box>
            </Stack>
          </Card>

          <Card sx={{ p: { xs: 2, md: 3 } }}>
            {loading ? <LinearProgress sx={{ mb: 2, borderRadius: 999 }} /> : null}
            <StudentTable
              rows={students}
              loading={loading}
              emptyMessage={emptyMessage}
              onEdit={openEditDialog}
              onDelete={(student) => setDeleteTarget(student)}
            />
          </Card>
        </Stack>
      </Container>

      <StudentDialog
        open={dialogOpen}
        student={selectedStudent}
        submitting={submitting}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleDialogSubmit}
      />

      <DeleteDialog open={Boolean(deleteTarget)} deleting={deleting} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} />

      <SnackbarAlert open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={() => setSnackbar((current) => ({ ...current, open: false }))} />
    </Box>
  );
}
