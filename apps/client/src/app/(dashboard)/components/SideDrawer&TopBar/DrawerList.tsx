'use client';

import {
  Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider,
} from '@mui/material';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import FolderIcon from '@mui/icons-material/Folder';
import PeopleIcon from '@mui/icons-material/People';
import PaymentsIcon from '@mui/icons-material/Payments';
import ConstructionIcon from '@mui/icons-material/Construction';
import EngineeringIcon from '@mui/icons-material/Engineering';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ArticleIcon from '@mui/icons-material/Article';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import SummarizeIcon from '@mui/icons-material/Summarize';
import InventoryIcon from '@mui/icons-material/Inventory';
import { useAppSelector } from '@/redux/hooks';

type NavItem = { title: string; path: string; icon: React.ReactNode };

const adminNav: NavItem[] = [
  { icon: <DashboardIcon />, title: 'Dashboard', path: '/dashboard/admin' },
  { icon: <GroupIcon />, title: 'All Employees', path: '/dashboard/admin/all-employees' },
  { icon: <FolderIcon />, title: 'All Projects', path: '/dashboard/admin/all-projects' },
  { icon: <PeopleIcon />, title: 'Clients', path: '/dashboard/admin/all-clients' },
  { icon: <PaymentsIcon />, title: 'Payments', path: '/dashboard/admin/payment' },
  { icon: <ConstructionIcon />, title: 'Equipment', path: '/dashboard/admin/all-products' },
  { icon: <EngineeringIcon />, title: 'All Crews', path: '/dashboard/admin/all-crews' },
  { icon: <AssignmentIcon />, title: 'Requisitions', path: '/dashboard/admin/requisition' },
  { icon: <ArticleIcon />, title: 'Applications', path: '/dashboard/admin/application' },
  { icon: <PhotoLibraryIcon />, title: 'Media', path: '/dashboard/admin/media' },
  { icon: <SummarizeIcon />, title: 'Daily Reports', path: '/dashboard/admin/daily-report' },
];

const pmNav: NavItem[] = [
  { icon: <DashboardIcon />, title: 'Dashboard', path: '/dashboard/project_manager' },
  { icon: <FolderIcon />, title: 'My Projects', path: '/dashboard/project_manager/all-projects' },
  { icon: <PaymentsIcon />, title: 'Payments', path: '/dashboard/project_manager/payment' },
  { icon: <InventoryIcon />, title: 'Request Equipment', path: '/dashboard/project_manager/all-products' },
  { icon: <AssignmentIcon />, title: 'Requisitions', path: '/dashboard/project_manager/requisition' },
  { icon: <ArticleIcon />, title: 'Applications', path: '/dashboard/project_manager/application' },
  { icon: <PhotoLibraryIcon />, title: 'Media', path: '/dashboard/project_manager/media' },
  { icon: <SummarizeIcon />, title: 'Daily Reports', path: '/dashboard/project_manager/daily-report' },
];

const engineerNav: NavItem[] = [
  { icon: <DashboardIcon />, title: 'Dashboard', path: '/dashboard/engineer' },
  { icon: <FolderIcon />, title: 'My Projects', path: '/dashboard/engineer/all-projects' },
  { icon: <PaymentsIcon />, title: 'Payments', path: '/dashboard/engineer/payment' },
  { icon: <AssignmentIcon />, title: 'Requisitions', path: '/dashboard/engineer/requisition' },
  { icon: <ArticleIcon />, title: 'Applications', path: '/dashboard/engineer/application' },
  { icon: <PhotoLibraryIcon />, title: 'Media', path: '/dashboard/engineer/media' },
  { icon: <SummarizeIcon />, title: 'Daily Reports', path: '/dashboard/engineer/daily-report' },
];

const navByRole: Record<string, NavItem[]> = {
  SUPER_ADMIN: adminNav,
  ADMIN: adminNav,
  PROJECT_MANAGER: pmNav,
  ENGINEER: engineerNav,
  CLIENT: [],
};

export default function DrawerList() {
  const pathname = usePathname();
  const user = useAppSelector((state) => state.auth.user);
  const role = user?.role || 'ADMIN';
  const navItems = navByRole[role] || adminNav;

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', pt: 1 }}>
      {/* Logo */}
      <Box sx={{ px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 1.5, height: 64 }}>
        <Box component="svg" viewBox="0 0 36 36" sx={{ width: 36, height: 36, flexShrink: 0 }}>
          <rect width="36" height="36" rx="8" fill="#0F766E" />
          <path d="M6 28 L18 8 L30 28 L25 28 L18 15 L11 28 Z" fill="white" />
          <circle cx="18" cy="31.5" r="3" fill="#F59E0B" />
        </Box>
        <Box>
          <Typography fontWeight={700} fontSize="1rem" color="primary.main" lineHeight={1.2}>
            NexaForge
          </Typography>
          <Typography fontSize="0.65rem" color="text.secondary" lineHeight={1}>
            ERP Platform
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 1 }} />

      {/* Nav items */}
      <List sx={{ flex: 1, px: 1.5, overflowY: 'auto' }}>
        {navItems.map((item) => {
          const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                href={item.path}
                selected={isActive}
                sx={{
                  borderRadius: '0.75rem',
                  py: 1,
                  px: 1.5,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    '& .MuiListItemIcon-root': { color: 'white' },
                    '&:hover': { bgcolor: 'primary.dark' },
                  },
                  '&:hover:not(.Mui-selected)': { bgcolor: '#F0FDF9' },
                  transition: 'all 0.15s ease',
                }}
              >
                <ListItemIcon sx={{ minWidth: 36, color: isActive ? 'white' : 'text.secondary' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.title}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Footer */}
      <Box sx={{ p: 2 }}>
        <Divider sx={{ mb: 1.5 }} />
        <Typography fontSize="0.7rem" color="text.secondary" textAlign="center">
          NexaForge ERP v1.0.0
        </Typography>
      </Box>
    </Box>
  );
}
