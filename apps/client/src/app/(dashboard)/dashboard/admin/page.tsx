'use client';

import {
  Box, Button, Card, CardContent, Grid2, IconButton, Stack, Typography, Chip,
  Table, TableBody, TableCell, TableHead, TableRow, Avatar,
} from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import ArticleIcon from '@mui/icons-material/Article';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ConstructionIcon from '@mui/icons-material/Construction';
import AddIcon from '@mui/icons-material/Add';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

const stats = [
  {
    icon: <GroupIcon />,
    title: 'Total Employees',
    count: 412,
    progress: '+12',
    lastUpdate: 'July 16, 2023',
    color: '#0F766E',
    bgColor: '#F0FDF9',
  },
  {
    icon: <ArticleIcon />,
    title: 'Applications',
    count: 1050,
    progress: '+5',
    lastUpdate: 'July 14, 2023',
    color: '#7C3AED',
    bgColor: '#F5F3FF',
  },
  {
    icon: <AssignmentIcon />,
    title: 'Requisitions',
    count: 17,
    progress: '-8',
    lastUpdate: 'July 14, 2023',
    color: '#D97706',
    bgColor: '#FFFBEB',
  },
  {
    icon: <ConstructionIcon />,
    title: 'Equipment',
    count: 200,
    progress: '+10',
    lastUpdate: 'July 10, 2023',
    color: '#0369A1',
    bgColor: '#F0F9FF',
  },
];

const ongoingClients = [
  { client: 'Lucinda Grady', project: 'Harbor Point Marina', status: 'APPROVED', avatar: 'LG' },
  { client: 'Neil Borer', project: 'Mountain Peak Villas', status: 'IN_PROGRESS', avatar: 'NB' },
  { client: 'Sarah Chen', project: 'Riverside Complex', status: 'PENDING', avatar: 'SC' },
];

const activeProjects = [
  { projectName: 'Padma Railway Link', manager: 'Md. Anowar Haque', products: 7, dueDate: '2016–Ongoing', status: 'ON_TIME' },
  { projectName: 'BSMRBC', manager: 'Md. Sabbir Hossain', products: 23, dueDate: '2020–Ongoing', status: 'ON_TIME' },
  { projectName: 'Dhaka Elevated Expressway', manager: 'Md. Safiqul Islam', products: 15, dueDate: '2019–Ongoing', status: 'DELAYED' },
];

const scheduleItems = [
  { title: 'Sarkar Textile & Apparel', desc: 'Meeting with Client', time: '09:30', day: 'Thursday, 06 July 2024' },
  { title: 'Sarkar Alliance', desc: 'Visit Railway Project', time: '12:00', day: 'Thursday, 06 July 2024' },
  { title: 'Project Manager', desc: 'Project Work Review', time: '09:30', day: 'Friday, 07 July 2024' },
];

const statusColorMap: Record<string, 'success' | 'warning' | 'error' | 'default'> = {
  APPROVED: 'success',
  ON_TIME: 'success',
  IN_PROGRESS: 'warning',
  PENDING: 'warning',
  DELAYED: 'error',
  REJECTED: 'error',
};

const scheduleByDay = scheduleItems.reduce(
  (acc, item) => {
    if (!acc[item.day]) acc[item.day] = [];
    acc[item.day].push(item);
    return acc;
  },
  {} as Record<string, typeof scheduleItems>
);

