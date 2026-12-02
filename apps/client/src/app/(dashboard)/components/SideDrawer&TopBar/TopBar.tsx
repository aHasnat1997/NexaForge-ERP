'use client';

import {
  AppBar, Toolbar, IconButton, Typography, Box, Stack, Avatar,
  Menu, MenuItem, Badge, Tooltip, Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import { useState } from 'react';
import { signOut } from 'next-auth/react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { clearUserInfo } from '@/redux/slices/authSlice';
import { useRouter } from 'next/navigation';

interface TopBarProps {
  drawerWidth: number;
  mobileOpen: boolean;
  isClosing: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function TopBar({ drawerWidth, mobileOpen, isClosing, setMobileOpen }: TopBarProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = async () => {
    dispatch(clearUserInfo());
    await signOut({ redirect: false });
    router.push('/login');
  };

  const initials = user
    ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`
    : 'U';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
        bgcolor: 'background.paper',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 } }}>
        {/* Mobile menu */}
        <IconButton
          color="inherit"
          edge="start"
          onClick={() => { if (!isClosing) setMobileOpen(!mobileOpen); }}
          sx={{ mr: 2, display: { sm: 'none' }, border: 'none' }}
          aria-label="open navigation"
        >
          <MenuIcon />
        </IconButton>

        {/* Title */}
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          <Typography fontWeight={600} fontSize="1.1rem">
            NexaForge ERP
          </Typography>
        </Box>

        {/* Right actions */}
        <Stack gap="0.5rem" alignItems="center">
          <Tooltip title="Notifications">
            <IconButton size="small" sx={{ border: '1px solid rgba(0,0,0,0.1)' }}>
              <Badge badgeContent={3} color="error">
                <NotificationsIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Settings">
            <IconButton size="small" sx={{ border: '1px solid rgba(0,0,0,0.1)' }}>
              <SettingsIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title={`${user?.firstName} ${user?.lastName}`}>
            <Avatar
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{
                width: 36,
                height: 36,
                bgcolor: 'primary.main',
                fontSize: '0.875rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
              src={(user?.profileImage as Record<string, string>)?.url}
            >
              {initials}
            </Avatar>
          </Tooltip>
        </Stack>

        {/* Account menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{ sx: { borderRadius: '0.75rem', mt: 1, minWidth: 200, p: 0.5 } }}
        >
          <Box px={2} py={1.5}>
            <Typography fontWeight={600} fontSize="0.875rem">
              {user?.firstName} {user?.lastName}
            </Typography>
            <Typography fontSize="0.75rem" color="text.secondary">{user?.email}</Typography>
            <Box
              sx={{
                mt: 0.5,
                display: 'inline-block',
                bgcolor: '#F0FDF9',
                color: 'primary.main',
                fontSize: '0.65rem',
                fontWeight: 600,
                px: 1,
                py: 0.25,
                borderRadius: '0.25rem',
              }}
            >
              {user?.role?.replace(/_/g, ' ')}
            </Box>
          </Box>
          <Divider sx={{ my: 0.5 }} />
          <MenuItem onClick={() => setAnchorEl(null)} sx={{ borderRadius: '0.5rem', gap: 1.5 }}>
            <PersonIcon fontSize="small" />
            <Typography fontSize="0.875rem">My Profile</Typography>
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)} sx={{ borderRadius: '0.5rem', gap: 1.5 }}>
            <SettingsIcon fontSize="small" />
            <Typography fontSize="0.875rem">Settings</Typography>
          </MenuItem>
          <Divider sx={{ my: 0.5 }} />
          <MenuItem
            onClick={handleLogout}
            sx={{ borderRadius: '0.5rem', gap: 1.5, color: 'error.main' }}
          >
            <LogoutIcon fontSize="small" />
            <Typography fontSize="0.875rem">Sign Out</Typography>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
