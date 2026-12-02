'use client';

import React from 'react';
import { Box, IconButton, Stack } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

type TableSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function TableSearchInput({
  value,
  onChange,
  placeholder = 'Search...',
}: TableSearchInputProps) {
  return (
    <Stack
      border='1.5px solid'
      borderColor='grey.400'
      color='text.primary'
      borderRadius='0.5rem'
      alignItems='center'
      padding='0 .5rem'
      gap='.5rem'
    >
      <Box color='#16151C' display='flex' alignItems='center'>
        <SearchIcon />
      </Box>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="focus:outline-none bg-transparent"
      />
      {value && (
        <IconButton
          size="small"
          onClick={() => onChange('')}
          aria-label="Clear search"
          sx={{ p: 0.25 }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      )}
    </Stack>
  );
}
