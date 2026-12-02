'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn, getSession } from 'next-auth/react';
import { useAppDispatch } from '@/redux/hooks';
import { storeUserInfo } from '@/redux/slices/authSlice';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  Typography,
  Alert,
  TextField,
  InputAdornment,
  IconButton,
  CircularProgress,
  Divider,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const loginSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email address' }),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  remember: z.boolean(),
});

type FormValues = z.infer<typeof loginSchema>;

// NexaForge brand icon
function NexaForgeLogo({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#0F766E" />
      <path d="M8 30 L20 10 L32 30 L27 30 L20 17 L13 30 Z" fill="white" />
      <circle cx="20" cy="33" r="3.5" fill="#F59E0B" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: false },
  });

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid email or password. Please check your credentials.');
        return;
      }

      const session = await getSession();
      if ((session as Record<string, unknown>)?.accessToken) {
        dispatch(storeUserInfo((session as Record<string, unknown>).accessToken as string));
      }

      const role =
        (session?.user as Record<string, unknown>)?.role ||
        (session as Record<string, unknown>)?.role;

      const redirectMap: Record<string, string> = {
        SUPER_ADMIN: '/dashboard/admin',
        ADMIN: '/dashboard/admin',
        PROJECT_MANAGER: '/dashboard/project_manager',
        ENGINEER: '/dashboard/engineer',
        CLIENT: '/dashboard/client',
      };

      router.push(redirectMap[role as string] || '/dashboard/admin');
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Stack width="100%" height="100vh" padding="2rem" gap="2rem">
      {/* Left — Brand panel */}
      <Stack
        width="100%"
        height="100%"
        bgcolor="primary.main"
        borderRadius="1.5rem"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        gap="2rem"
        sx={{ display: { xs: 'none', md: 'flex' }, px: 6 }}
      >
        <Box
          component="svg"
          viewBox="0 0 120 120"
          sx={{ width: 120, height: 120 }}
        >
          <circle cx="60" cy="60" r="55" fill="rgba(255,255,255,0.1)" />
          <circle cx="60" cy="60" r="42" fill="rgba(255,255,255,0.12)" />
          <path d="M22 90 L60 22 L98 90 L84 90 L60 40 L36 90 Z" fill="white" />
          <circle cx="60" cy="97" r="8" fill="#F59E0B" />
        </Box>
        <Box textAlign="center">
          <Typography color="white" fontSize="2rem" fontWeight={700} lineHeight={1.2}>
            NexaForge ERP
          </Typography>
          <Typography color="rgba(255,255,255,0.8)" fontSize="1rem" mt={0.5}>
            Construction & Engineering Management
          </Typography>
        </Box>
        <Typography
          color="rgba(255,255,255,0.7)"
          textAlign="center"
          fontSize="0.9rem"
          lineHeight={1.6}
        >
          Manage projects, equipment, teams, and finances — all in one unified platform built for
          modern engineering organisations.
        </Typography>
        <Box
          sx={{
            mt: 2,
            px: 3,
            py: 2,
            bgcolor: 'rgba(255,255,255,0.1)',
            borderRadius: 2,
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <Typography color="rgba(255,255,255,0.9)" fontSize="0.8rem" textAlign="center">
            🏗️ Projects &nbsp;·&nbsp; 👷 Teams &nbsp;·&nbsp; 🔧 Equipment &nbsp;·&nbsp; 💰 Payments
          </Typography>
        </Box>
      </Stack>

      {/* Right — Login form */}
      <Stack
        width="100%"
        height="100%"
        justifyContent="center"
        flexDirection="column"
        gap="2rem"
        sx={{ maxWidth: 480, mx: 'auto', width: '100%', px: { xs: 2, md: 0 } }}
      >
        <Box>
          <Stack gap={1.5} alignItems="center" mb={1} sx={{ justifyContent: 'flex-start' }}>
            <NexaForgeLogo size={40} />
            <Box>
              <Typography fontWeight={700} fontSize="1.1rem" color="primary.main" lineHeight={1.2}>
                NexaForge
              </Typography>
              <Typography fontSize="0.65rem" color="text.secondary">
                ERP Platform
              </Typography>
            </Box>
          </Stack>
          <Typography component="h1" fontSize="1.875rem" fontWeight={700} mt={2}>
            Welcome back 👋
          </Typography>
          <Typography fontSize="0.95rem" color="text.secondary" fontWeight={300} mt={0.5}>
            Sign in to your NexaForge account
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ borderRadius: '0.75rem' }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack flexDirection="column" gap="1.25rem">
            <TextField
              {...register('email')}
              label="Email Address"
              type="email"
              autoComplete="email"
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

            <TextField
              {...register('password')}
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ border: 'none' }}
                      aria-label="toggle password visibility"
                    >
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' } }}
            />

            <Stack justifyContent="space-between" alignItems="center">
              <Controller
                name="remember"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={<Checkbox {...field} size="small" />}
                    label={<Typography fontSize="0.875rem">Remember me</Typography>}
                  />
                )}
              />
              <Link href="/forgot-password" style={{ textDecoration: 'none' }}>
                <Typography color="primary.main" fontSize="0.875rem" fontWeight={500}>
                  Forgot password?
                </Typography>
              </Link>
            </Stack>

            <Button
              type="submit"
              fullWidth
              size="large"
              disabled={isLoading}
              sx={{ borderRadius: '0.75rem', py: 1.5, fontSize: '1rem' }}
            >
              {isLoading ? (
                <Stack gap="0.5rem" alignItems="center">
                  <CircularProgress size={18} color="inherit" />
                  <span>Signing in...</span>
                </Stack>
              ) : (
                'Sign In'
              )}
            </Button>
          </Stack>
        </form>

        <Divider>
          <Typography fontSize="0.75rem" color="text.secondary" px={1}>
            Demo credentials
          </Typography>
        </Divider>

        <Box
          sx={{
            bgcolor: 'grey.50',
            border: '1px solid',
            borderColor: 'grey.200',
            borderRadius: '0.75rem',
            p: 2,
          }}
        >
          <Typography fontSize="0.78rem" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
            📧 superadmin@nexaforge.com
            <br />
            🔑 password123
          </Typography>
        </Box>

        <Typography textAlign="center" fontSize="0.78rem" color="text.secondary">
          © {new Date().getFullYear()} NexaForge ERP. All rights reserved.
        </Typography>
      </Stack>
    </Stack>
  );
}
