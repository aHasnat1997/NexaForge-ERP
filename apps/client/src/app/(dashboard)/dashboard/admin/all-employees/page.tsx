'use client';

import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Popover,
  Select,
  Snackbar,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from 'react';
import NFDataTable from "../../../components/ui/NFDataTable";
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@/assets/icons/add-circle.svg';
import FilterIcon from '@/assets/icons/filter.svg';
import Link from "next/link";
import ViewIcon from "@/assets/icons/view.svg";
import TrashIcon from "@/assets/icons/trash.svg";
import { useAllEmployeesQuery, useSoftDeleteEmployeeMutation } from "@/redux/api/endpoints/employeesApi";
import { useLoggedInUserInfoQuery } from "@/redux/api/endpoints/authApi";
import { TEmployeeData } from "@/types";
import DataNotFound from "@/app/(dashboard)/components/ui/DataNotFound";
import MenuButton from "@/components/menuButton";
import capitalizeLetter from "@/utils/capitalizeLetter";
import useDebounce from "@/hooks/useDebounce";

const ROLE_OPTIONS = ['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER', 'ENGINEER'];
const DEPARTMENT_OPTIONS = [
  'ADMIN',
  'CIVIL',
  'MARIN',
  'ENGINEERING',
  'SHIPBUILDING_AND_DOCKYARD',
  'SHIPPING',
];
const EMPLOYEE_TYPE_OPTIONS = [
  'FULL_TIME',
  'PART_TIME',
  'CONTRACTUAL',
  'PERMANENT',
  'INTERN',
  'FREELANCER',
  'TRAINEE',
  'CASUAL',
  'INDEPENDENT',
  'TEMPORARY',
];

