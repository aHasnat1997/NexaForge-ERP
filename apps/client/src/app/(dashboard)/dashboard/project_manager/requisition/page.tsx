'use client';

import { useEffect, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import NFDataTable from "../../../components/ui/NFDataTable";
import ViewIcon from "@/assets/icons/view.svg";
import ViewDialogs from "./components/viewDialog";
import { TRequisition } from "@/types";
import { useMyRequisitionsQuery } from "@/redux/api/endpoints/requisitionsApi";
import DataNotFound from "@/app/(dashboard)/components/ui/DataNotFound";
import TableSearchInput from "@/app/(dashboard)/components/ui/TableSearchInput";
import useDebounce from "@/hooks/useDebounce";
import CreateDialog from "./components/createDialog";

export default function Requisition() {
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<TRequisition | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const queryParams: Record<string, string | number> = { page, limit };
  if (debouncedSearch.trim()) queryParams.searchTerm = debouncedSearch.trim();

  const { data: requisitionData, isLoading, isFetching, isError } = useMyRequisitionsQuery(queryParams);

  const handleOpenModal = (row: TRequisition) => {
    setSelectedRow(row);
    setOpen(true);
  };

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
          placeholder="Search requisitions..."
        />

        <Box>
          <CreateDialog />
        </Box>
      </Stack>
      {
        isLoading || requisitionData ? <>
          <NFDataTable
            data={requisitionData?.data as TRequisition[]}
            columns={[
              { label: 'Request From', field: (row) => `${row.employee.firstName} ${row.employee.lastName}` },
              { label: 'Project Name', field: (row) => `${row.project.projectName}` },
              { label: 'Amount', field: (row) => `${row.amount}/=` },
              { label: "Status", field: (row) => `${row.status}` }
            ]}
            page={page}
            limit={limit}
            totalPages={requisitionData?.mete?.totalPage}
            total={requisitionData?.mete?.total}
            isLoading={isLoading || isFetching}
            onPageChange={setPage}
            onLimitChange={setLimit}
            actions={(row) => (
              <Stack gap='.2rem'>
                <Stack gap=".2rem">
                  <IconButton onClick={() => handleOpenModal(row)} sx={{ border: 'none', color: 'text.primary' }}>
                    <ViewIcon />
                  </IconButton>
                </Stack>
              </Stack>
            )}
          />
        </> :
          isError ? <DataNotFound /> :
            <></>
      }
      {
        open && <ViewDialogs open={open} setOpen={setOpen} data={selectedRow} />
      }
    </Box>
  );
};
