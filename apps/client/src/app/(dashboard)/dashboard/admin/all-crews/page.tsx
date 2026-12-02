'use client';

import { useEffect, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import AddCrew from "./dialogs/addCrew";
import NFDataTable from "@/app/(dashboard)/components/ui/NFDataTable";
import DataNotFound from "@/app/(dashboard)/components/ui/DataNotFound";
import TableSearchInput from "@/app/(dashboard)/components/ui/TableSearchInput";
import useDebounce from "@/hooks/useDebounce";
import TrashIcon from "@/assets/icons/trash.svg";
import { TCrew } from "@/types";
import { useAllCrewsQuery } from "@/redux/api/endpoints/crewsApi";
import ViewCrew from "./dialogs/viewCrew";
import UpdateCrew from "./dialogs/updateCrew";

export default function AllCrews() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const queryParams: Record<string, string | number> = { page, limit };
  if (debouncedSearch.trim()) queryParams.searchTerm = debouncedSearch.trim();

  const { data: crewData, isLoading, isFetching, isError } = useAllCrewsQuery(queryParams);

  return (
    <Box
      sx={{
        border: '.5px solid',
        borderColor: 'grey.400',
        borderRadius: '1rem',
        overflow: 'hidden',
        padding: '1.5rem'
      }}
    >
      <Stack justifyContent='space-between'>
        <TableSearchInput
          value={searchInput}
          onChange={setSearchInput}
          placeholder="Search crews..."
        />
        <Stack gap='1rem'>

          <Box>
            <AddCrew />
          </Box>
        </Stack>
      </Stack>

      <Box>
        {
          isLoading || crewData ? <NFDataTable
            data={crewData?.data as TCrew[]}
            columns={[
              { label: 'Crew Name', field: (row) => row.fullName },
              { label: 'Phone Number', field: (row) => row.phone },
              { label: 'NID No.', field: (row) => row.nid }
            ]}
            page={page}
            limit={limit}
            totalPages={crewData?.mete?.totalPage}
            total={crewData?.mete?.total}
            isLoading={isLoading || isFetching}
            onPageChange={setPage}
            onLimitChange={setLimit}
            actions={(row) => (
              <Stack gap='.2rem'>
                <Box>
                  <ViewCrew payload={row} />
                </Box>
                <Box>
                  <UpdateCrew payload={row} />
                </Box>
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
    </Box>
  );
};