export default function AllEmployees() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  // Filter state
  const [filterAnchor, setFilterAnchor] = useState<HTMLElement | null>(null);
  const [roleFilter, setRoleFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [employeeTypeFilter, setEmployeeTypeFilter] = useState('');

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<TEmployeeData | null>(null);
  const [toast, setToast] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const { data: meData } = useLoggedInUserInfoQuery(undefined);
  const currentUserId = meData?.data?.id;

  const [softDeleteEmployee, { isLoading: isDeleting }] = useSoftDeleteEmployeeMutation();

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, roleFilter, departmentFilter, employeeTypeFilter]);

  const queryParams: Record<string, string | number> = { page, limit };
  if (debouncedSearch.trim()) queryParams.searchTerm = debouncedSearch.trim();
  if (roleFilter) queryParams.role = roleFilter;
  if (departmentFilter) queryParams.department = departmentFilter;
  if (employeeTypeFilter) queryParams.employeeType = employeeTypeFilter;

  const { data: employeesData, isLoading, isFetching, isError } = useAllEmployeesQuery(queryParams);

  const activeFilterCount = [roleFilter, departmentFilter, employeeTypeFilter].filter(Boolean).length;

  const handleClearFilters = () => {
    setRoleFilter('');
    setDepartmentFilter('');
    setEmployeeTypeFilter('');
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res: any = await softDeleteEmployee({ userId: deleteTarget.id, isDeleted: true });
      if (res?.data?.success) {
        setToast({
          open: true,
          message: `${deleteTarget.firstName} ${deleteTarget.lastName} has been removed.`,
          severity: 'success',
        });
        setDeleteTarget(null);
      } else {
        setToast({
          open: true,
          message: res?.error?.data?.message || res?.data?.message || 'Failed to delete employee.',
          severity: 'error',
        });
      }
    } catch {
      setToast({
        open: true,
        message: 'Failed to delete employee. Please try again.',
        severity: 'error',
      });
    }
  };

  return (
    <Box sx={{
      border: '.5px solid',
      borderColor: 'grey.400',
      borderRadius: '1rem',
      overflow: 'hidden',
      padding: '1.5rem',
    }}>
      <Stack justifyContent='space-between' flexWrap='wrap' gap='1rem'>
        <Stack
          border='1.5px solid'
          borderColor='grey.400'
          color='text.primary'
          borderRadius='0.5rem'
          alignItems='center'
          padding='0 .5rem'
          gap='.5rem'
        >
          <Box color='#16151C' display='flex' alignItems='center'>
            <SearchIcon />
          </Box>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name or email..."
            aria-label="Search employees"
            className="focus:outline-none bg-transparent"
          />
          {searchInput && (
            <IconButton
              size="small"
              onClick={() => setSearchInput('')}
              aria-label="Clear search"
              sx={{ p: 0.25 }}
            >
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          )}
        </Stack>
        <Stack gap='.5rem'>
          <MenuButton
            buttonTitle={
              <Button>
                <Stack gap='.5rem' alignItems='center'>
                  <AddIcon /> Add New Employee
                </Stack>
              </Button>
            }
            menuList={[
              {
                list: <Link
                  className="w-full"
                  href={`/dashboard/admin/all-employees/add-new-employee/admin`}
                >
                  Admin
                </Link>,
              },
              {
                list: <Link
                  className="w-full"
                  href='/dashboard/admin/all-employees/add-new-employee/project-manager'
                >
                  Project Manager
                </Link>,
              },
              {
                list: <Link
                  className="w-full"
                  href='/dashboard/admin/all-employees/add-new-employee/engineer'
                >
                  Engineer
                </Link>,
              },
            ]}
          />
          <Button
            variant={activeFilterCount > 0 ? "contained" : "outlined"}
            onClick={(e) => setFilterAnchor(e.currentTarget)}
          >
            <Stack gap='.5rem' alignItems='center'>
              <FilterIcon />
              <span>{activeFilterCount > 0 ? `Filter (${activeFilterCount})` : 'Filter'}</span>
            </Stack>
          </Button>
        </Stack>
      </Stack>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <Stack gap={1} alignItems="center" flexWrap="wrap" sx={{ mt: 2 }}>
          <Typography variant="caption" color="text.secondary">
            Active filters:
          </Typography>
          {roleFilter && (
            <Chip
              size="small"
              label={`Role: ${capitalizeLetter(roleFilter.split('_').join(' '))}`}
              onDelete={() => setRoleFilter('')}
              color="primary"
              variant="outlined"
            />
          )}
          {departmentFilter && (
            <Chip
              size="small"
              label={`Department: ${capitalizeLetter(departmentFilter.split('_').join(' '))}`}
              onDelete={() => setDepartmentFilter('')}
              color="primary"
              variant="outlined"
            />
          )}
          {employeeTypeFilter && (
            <Chip
              size="small"
              label={`Type: ${capitalizeLetter(employeeTypeFilter.split('_').join(' '))}`}
              onDelete={() => setEmployeeTypeFilter('')}
              color="primary"
              variant="outlined"
            />
          )}
          <Button size="small" variant="text" onClick={handleClearFilters}>
            Clear all
          </Button>
        </Stack>
      )}

      {/* Filter Popover */}
      <Popover
        open={Boolean(filterAnchor)}
        anchorEl={filterAnchor}
        onClose={() => setFilterAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: { p: 2.5, mt: 1, width: 300, borderRadius: '0.75rem' },
          },
        }}
      >
        <Stack direction="column" gap={2}>
          <Stack justifyContent="space-between" alignItems="center">
            <Typography variant="subtitle1" fontWeight={600}>
              Filter Employees
            </Typography>
            {activeFilterCount > 0 && (
              <Button size="small" variant="text" onClick={handleClearFilters}>
                Reset
              </Button>
            )}
          </Stack>

          <FormControl fullWidth size="small">
            <InputLabel id="filter-role-label">Role</InputLabel>
            <Select
              labelId="filter-role-label"
              label="Role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <MenuItem value="">All Roles</MenuItem>
              {ROLE_OPTIONS.map((role) => (
                <MenuItem key={role} value={role}>
                  {capitalizeLetter(role.split('_').join(' '))}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel id="filter-dept-label">Department</InputLabel>
            <Select
              labelId="filter-dept-label"
              label="Department"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <MenuItem value="">All Departments</MenuItem>
              {DEPARTMENT_OPTIONS.map((dept) => (
                <MenuItem key={dept} value={dept}>
                  {capitalizeLetter(dept.split('_').join(' '))}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel id="filter-type-label">Employee Type</InputLabel>
            <Select
              labelId="filter-type-label"
              label="Employee Type"
              value={employeeTypeFilter}
              onChange={(e) => setEmployeeTypeFilter(e.target.value)}
            >
              <MenuItem value="">All Types</MenuItem>
              {EMPLOYEE_TYPE_OPTIONS.map((type) => (
                <MenuItem key={type} value={type}>
                  {capitalizeLetter(type.split('_').join(' '))}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button fullWidth onClick={() => setFilterAnchor(null)}>
            Apply Filters
          </Button>
        </Stack>
      </Popover>

      <Box>
        {
          isLoading || employeesData ? <NFDataTable
            data={employeesData?.data}
            columns={[
              {
                label: 'Employee ID',
                field: (row: TEmployeeData) => row?.employeeInfo?.employeeId,
              },
              {
                label: "Name",
                field: (row: TEmployeeData) => (row.firstName + ' ' + row.lastName),
                isSortable: true,
              },
              {
                label: 'Email',
                field: (row: TEmployeeData) => row.email,
                isSortable: true,
              },
              {
                label: "Department",
                field: (row: TEmployeeData) =>
                  row?.employeeInfo?.department
                    ? capitalizeLetter(row.employeeInfo.department.split('_').join(' '))
                    : 'N/A',
              },
              {
                label: "Employee Type",
                field: (row: TEmployeeData) =>
                  row?.employeeInfo?.employeeType
                    ? capitalizeLetter(row.employeeInfo.employeeType.split('_').join(' '))
                    : 'N/A',
              },
            ]}
            page={page}
            limit={limit}
            totalPages={employeesData?.mete?.totalPage}
            total={employeesData?.mete?.total}
            isLoading={isLoading || isFetching}
            onPageChange={setPage}
            onLimitChange={setLimit}
            actions={(row: TEmployeeData) => {
              const cannotDelete = row.role === 'SUPER_ADMIN' || row.id === currentUserId;
              return (
                <Stack gap='.2rem'>
                  <Link href={`/dashboard/admin/all-employees/${row.id}`}>
                    <Tooltip title="View details">
                      <IconButton sx={{ border: 'none', color: 'text.primary' }}>
                        <ViewIcon />
                      </IconButton>
                    </Tooltip>
                  </Link>
                  <Tooltip
                    title={
                      cannotDelete
                        ? 'Super Admin or your own account cannot be deleted'
                        : 'Delete employee'
                    }
                  >
                    <span>
                      <IconButton
                        disabled={cannotDelete}
                        onClick={() => setDeleteTarget(row)}
                        sx={{ border: 'none', color: cannotDelete ? 'text.disabled' : 'error.main' }}
                        aria-label={`Delete ${row.firstName} ${row.lastName}`}
                      >
                        <TrashIcon />
                      </IconButton>
                    </span>
                  </Tooltip>
                </Stack>
              );
            }}
          /> :
            isError ? <DataNotFound /> :
              <></>
        }
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog open={Boolean(deleteTarget)} onClose={() => !isDeleting && setDeleteTarget(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Remove Employee</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to remove{' '}
            <strong>
              {deleteTarget?.firstName} {deleteTarget?.lastName}
            </strong>{' '}
            ({deleteTarget?.email})? They will no longer be able to access NexaForge ERP.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button variant="outlined" onClick={() => setDeleteTarget(null)} disabled={isDeleting}>
            Cancel
          </Button>
          <Button color="error" onClick={handleConfirmDelete} disabled={isDeleting}>
            {isDeleting ? 'Removing...' : 'Remove'}
          </Button>
        </DialogActions>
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
    </Box>
  );
}