export default function AdminDashboard() {
  return (
    <Box>
      {/* Header */}
      <Stack justifyContent="space-between" alignItems="flex-start" mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Dashboard
          </Typography>
          <Typography color="text.secondary" fontSize="0.875rem">
            Welcome back! Here&apos;s what&apos;s happening today.
          </Typography>
        </Box>
        <Button startIcon={<AddIcon />} sx={{ borderRadius: '0.75rem' }}>
          New Project
        </Button>
      </Stack>

      {/* Main layout: left 65% + right 35% */}
      <Stack gap="1.5rem">
        <Box width="65%">
          {/* Stat cards */}
          <Grid2 container spacing="1.5rem">
            {stats.map((stat, i) => (
              <Grid2 size={6} key={i}>
                <Card>
                  <CardContent sx={{ p: '1.25rem !important' }}>
                    <Stack gap="0.75rem" mb={1} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '0.75rem',
                          bgcolor: stat.bgColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: stat.color,
                        }}
                      >
                        {stat.icon}
                      </Box>
                      <Typography fontSize="0.875rem" color="text.secondary" fontWeight={500}>
                        {stat.title}
                      </Typography>
                    </Stack>
                    <Stack justifyContent="space-between" alignItems="baseline" my={1}>
                      <Typography fontSize="2rem" fontWeight={700} lineHeight={1}>
                        {stat.count.toLocaleString()}
                      </Typography>
                      <Chip
                        icon={
                          stat.progress.startsWith('+') ? (
                            <TrendingUpIcon fontSize="small" />
                          ) : (
                            <TrendingDownIcon fontSize="small" />
                          )
                        }
                        label={`${stat.progress}%`}
                        color={stat.progress.startsWith('+') ? 'success' : 'error'}
                        size="small"
                        sx={{ fontSize: '0.7rem', fontWeight: 600 }}
                      />
                    </Stack>
                    <Typography color="text.secondary" fontSize="0.75rem">
                      Updated: {stat.lastUpdate}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid2>
            ))}
          </Grid2>

          {/* Ongoing clients */}
          <Card sx={{ mt: '1.5rem' }}>
            <CardContent>
              <Stack justifyContent="space-between" mb={2}>
                <Typography fontSize="1.125rem" fontWeight={700}>
                  Ongoing Clients
                </Typography>
                <Button variant="outlined" size="small" sx={{ borderRadius: '0.5rem' }}>
                  View All
                </Button>
              </Stack>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {['Client', 'Project', 'Status'].map((h) => (
                      <TableCell
                        key={h}
                        sx={{ fontWeight: 600, fontSize: '0.75rem', color: 'text.secondary' }}
                      >
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {ongoingClients.map((row, i) => (
                    <TableRow key={i} hover>
                      <TableCell>
                        <Stack gap={1} alignItems="center">
                          <Avatar
                            sx={{ width: 28, height: 28, fontSize: '0.7rem', bgcolor: 'primary.main' }}
                          >
                            {row.avatar}
                          </Avatar>
                          <Typography fontSize="0.875rem">{row.client}</Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography fontSize="0.875rem">{row.project}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={row.status.replace(/_/g, ' ')}
                          color={statusColorMap[row.status] || 'default'}
                          size="small"
                          sx={{ fontSize: '0.7rem', fontWeight: 600 }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Box>

        {/* Schedule sidebar */}
        <Card sx={{ width: '35%', height: 'fit-content' }}>
          <CardContent>
            <Stack justifyContent="space-between" mb={2}>
              <Typography fontSize="1.125rem" fontWeight={700}>
                My Schedule
              </Typography>
              <IconButton
                size="small"
                color="primary"
                sx={{ border: '1px solid', borderColor: 'primary.main' }}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Stack flexDirection="column" gap={3}>
              {Object.entries(scheduleByDay).map(([day, items]) => (
                <Box key={day}>
                  <Typography
                    fontSize="0.72rem"
                    color="text.secondary"
                    fontWeight={500}
                    mb={1.5}
                    textTransform="uppercase"
                    letterSpacing="0.05em"
                  >
                    {day}
                  </Typography>
                  <Stack flexDirection="column" gap={1.5}>
                    {items.map((item, j) => (
                      <Stack key={j} gap={2} alignItems="flex-start">
                        <Typography
                          fontSize="0.875rem"
                          fontWeight={700}
                          color="primary.main"
                          sx={{ minWidth: 44 }}
                        >
                          {item.time}
                        </Typography>
                        <Box sx={{ flex: 1, pl: 1.5, borderLeft: '2px solid', borderColor: 'primary.main' }}>
                          <Typography fontSize="0.8rem" fontWeight={600}>
                            {item.title}
                          </Typography>
                          <Typography fontSize="0.75rem" color="text.secondary">
                            {item.desc}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      {/* Active projects */}
      <Card sx={{ mt: '1.5rem' }}>
        <CardContent>
          <Stack justifyContent="space-between" mb={2}>
            <Typography fontSize="1.125rem" fontWeight={700}>
              Active Projects
            </Typography>
            <Button variant="outlined" size="small" sx={{ borderRadius: '0.5rem' }}>
              View All
            </Button>
          </Stack>
          <Table>
            <TableHead>
              <TableRow>
                {['Project Name', 'Project Lead', 'Equipment', 'Duration', 'Status'].map((h) => (
                  <TableCell
                    key={h}
                    sx={{ fontWeight: 600, fontSize: '0.75rem', color: 'text.secondary' }}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {activeProjects.map((p, i) => (
                <TableRow key={i} hover sx={{ cursor: 'pointer' }}>
                  <TableCell>
                    <Stack gap={1} alignItems="center">
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          bgcolor: 'primary.main',
                          flexShrink: 0,
                        }}
                      />
                      <Typography fontSize="0.875rem" fontWeight={500}>
                        {p.projectName}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography fontSize="0.875rem">{p.manager}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography fontSize="0.875rem" fontWeight={600}>
                      {p.products}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography fontSize="0.875rem">{p.dueDate}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={p.status.replace(/_/g, ' ')}
                      color={statusColorMap[p.status] || 'default'}
                      size="small"
                      sx={{ fontSize: '0.7rem', fontWeight: 600 }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
}
