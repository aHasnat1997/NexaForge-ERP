import { Chip } from '@mui/material';

type StatusColor = 'success' | 'warning' | 'error' | 'default' | 'info';

const statusConfig: Record<string, { color: StatusColor }> = {
  APPROVED: { color: 'success' },
  Completed: { color: 'success' },
  WORKING: { color: 'success' },
  ON_TIME: { color: 'success' },
  RUNNING: { color: 'info' },
  ON_GOING: { color: 'info' },
  PENDING: { color: 'warning' },
  STAND_BY: { color: 'warning' },
  In_Process: { color: 'warning' },
  IN_PROGRESS: { color: 'warning' },
  REJECTED: { color: 'error' },
  BREAK_DOWN: { color: 'error' },
  DELAYED: { color: 'error' },
};

export default function StatusChip({ status }: { status: string }) {
  const config = statusConfig[status] || { color: 'default' as StatusColor };
  return (
    <Chip
      label={status.replace(/_/g, ' ')}
      color={config.color}
      size="small"
      sx={{ fontSize: '0.7rem', fontWeight: 600, borderRadius: '0.375rem' }}
    />
  );
}
