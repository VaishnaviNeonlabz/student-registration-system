'use client';

import { InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  loading?: boolean;
};

export function SearchBar({ value, onChange, loading }: SearchBarProps) {
  return (
    <TextField
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search by name, email, or student ID"
      size="small"
      fullWidth
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" />
          </InputAdornment>
        )
      }}
      sx={{
        maxWidth: 420,
        '& .MuiOutlinedInput-root': {
          borderRadius: 3,
          backgroundColor: 'white'
        }
      }}
      disabled={loading}
    />
  );
}
