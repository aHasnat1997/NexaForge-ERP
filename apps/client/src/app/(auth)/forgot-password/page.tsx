'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box, Button, Stack, Typography, Alert, TextField, InputAdornment, CircularProgress,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useForgotPasswordMutation } from '@/redux/api/endpoints/authApi';

const schema = z.object({
  email: z.string().email({ message: 'Enter a valid email address' }),
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    try {
      await forgotPassword(values).unwrap();
      setSubmitted(true);
    } catch {
      setSubmitted(true); // Don't reveal if email exists
    }
  };

  return (
    <Stack width="100%" height="100vh" justifyContent="center" alignItems="center" p={3}>
      <Box
        sx={{
          width: '100%',
          maxWidth: 420,
          p: 4,
          bgcolor: 'white',
          borderRadius: '1.5rem',
          border: '1px solid rgba(0,0,0,0.08)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        }}
      >
        <Link href="/login" style={{ textDecoration: 'none' }}>
          <Stack gap={0.5} alignItems="center" mb={3} sx={{ color: 'text.secondary', width: 'fit-content' }}>
            <ArrowBackIcon fontSize="small" />
            <Typography fontSize="0.875rem">Back to login</Typography>
          </Stack>
        </Link>

        <Typography variant="h5" fontWeight={700} mb={0.5}>
          Forgot Password
        </Typography>
        <Typography color="text.secondary" fontSize="0.875rem" mb={3}>
          Enter your email and we&apos;ll send you a reset link.
        </Typography>

        {submitted ? (
          <Alert severity="success" sx={{ borderRadius: '0.75rem' }}>
            If this email is registered, you will receive a password reset link shortly.
          </Alert>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Stack flexDirection="column" gap={2}>
              <TextField
                {...register('email')}
                label="Email Address"
                type="email"
                error={!!errors.email}
                helperText={errors.email?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' } }}
              />
              <Button
                type="submit"
                fullWidth
                size="large"
                disabled={isLoading}
                sx={{ borderRadius: '0.75rem', py: 1.5 }}
              >
                {isLoading ? <CircularProgress size={20} color="inherit" /> : 'Send Reset Link'}
              </Button>
            </Stack>
          </form>
        )}
      </Box>
    </Stack>
  );
}
