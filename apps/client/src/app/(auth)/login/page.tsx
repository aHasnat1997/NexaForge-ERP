'use client';

import assets from '@/assets';
import {
  Form,
  FormInput,
  FormField,
  FormItem,
  FormMessage,
  FormInputPassword,
} from '@/components/form';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  Stack,
  Typography,
  Alert,
  Divider,
} from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn, getSession } from 'next-auth/react';
import { useState } from 'react';
import { useAppDispatch } from '@/redux/hooks';
import { storeUserInfo } from '@/redux/slices/authSlice';

const userZodSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(8, 'Minimum 8 characters required.'),
  remember: z.boolean(),
});

type FormValues = z.infer<typeof userZodSchema>;

const DEMO_ACCOUNTS = [
  { label: 'Super Admin', email: 'superadmin@nexaforge.io', role: 'CEO' },
  { label: 'Admin', email: 'admin@nexaforge.io', role: 'Finance Mgr' },
  { label: 'Project Manager', email: 'pm@nexaforge.io', role: 'Civil PM' },
  { label: 'Engineer', email: 'engineer@nexaforge.io', role: 'Site Eng' },
];

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();

  const methods = useForm<FormValues>({
    resolver: zodResolver(userZodSchema),
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });

  const fillDemoAccount = (email: string) => {
    methods.setValue('email', email, { shouldValidate: true });
    methods.setValue('password', 'NexaForge@123', { shouldValidate: true });
    setError(null);
  };

  const formSubmit: SubmitHandler<FormValues> = async (value) => {
    const { remember: _remember, ...credentials } = value;

    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn('credentials', {
        ...credentials,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid credentials. Please check your email and password.');
      } else if (result?.ok) {
        const session = await getSession();

        if (session?.accessToken) {
          dispatch(storeUserInfo(session.accessToken));
        }

        if (session?.refreshToken) {
          document.cookie = `refreshToken=${session.refreshToken}; path=/; max-age=${30 * 24 * 60 * 60}; samesite=lax`;
        }

        const userRole = session?.user?.role || session?.role;
        let redirectPath = '/dashboard';

        if (userRole) {
          const roleKey = userRole.toLowerCase();
          if (roleKey === 'super_admin' || roleKey === 'admin') {
            redirectPath = '/dashboard/admin';
          } else if (roleKey === 'project_manager') {
            redirectPath = '/dashboard/project_manager';
          } else if (roleKey === 'engineer') {
            redirectPath = '/dashboard/engineer';
          }
        }

        router.push(redirectPath);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Stack
      width="100%"
      minHeight="100vh"
      padding={{ xs: '1.25rem', md: '2rem' }}
      gap="3rem"
    >
      <Stack
        width="100%"
        bgcolor="rgba(15, 118, 110, 0.06)"
        borderRadius="1.88rem"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        gap="1.5rem"
        p="2rem"
        sx={{ display: { xs: 'none', md: 'flex' } }}
      >
        <Image
          src={assets.logo.icon}
          alt="NexaForge icon"
          width={240}
          height={240}
          className="size-60"
        />
        <Box textAlign="center" maxWidth={420}>
          <Typography fontSize="1.5rem" fontWeight={700} color="primary.main">
            NexaForge ERP Platform
          </Typography>
          <Typography fontSize="0.95rem" color="text.secondary" mt={1}>
            Unified Construction, Marine Fleet &amp; Enterprise Resource Management
          </Typography>
        </Box>
      </Stack>

      <Stack
        width="100%"
        justifyContent="center"
        flexDirection="column"
        gap="1.5rem"
        sx={{ maxWidth: 520, mx: 'auto' }}
      >
        <Box>
          <Image
            src={assets.logo.main}
            alt="NexaForge ERP Logo"
            width={220}
            height={58}
            className="w-48 h-auto mb-4"
          />
          <Box>
            <Typography component="h4" fontSize="1.875rem" fontWeight={600}>
              Welcome
            </Typography>
            <Typography fontSize="1rem" color="text.secondary" fontWeight={300}>
              Sign in to access your NexaForge workspace
            </Typography>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ width: '100%' }}>
            {error}
          </Alert>
        )}

        <Form {...methods}>
          <form onSubmit={methods.handleSubmit(formSubmit)}>
            <Stack flexDirection="column" gap="1rem">
              <FormItem>
                <FormField
                  name="email"
                  control={methods.control}
                  render={({ field }) => (
                    <FormInput {...field} label="Email" sx={{ width: '100%' }} />
                  )}
                />
              </FormItem>

              <FormItem>
                <FormMessage />
                <FormField
                  name="password"
                  control={methods.control}
                  render={({ field }) => (
                    <FormInputPassword {...field} label="Password" sx={{ width: '100%' }} />
                  )}
                />
              </FormItem>

              <Stack width="100%" justifyContent="space-between" alignItems="center">
                <FormItem>
                  <Controller
                    name="remember"
                    control={methods.control}
                    render={({ field }) => (
                      <FormControlLabel
                        control={<Checkbox checked={field.value} onChange={field.onChange} />}
                        label="Remember Me"
                        labelPlacement="end"
                      />
                    )}
                  />
                </FormItem>
                <Link href="/forgot-password">
                  <Typography color="primary.main" fontSize="0.9rem">
                    Forgot Password?
                  </Typography>
                </Link>
              </Stack>

              <Button
                type="submit"
                fullWidth
                disabled={isLoading}
                sx={{ py: '0.75rem', fontSize: '0.95rem', fontWeight: 600 }}
              >
                {isLoading ? 'Signing in...' : 'Login'}
              </Button>
            </Stack>
          </form>
        </Form>

        <Divider>
          <Typography fontSize="0.78rem" color="text.secondary">
            Quick Demo Accounts (Password: NexaForge@123)
          </Typography>
        </Divider>

        <Stack flexWrap="wrap" gap="0.5rem">
          {DEMO_ACCOUNTS.map((acc) => (
            <Chip
              key={acc.email}
              label={`${acc.label} (${acc.role})`}
              onClick={() => fillDemoAccount(acc.email)}
              variant="outlined"
              color="primary"
              clickable
              sx={{ borderRadius: '0.5rem', fontWeight: 500 }}
            />
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
}
