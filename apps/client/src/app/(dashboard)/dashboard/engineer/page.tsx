'use client';

import { Box, Button, Grid2, Skeleton, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import RequisitionIcon from '@/assets/icons/requisition.svg';
import ProductIcon from '@/assets/icons/product.svg';
import PaymentIcon from '@/assets/icons/payment.svg';
import ApplicationIcon from '@/assets/icons/application.svg';
import NFDataTable from '../../components/ui/NFDataTable';
import { useEngineerDashboardQuery } from '@/redux/api/endpoints/dashboardsApi';
import dayjs from 'dayjs';

export default function EngineerDashboard() {
  const { data: dashboardRes, isLoading } = useEngineerDashboardQuery(undefined);
  const dashboard = dashboardRes?.data;

  const stats = [
    {
      icon: <RequisitionIcon />,
      title: 'My Requisitions',
      count: dashboard?.totalRequisitions ?? 0,
    },
    {
      icon: <ProductIcon />,
      title: 'Total Equipment',
      count: dashboard?.totalProducts ?? 0,
    },
    {
      icon: <PaymentIcon />,
      title: 'Payment Claims',
      count: dashboard?.totalPayments ?? 0,
    },
    {
      icon: <ApplicationIcon />,
      title: 'HR Applications',
      count: dashboard?.totalApplications ?? 0,
    },
  ];

  const projectsTable = (dashboard?.lastThreeProjects || []).map((p: any) => ({
    projectName: p.projectName,
    projectLead: p?.projectManager?.user
      ? `${p.projectManager.user.firstName} ${p.projectManager.user.lastName}`
      : 'Project Lead',
    equipment: p?._count?.products ?? 0,
    dueDate: p?.estimatedEndDate ? dayjs(p.estimatedEndDate).format('MMM DD, YYYY') : 'Ongoing',
    status: (p.status || '').replace(/_/g, ' '),
  }));

  const paymentsTable = (dashboard?.lastTwoPayments || []).map((pay: any) => ({
    title: pay.title,
    project: pay?.project?.projectName || 'Project',
    amount: `$${Number(pay.amount || 0).toLocaleString()}`,
    status: pay.status,
  }));

  return (
    <Box>
      <Grid2 container spacing="1.5rem">
        {stats.map((item, i) => (
          <Grid2
            key={i}
            size={{ xs: 12, sm: 6, md: 3 }}
            sx={{
              border: '.5px solid',
              borderColor: 'grey.400',
              borderRadius: '1rem',
              p: '1.25rem',
              bgcolor: 'background.paper',
            }}
          >
            <Stack gap="0.75rem" alignItems="center">
              <Box color="primary.main">{item.icon}</Box>
              <Typography fontWeight={500}>{item.title}</Typography>
            </Stack>
            {isLoading ? (
              <Skeleton width={60} height={42} sx={{ mt: 1 }} />
            ) : (
              <Typography fontSize="2rem" fontWeight={700} mt="0.5rem">
                {item.count}
              </Typography>
            )}
          </Grid2>
        ))}
      </Grid2>

      <Box
        mt="1.5rem"
        sx={{
          border: '.5px solid',
          borderColor: 'grey.400',
          borderRadius: '1rem',
          p: '1.25rem',
          bgcolor: 'background.paper',
        }}
      >
        <Stack justifyContent="space-between" alignItems="center" mb="1rem">
          <Typography fontSize="1.25rem" fontWeight={700}>
            My Assigned Projects
          </Typography>
          <Link href="/dashboard/engineer/all-projects">
            <Button variant="outlined">View All</Button>
          </Link>
        </Stack>
        {isLoading ? (
          <Skeleton variant="rectangular" height={150} />
        ) : (
          <NFDataTable
            data={projectsTable}
            columns={[
              { label: 'Project Name', field: 'projectName' },
              { label: 'Project Lead', field: 'projectLead' },
              { label: 'Equipment', field: 'equipment' },
              { label: 'Target End', field: 'dueDate' },
              { label: 'Status', field: 'status' },
            ]}
          />
        )}
      </Box>

      <Box
        mt="1.5rem"
        sx={{
          border: '.5px solid',
          borderColor: 'grey.400',
          borderRadius: '1rem',
          p: '1.25rem',
          bgcolor: 'background.paper',
        }}
      >
        <Stack justifyContent="space-between" alignItems="center" mb="1rem">
          <Typography fontSize="1.25rem" fontWeight={700}>
            Recent Payment Requests
          </Typography>
          <Link href="/dashboard/engineer/payment">
            <Button variant="outlined">View All</Button>
          </Link>
        </Stack>
        {isLoading ? (
          <Skeleton variant="rectangular" height={120} />
        ) : (
          <NFDataTable
            data={paymentsTable}
            columns={[
              { label: 'Title', field: 'title' },
              { label: 'Project', field: 'project' },
              { label: 'Amount', field: 'amount' },
              { label: 'Status', field: 'status' },
            ]}
          />
        )}
      </Box>
    </Box>
  );
}
