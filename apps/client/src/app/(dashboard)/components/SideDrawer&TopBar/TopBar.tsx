'use client';

import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  AppBar,
  Badge,
  Box,
  Button,
  Chip,
  ClickAwayListener,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Popover,
  Snackbar,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Settings from '@mui/icons-material/Settings';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Image from "next/image";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import assets from "@/assets";
import capitalizeLetter from "@/utils/capitalizeLetter";
import { useLoggedInUserInfoQuery, useResetPasswordMutation } from "@/redux/api/endpoints/authApi";
import { useAllPaymentsQuery, useMyPaymentsQuery } from "@/redux/api/endpoints/paymentsApi";
import { useAllRequisitionsQuery, useMyRequisitionsQuery } from "@/redux/api/endpoints/requisitionsApi";
import { useAllApplicationsQuery, useMyApplicationsQuery } from "@/redux/api/endpoints/applicationsApi";
import MenuButton from "@/components/menuButton";
import LogoutButton from "../ui/LogoutButton";
import DrawerListItems from "./DrawerListItems";

type TTopBarPayload = {
  drawerWidth: number;
  isClosing: boolean;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

type TNotificationItem = {
  id: string;
  category: 'Payment' | 'Requisition' | 'Application';
  title: string;
  status: string;
  createdAt?: string;
  href: string;
};

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function TopBar({ drawerWidth, isClosing, setMobileOpen, mobileOpen }: TTopBarPayload) {
  const router = useRouter();
  const { data: currentStoredUser } = useLoggedInUserInfoQuery(undefined);
  const [resetPassword, { isLoading: isResettingPassword }] = useResetPasswordMutation();
  const navItems = DrawerListItems();

  const [greeting, setGreeting] = useState('Welcome Back');
  const [navQuery, setNavQuery] = useState('');
  const [navOpen, setNavOpen] = useState(false);

  const [notifAnchor, setNotifAnchor] = useState<HTMLElement | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Change password form state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  useEffect(() => {
    setGreeting(getTimeGreeting());
  }, []);

  const user = currentStoredUser?.data;
  const userRole: string | undefined = user?.role;
  const isAdmin = userRole === 'SUPER_ADMIN' || userRole === 'ADMIN';
  const isEmployee = userRole === 'PROJECT_MANAGER' || userRole === 'ENGINEER';
  const rolePrefix = isAdmin
    ? '/dashboard/admin'
    : userRole === 'PROJECT_MANAGER'
      ? '/dashboard/project_manager'
      : '/dashboard/engineer';

  // Fetch recent items for live notifications (role-gated via skip)
  const { data: adminPayments } = useAllPaymentsQuery({ page: 1, limit: 5 }, { skip: !isAdmin });
  const { data: adminRequisitions } = useAllRequisitionsQuery({ page: 1, limit: 5 }, { skip: !isAdmin });
  const { data: adminApplications } = useAllApplicationsQuery({ page: 1, limit: 5 }, { skip: !isAdmin });

  const { data: myPayments } = useMyPaymentsQuery({ page: 1, limit: 5 }, { skip: !isEmployee });
  const { data: myRequisitions } = useMyRequisitionsQuery({ page: 1, limit: 5 }, { skip: !isEmployee });
  const { data: myApplications } = useMyApplicationsQuery({ page: 1, limit: 5 }, { skip: !isEmployee });

  const notifications = useMemo<TNotificationItem[]>(() => {
    const items: TNotificationItem[] = [];
    const paymentsList = isAdmin ? adminPayments?.data : myPayments?.data;
    const reqList = isAdmin ? adminRequisitions?.data : myRequisitions?.data;
    const appList = isAdmin ? adminApplications?.data : myApplications?.data;

    if (Array.isArray(paymentsList)) {
      paymentsList.forEach((p: any) => {
        if (!isAdmin || p.status === 'PENDING') {
          items.push({
            id: `pay-${p.id}`,
            category: 'Payment',
            title: p.title || 'Payment Request',
            status: p.status || 'PENDING',
            createdAt: p.createdAt,
            href: `${rolePrefix}/payment`,
          });
        }
      });
    }
    if (Array.isArray(reqList)) {
      reqList.forEach((r: any) => {
        if (!isAdmin || r.status === 'PENDING') {
          items.push({
            id: `req-${r.id}`,
            category: 'Requisition',
            title: r.title || 'Material Requisition',
            status: r.status || 'PENDING',
            createdAt: r.createdAt,
            href: `${rolePrefix}/requisition`,
          });
        }
      });
    }
    if (Array.isArray(appList)) {
      appList.forEach((a: any) => {
        if (!isAdmin || a.status === 'PENDING') {
          items.push({
            id: `app-${a.id}`,
            category: 'Application',
            title: a.subject || 'HR Application',
            status: a.status || 'PENDING',
            createdAt: a.createdAt,
            href: `${rolePrefix}/application`,
          });
        }
      });
    }

    return items
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
      .slice(0, 8);
  }, [isAdmin, adminPayments, adminRequisitions, adminApplications, myPayments, myRequisitions, myApplications, rolePrefix]);

  const badgeCount = useMemo(() => {
    if (isAdmin) return notifications.length;
    return notifications.filter((n) => n.status === 'PENDING').length;
  }, [isAdmin, notifications]);

  const filteredNavItems = useMemo(() => {
    const q = navQuery.trim().toLowerCase();
    if (!q) return navItems;
    return navItems.filter((item) => item.title.toLowerCase().includes(q));
  }, [navItems, navQuery]);

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const handleNavigate = (path: string) => {
    setNavOpen(false);
    setNavQuery('');
    router.push(path);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordError('All password fields are required.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }

    try {
      const res: any = await resetPassword({ oldPassword, newPassword });
      if (res?.data?.success) {
        setSettingsOpen(false);
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setToast({ open: true, message: 'Password updated successfully.', severity: 'success' });
      } else {
        setPasswordError(res?.error?.data?.message || res?.data?.message || 'Failed to update password. Check your current password.');
      }
    } catch {
      setPasswordError('Failed to update password. Please try again.');
    }
  };

  const statusChipColor = (status: string): 'warning' | 'success' | 'error' | 'default' => {
    if (status === 'APPROVED') return 'success';
    if (status === 'REJECTED') return 'error';
    if (status === 'PENDING') return 'warning';
    return 'default';
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'white',
          boxShadow: 0,
          paddingY: '1rem',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' }, color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
          <Stack justifyContent='space-between' alignItems='center' width='100%'>
            <Box>
              <Typography
                variant='h5'
                fontWeight='600'
                color='text.primary'
              >
                {
                  user?.role
                    ? `Hello ${capitalizeLetter(user.role.split('_').join(' '))} 👋🏻`
                    : ''
                }
              </Typography>
              <Typography
                fontWeight='300'
                fontSize='.8rem'
                color="text.secondary"
              >
                {greeting}
              </Typography>
            </Box>

            <Stack gap='.5rem' alignItems='center'>
              {/* Quick Navigation Search */}
              <ClickAwayListener onClickAway={() => setNavOpen(false)}>
                <Box sx={{ position: 'relative', display: { xs: 'none', md: 'block' } }}>
                  <Stack
                    border='1.5px solid'
                    borderColor={navOpen ? 'primary.main' : 'grey.400'}
                    color='text.primary'
                    borderRadius='0.5rem'
                    alignItems='center'
                    padding='0.25rem .5rem'
                    gap='.4rem'
                  >
                    <Box color='#16151C' display='flex' alignItems='center'>
                      <SearchIcon fontSize='small' />
                    </Box>
                    <input
                      type="text"
                      value={navQuery}
                      onFocus={() => setNavOpen(true)}
                      onChange={(e) => {
                        setNavQuery(e.target.value);
                        setNavOpen(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && filteredNavItems.length > 0) {
                          e.preventDefault();
                          handleNavigate(filteredNavItems[0].path);
                        } else if (e.key === 'Escape') {
                          setNavOpen(false);
                        }
                      }}
                      placeholder="Quick jump..."
                      aria-label="Quick navigation search"
                      className="focus:outline-none bg-transparent text-sm w-40"
                    />
                    {navQuery && (
                      <IconButton
                        size="small"
                        onClick={() => setNavQuery('')}
                        aria-label="Clear search"
                        sx={{ p: 0.25 }}
                      >
                        <CloseIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    )}
                  </Stack>

                  {navOpen && (
                    <Paper
                      elevation={4}
                      sx={{
                        position: 'absolute',
                        top: 'calc(100% + 6px)',
                        left: 0,
                        right: 0,
                        minWidth: 240,
                        maxHeight: 300,
                        overflowY: 'auto',
                        zIndex: 1400,
                        borderRadius: '0.6rem',
                        border: '1px solid',
                        borderColor: 'grey.200',
                      }}
                    >
                      {filteredNavItems.length > 0 ? (
                        <List dense disablePadding>
                          {filteredNavItems.map((item) => (
                            <ListItemButton
                              key={item.path}
                              onClick={() => handleNavigate(item.path)}
                            >
                              <ListItemIcon sx={{ minWidth: 34, color: 'primary.main' }}>
                                {item.icon}
                              </ListItemIcon>
                              <ListItemText
                                primary={item.title}
                                primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }}
                              />
                            </ListItemButton>
                          ))}
                        </List>
                      ) : (
                        <Box sx={{ p: 2, textAlign: 'center' }}>
                          <Typography variant="body2" color="text.secondary">
                            No matching pages
                          </Typography>
                        </Box>
                      )}
                    </Paper>
                  )}
                </Box>
              </ClickAwayListener>

              {/* Notification Bell */}
              <IconButton
                aria-label="Notifications"
                onClick={(e) => setNotifAnchor(e.currentTarget)}
                sx={{
                  padding: '.5rem',
                  borderRadius: '.5rem',
                  bgcolor: 'rgba(162, 161, 168, 0.10)',
                  color: 'text.primary',
                }}
              >
                <Badge badgeContent={badgeCount} color="primary" max={9}>
                  <NotificationsNoneIcon />
                </Badge>
              </IconButton>

              <Popover
                open={Boolean(notifAnchor)}
                anchorEl={notifAnchor}
                onClose={() => setNotifAnchor(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{
                  paper: {
                    sx: {
                      mt: 1,
                      width: 340,
                      maxHeight: 420,
                      borderRadius: '0.75rem',
                      overflow: 'hidden',
                    },
                  },
                }}
              >
                <Box sx={{ px: 2, py: 1.5, bgcolor: '#F8FAFC', borderBottom: '1px solid', borderColor: 'grey.200' }}>
                  <Stack justifyContent='space-between' alignItems='center'>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {isAdmin ? 'Pending Approvals' : 'Recent Request Updates'}
                    </Typography>
                    <Chip
                      size="small"
                      label={`${notifications.length} item${notifications.length === 1 ? '' : 's'}`}
                      color={notifications.length > 0 ? 'primary' : 'default'}
                    />
                  </Stack>
                </Box>
                {notifications.length > 0 ? (
                  <List dense disablePadding sx={{ maxHeight: 340, overflowY: 'auto' }}>
                    {notifications.map((item, idx) => (
                      <React.Fragment key={item.id}>
                        <ListItemButton
                          onClick={() => {
                            setNotifAnchor(null);
                            router.push(item.href);
                          }}
                          sx={{ py: 1.25, px: 2 }}
                        >
                          <ListItemText
                            primary={
                              <Stack justifyContent='space-between' alignItems='center' gap={1}>
                                <Typography variant="body2" fontWeight={600} noWrap sx={{ maxWidth: 185 }}>
                                  {item.title}
                                </Typography>
                                <Chip
                                  label={item.status}
                                  size="small"
                                  color={statusChipColor(item.status)}
                                  sx={{ height: 20, fontSize: '0.7rem' }}
                                />
                              </Stack>
                            }
                            secondary={
                              <Typography variant="caption" color="text.secondary">
                                {item.category}
                                {item.createdAt ? ` · ${dayjs(item.createdAt).format('MMM D, YYYY')}` : ''}
                              </Typography>
                            }
                          />
                        </ListItemButton>
                        {idx < notifications.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ p: 3, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      You&apos;re all caught up — no pending items.
                    </Typography>
                  </Box>
                )}
              </Popover>

              {/* Profile Dropdown */}
              <MenuButton
                buttonTitle={
                  <Stack
                    sx={{
                      border: '1.5px solid',
                      padding: '0 0.5rem',
                      borderRadius: '0.5rem',
                      borderColor: 'grey.400',
                      boxShadow: 'none',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1.5rem',
                    }}
                  >
                    <Box
                      display='flex'
                      alignItems='center'
                      gap='0.5rem'
                      color='text.primary'
                    >
                      {
                        user?.profileImage?.secure_url ?
                          <Image
                            alt="profile-image"
                            src={user.profileImage.secure_url}
                            height={500}
                            width={500}
                            className="size-8 rounded-md object-cover"
                          /> :
                          <Image
                            alt="profile-image"
                            src={assets.images.userPlaceholderImage}
                            height={500}
                            width={500}
                            className="size-8 rounded-md object-cover"
                          />
                      }
                      <Box textAlign='left'>
                        <Typography fontWeight='600'>
                          {user ? `${user.firstName} ${user.lastName}` : ''}
                        </Typography>
                        <Typography
                          fontSize='0.75rem'
                          color="text.secondary"
                          fontWeight='300'
                        >
                          {
                            user?.profileData?.designation
                              ? capitalizeLetter(user.profileData.designation.split('_').join(' '))
                              : ''
                          }
                        </Typography>
                      </Box>
                    </Box>
                    <KeyboardArrowDownIcon sx={{ color: 'text.primary' }} />
                  </Stack>
                }
                menuList={[
                  {
                    onClick: () => setProfileOpen(true),
                    list: (
                      <Stack gap='.5rem' alignItems='center'>
                        <ListItemIcon>
                          <AccountCircleIcon />
                        </ListItemIcon>
                        Profile
                      </Stack>
                    ),
                  },
                  {
                    onClick: () => {
                      setPasswordError(null);
                      setSettingsOpen(true);
                    },
                    list: (
                      <Stack gap='.5rem' alignItems='center'>
                        <ListItemIcon>
                          <Settings />
                        </ListItemIcon>
                        Settings
                      </Stack>
                    ),
                  },
                  {
                    list: (
                      <Stack gap='.5rem' alignItems='center'>
                        <LogoutButton />
                      </Stack>
                    ),
                  },
                ]}
              />
            </Stack>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Profile Modal */}
      <Dialog open={profileOpen} onClose={() => setProfileOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>My Profile</DialogTitle>
        <DialogContent dividers>
          {user ? (
            <Stack direction="column" gap={2}>
              <Stack alignItems="center" gap={2}>
                <Image
                  alt="profile-avatar"
                  src={user?.profileImage?.secure_url || assets.images.userPlaceholderImage}
                  height={72}
                  width={72}
                  className="size-16 rounded-xl object-cover border"
                />
                <Box>
                  <Typography variant="h6" fontWeight={600}>
                    {user.firstName} {user.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user.email}
                  </Typography>
                  <Chip
                    label={capitalizeLetter((user.role || '').split('_').join(' '))}
                    size="small"
                    color="primary"
                    sx={{ mt: 0.75 }}
                  />
                </Box>
              </Stack>

              <Divider />

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="caption" color="text.secondary">Employee ID</Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {user.profileData?.employeeId || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Department</Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {user.profileData?.department
                      ? capitalizeLetter(user.profileData.department.split('_').join(' '))
                      : 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Designation</Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {user.profileData?.designation
                      ? capitalizeLetter(user.profileData.designation.split('_').join(' '))
                      : 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Employment Type</Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {user.profileData?.employeeType
                      ? capitalizeLetter(user.profileData.employeeType.split('_').join(' '))
                      : 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Mobile</Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {user.profileData?.mobile || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">Office Location</Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {user.profileData?.officeLocation || 'N/A'}
                  </Typography>
                </Box>
                {user.profileData?.joiningDate && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">Joining Date</Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {dayjs(user.profileData.joiningDate).format('MMMM D, YYYY')}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Stack>
          ) : (
            <Typography variant="body2" color="text.secondary">
              Loading profile details...
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            variant="outlined"
            onClick={() => {
              setProfileOpen(false);
              setPasswordError(null);
              setSettingsOpen(true);
            }}
          >
            Change Password
          </Button>
          <Button onClick={() => setProfileOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Settings / Change Password Modal */}
      <Dialog open={settingsOpen} onClose={() => setSettingsOpen(false)} maxWidth="xs" fullWidth>
        <form onSubmit={handlePasswordSubmit}>
          <DialogTitle sx={{ fontWeight: 600 }}>Account Settings — Change Password</DialogTitle>
          <DialogContent dividers>
            <Stack direction="column" gap={2} sx={{ pt: 0.5 }}>
              {passwordError && <Alert severity="error">{passwordError}</Alert>}
              <TextField
                label="Current Password"
                type={showPasswords ? 'text' : 'password'}
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                fullWidth
                size="small"
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setShowPasswords((prev) => !prev)}
                        edge="end"
                        aria-label="Toggle password visibility"
                      >
                        {showPasswords ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                label="New Password"
                type={showPasswords ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                fullWidth
                size="small"
                required
                helperText="Minimum 6 characters"
              />
              <TextField
                label="Confirm New Password"
                type={showPasswords ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                fullWidth
                size="small"
                required
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button variant="outlined" onClick={() => setSettingsOpen(false)} disabled={isResettingPassword}>
              Cancel
            </Button>
            <Button type="submit" disabled={isResettingPassword}>
              {isResettingPassword ? 'Updating...' : 'Update Password'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
}
