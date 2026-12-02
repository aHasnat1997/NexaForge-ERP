'use client';

import {
  Box,
  Button,
  Chip,
  Grid2,
  IconButton,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import Link from 'next/link';
import EmployeesIcon from '@/assets/icons/all-employees.svg';
import ApplicationIcon from '@/assets/icons/application.svg';
import RequisitionIcon from '@/assets/icons/requisition.svg';
import ProductIcon from '@/assets/icons/product.svg';
import CalendarIcon from '@/assets/icons/calendar-01.svg';
import AddIcon from '@mui/icons-material/Add';
import NFDataTable from '../../components/ui/NFDataTable';
import { useAdminDashboardQuery } from '@/redux/api/endpoints/dashboardsApi';
import dayjs from 'dayjs';

export default function AdminDashboard() {
  const { data: dashboardRes, isLoading } = useAdminDashboardQuery(undefined);
  const dashboard = dashboardRes?.data;

  const todayStr = dayjs().format('MMMM D, YYYY');

  const statisticsData = [
    {
      icon: <EmployeesIcon />,
      title: 'Total Employees',
      count: dashboard?.totalEmployees ?? 0,
      lastUpdateDate: todayStr,
      progress: '+ 100%',
    },
    {
      icon: <ApplicationIcon />,
      title: 'Applications',
      count: dashboard?.totalApplications ?? 0,
      lastUpdateDate: todayStr,
      progress: `${(dashboard?.applicationChange ?? 0) >= 0 ? '+ ' : ''}${dashboard?.applicationChange ?? 0}`,
    },
    {
      icon: <RequisitionIcon />,
      title: 'Requisitions',
      count: dashboard?.totalRequisitions ?? 0,
      lastUpdateDate: todayStr,
      progress: `${(dashboard?.requisitionChange ?? 0) >= 0 ? '+ ' : ''}${dashboard?.requisitionChange ?? 0}`,
    },
    {
      icon: <ProductIcon />,
      title: 'All Equipment',
      count: dashboard?.totalProducts ?? 0,
      lastUpdateDate: todayStr,
      progress: `${(dashboard?.productChange ?? 0) >= 0 ? '+ ' : ''}${dashboard?.productChange ?? 0}`,
    },
  ];

  const ongoingClientData = (dashboard?.ongoingClients || []).map((c: any) => ({
    client: `${c?.user?.firstName || ''} ${c?.user?.lastName || ''}`.trim() || 'Enterprise Client',
    project: c?.projects?.[0]?.projectName || 'Retainer Account',
    status: c?.projects?.[0]?.status?.replace(/_/g, ' ') || 'ACTIVE',
  }));

  const activeProjectData = (dashboard?.activeProjects || []).map((p: any) => ({
    projectName: p?.projectName || 'Untitled Project',
    projectManager: p?.projectManager?.user
      ? `${p.projectManager.user.firstName} ${p.projectManager.user.lastName}`
      : 'Unassigned',
    productCount: p?._count?.products ?? 0,
    dueDate: p?.estimatedEndDate ? dayjs(p.estimatedEndDate).format('MMM DD, YYYY') : 'Ongoing',
    status: (p?.status || 'In_Process').replace(/_/g, ' '),
  }));

  const schedulesByDate: Record<
    string,
    Array<{ title: string; note: string; startTime: string; endTime: string }>
  > = {};
  for (const item of dashboard?.adminSchedule || []) {
    const dayKey = dayjs(item.startDate).format('dddd, DD MMMM YYYY');
    if (!schedulesByDate[dayKey]) schedulesByDate[dayKey] = [];
    schedulesByDate[dayKey].push({
      title: item.title,
      note: item.note,
      startTime: dayjs(item.startDate).format('HH:mm'),
      endTime: dayjs(item.endDate).format('HH:mm'),
    });
  }

  return (
    <Box>
      <Stack gap="1.5rem" flexDirection={{ xs: 'column', lg: 'row' }}>
        <Box width={{ xs: '100%', lg: '65%' }}>
          <Grid2 container spacing="1.5rem">
            {statisticsData.map((data, i) => (
              <Grid2
                size={{ xs: 12, sm: 6 }}
                key={i}
                sx={{
                  border: '.5px solid',
                  borderColor: 'grey.400',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  padding: '1.25rem',
                  bgcolor: 'background.paper',
                }}
              >
                <Stack gap="0.75rem" alignItems="center">
                  <Box color="primary.main">{data.icon}</Box>
                  <Typography fontWeight={500}>{data.title}</Typography>
                </Stack>
                <Stack justifyContent="space-between" alignItems="baseline" my=".75rem">
                  {isLoading ? (
                    <Skeleton width={64} height={44} />
                  ) : (
                    <Typography fontSize="2rem" fontWeight={700}>
                      {data.count}
                    </Typography>
                  )}
                  <Chip
                    label={data.progress}
                    size="small"
                    color={data.progress.startsWith('-') ? 'warning' : 'success'}
                    sx={{ fontWeight: 600 }}
                  />
                </Stack>
                <Typography fontSize="0.8rem" color="text.secondary">
                  Updated: {data.lastUpdateDate}
                </Typography>
              </Grid2>
            ))}
          </Grid2>

          <Box
            mt="1.5rem"
            sx={{
              border: '.5px solid',
              borderColor: 'grey.400',
              borderRadius: '1rem',
              overflow: 'hidden',
              padding: '1.25rem',
              bgcolor: 'background.paper',
            }}
          >
            <Stack justifyContent="space-between" alignItems="center" mb="1rem">
              <Typography fontSize="1.25rem" fontWeight={700}>
                Ongoing Clients
              </Typography>
              <Link href="/dashboard/admin/all-clients">
                <Button variant="outlined">View All</Button>
              </Link>
            </Stack>
            {isLoading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <NFDataTable
                data={ongoingClientData}
                columns={[
                  { label: 'Client', field: 'client' },
                  { label: 'Active Project', field: 'project' },
                  { label: 'Status', field: 'status' },
                ]}
              />
            )}
          </Box>
        </Box>

        <Box
          width={{ xs: '100%', lg: '35%' }}
          sx={{
            border: '.5px solid',
            borderColor: 'grey.400',
            borderRadius: '1rem',
            overflow: 'hidden',
            padding: '1.25rem',
            bgcolor: 'background.paper',
          }}
        >
          <Stack justifyContent="space-between" alignItems="center" mb="1.5rem">
            <Typography fontSize="1.25rem" fontWeight={700}>
              Executive Schedule
            </Typography>
            <Stack alignItems="center" gap="0.5rem">
              <Link href="/dashboard/admin/all-projects/add-new-project">
                <IconButton color="primary" size="small" aria-label="Add project">
                  <AddIcon />
                </IconButton>
              </Link>
              <IconButton color="primary" size="small" aria-label="Schedule calendar">
                <CalendarIcon />
              </IconButton>
            </Stack>
          </Stack>

          {isLoading ? (
            <Stack direction="column" gap={2}>
              <Skeleton height={60} />
              <Skeleton height={60} />
              <Skeleton height={60} />
            </Stack>
          ) : Object.keys(schedulesByDate).length === 0 ? (
            <Typography color="text.secondary" fontSize="0.9rem">
              No upcoming schedule items.
            </Typography>
          ) : (
            <Stack gap="1.75rem" direction="column">
              {Object.entries(schedulesByDate).map(([dateLabel, items]) => (
                <Box key={dateLabel}>
                  <Typography fontSize="0.82rem" fontWeight={600} color="text.secondary">
                    {dateLabel}
                  </Typography>
                  <Stack gap="1rem" direction="column" mt="0.75rem">
                    {items.map((schedule, j) => (
                      <Stack key={j} gap="1rem" alignItems="flex-start">
                        <Typography
                          fontSize="1rem"
                          fontWeight={700}
                          color="primary.main"
                          minWidth={52}
                        >
                          {schedule.startTime}
                        </Typography>
                        <Box
                          sx={{
                            borderLeft: '2px solid',
                            borderColor: 'primary.main',
                            pl: '0.75rem',
                          }}
                        >
                          <Typography fontSize="0.92rem" fontWeight={600}>
                            {schedule.title}
                          </Typography>
                          <Typography fontSize="0.8rem" color="text.secondary">
                            {schedule.note}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              ))}
            </Stack>
          )}
        </Box>
      </Stack>

      <Box
        mt="1.5rem"
        sx={{
          border: '.5px solid',
          borderColor: 'grey.400',
          borderRadius: '1rem',
          overflow: 'hidden',
          padding: '1.25rem',
          bgcolor: 'background.paper',
        }}
      >
        <Stack justifyContent="space-between" alignItems="center" mb="1rem">
          <Typography fontSize="1.25rem" fontWeight={700}>
            Active Projects
          </Typography>
          <Link href="/dashboard/admin/all-projects">
            <Button variant="outlined">View All</Button>
          </Link>
        </Stack>
        {isLoading ? (
          <Skeleton variant="rectangular" height={180} />
        ) : (
          <NFDataTable
            data={activeProjectData}
            columns={[
              { label: 'Project Name', field: 'projectName' },
              { label: 'Project Lead', field: 'projectManager' },
              { label: 'Assigned Equipment', field: 'productCount' },
              { label: 'Target Completion', field: 'dueDate' },
              { label: 'Status', field: 'status' },
            ]}
          />
        )}
      </Box>
    </Box>
  );
}
