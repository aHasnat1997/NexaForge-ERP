'use client';

import { useEffect, useState } from "react";
import { Box, Button, IconButton, Stack } from "@mui/material";
import Link from "next/link";
import AddIcon from '@/assets/icons/add-circle.svg';
import NFDataTable from "../../../components/ui/NFDataTable";
import ViewIcon from "@/assets/icons/view.svg";
import TrashIcon from "@/assets/icons/trash.svg";
import { useAllClientsQuery } from "@/redux/api/endpoints/clientsApi";
import { TClient } from "@/types";
import DataNotFound from "@/app/(dashboard)/components/ui/DataNotFound";
import TableSearchInput from "@/app/(dashboard)/components/ui/TableSearchInput";
import useDebounce from "@/hooks/useDebounce";

export default function Clients() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const queryParams: Record<string, string | number> = { page, limit };
  if (debouncedSearch.trim()) queryParams.searchTerm = debouncedSearch.trim();

  const { data: clientData, isLoading, isFetching, isError } = useAllClientsQuery(queryParams);

  return (
    <Box sx={{
      border: '.5px solid',
      borderColor: 'grey.400',
      borderRadius: '1rem',
      overflow: 'hidden',
      padding: '1.5rem'
    }}>
      <Stack justifyContent='space-between'>
        <TableSearchInput
          value={searchInput}
          onChange={setSearchInput}
          placeholder="Search clients..."
        />
        <Link href='/dashboard/admin/all-clients/add-new-client'>
          <Button>
            <Stack gap='.5rem' alignItems='center'>
              <AddIcon /> Add Client
            </Stack>
          </Button>
        </Link>
      </Stack>
      {
        isLoading || clientData ? <NFDataTable
          data={clientData?.data}
          columns={[
            { label: 'Client Name', field: (row: TClient) => (row.user.firstName + ' ' + row.user.lastName) },
            { label: 'Email', field: (row: TClient) => row.user.email },
            { label: 'Mobile', field: (row: TClient) => row.mobile },
            { label: "Total Project", field: (row: TClient) => row.projects.length }
          ]}
          page={page}
          limit={limit}
          totalPages={clientData?.mete?.totalPage}
          total={clientData?.mete?.total}
          isLoading={isLoading || isFetching}
          onPageChange={setPage}
          onLimitChange={setLimit}
          actions={(row: TClient) => (
            <Stack gap='.2rem'>
              <Link href={`/dashboard/admin/all-clients/${row.id}`}>
                <IconButton sx={{ border: 'none', color: 'text.primary' }}>
                  <ViewIcon />
                </IconButton>
              </Link>
              <IconButton sx={{ border: 'none', color: 'text.primary' }}>
                <TrashIcon />
              </IconButton>
            </Stack>
          )}
        /> :
          isError ? <DataNotFound /> :
            <></>
      }
    </Box>
  );
};
