import { Box, Button, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backHref?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
}

export default function PageHeader({
  title,
  subtitle,
  backHref,
  actionLabel,
  onAction,
  actionHref,
}: PageHeaderProps) {
  return (
    <Stack justifyContent="space-between" alignItems="flex-start" mb={3}>
      <Box>
        {backHref && (
          <Link href={backHref} style={{ textDecoration: 'none' }}>
            <Stack
              gap={0.5}
              alignItems="center"
              mb={1}
              sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' }, width: 'fit-content' }}
            >
              <ArrowBackIcon fontSize="small" />
              <Typography fontSize="0.875rem">Back</Typography>
            </Stack>
          </Link>
        )}
        <Typography variant="h5" fontWeight={700}>
          {title}
        </Typography>
        {subtitle && (
          <Typography color="text.secondary" fontSize="0.875rem" mt={0.5}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {(actionLabel || actionHref) &&
        (actionHref ? (
          <Link href={actionHref} style={{ textDecoration: 'none' }}>
            <Button startIcon={<AddIcon />} sx={{ borderRadius: '0.75rem' }}>
              {actionLabel}
            </Button>
          </Link>
        ) : (
          <Button startIcon={<AddIcon />} onClick={onAction} sx={{ borderRadius: '0.75rem' }}>
            {actionLabel}
          </Button>
        ))}
    </Stack>
  );
}
