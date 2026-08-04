'use client';

import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

type DeleteDialogProps = {
  open: boolean;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function DeleteDialog({ open, deleting, onClose, onConfirm }: DeleteDialogProps) {
  return (
    <Dialog open={open} onClose={deleting ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle>Delete Student?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete this student? This action cannot be undone.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} variant="outlined" disabled={deleting}>
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" color="error" disabled={deleting}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
