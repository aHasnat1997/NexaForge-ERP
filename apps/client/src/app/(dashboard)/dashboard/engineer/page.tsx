'use client';

import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import PaymentsIcon from '@mui/icons-material/Payments';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ArticleIcon from '@mui/icons-material/Article';

const stats = [
  { icon: <FolderIcon />, title: 'My Projects', count: 4, color: '#0F766E', bgColor: '#F0FDF9' },
  { icon: <PaymentsIcon />, title: 'Payment Requests', count: 2, color: '#D97706', bgColor: '#FFFBEB' },
  { icon: <AssignmentIcon />, title: 'Requisitions', count: 1, color: '#7C3AED', bgColor: '#F5F3FF' },
  { icon: <ArticleIcon />, title: 'Applications', count: 1, color: '#0369A1', bgColor: '#F0F9FF' },
];

export default function EngineerDashboard() {
  return (
    <Box>
      <Stack justifyContent="space-between" alignItems="flex-start" mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Engineer Dashboard</Typography>
          <Typography color="text.secondary" fontSize="0.875rem">
            View your assignments and submit requests
          </Typography>
        </Box>
      </Stack>

      <Stack gap="1.5rem" flexWrap="wrap">
        {stats.map((stat, i) => (
          <Card key={i} sx={{ flex: '1 1 200px', minWidth: 180 }}>
            <CardContent>
              <Stack gap={1} alignItems="center" mb={1}>
                <Box sx={{ width: 40, height: 40, borderRadius: '0.75rem', bgcolor: stat.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                  {stat.icon}
                </Box>
                <Typography fontSize="0.875rem" color="text.secondary" fontWeight={500}>{stat.title}</Typography>
              </Stack>
              <Typography fontSize="2rem" fontWeight={700}>{stat.count}</Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Card sx={{ mt: '1.5rem' }}>
        <CardContent>
          <Typography fontSize="1.125rem" fontWeight={700} mb={2}>My Assignments</Typography>
          <Typography color="text.secondary" fontSize="0.875rem">
            No assignments to show. Contact your project manager for project details.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
