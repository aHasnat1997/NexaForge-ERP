'use client';

import { useEffect, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import Link from "next/link";
import NFDataTable from "@/app/(dashboard)/components/ui/NFDataTable";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useAllRequestProductsQuery } from "@/redux/api/endpoints/requestProductsApi";
import DataNotFound from "@/app/(dashboard)/components/ui/DataNotFound";
import TableSearchInput from "@/app/(dashboard)/components/ui/TableSearchInput";
import useDebounce from "@/hooks/useDebounce";
import { TRequestProducts } from "@/types/requestProducts.type";
import { dateFormate } from "@/utils/dateFormate";
import ViewDialogs from "./components/viewDialog";

export default function AllProductRequest() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const queryParams: Record<string, string | number> = { page, limit };
  if (debouncedSearch.trim()) queryParams.searchTerm = debouncedSearch.trim();

  const { data: productsRequestData, isLoading, isFetching, isError } = useAllRequestProductsQuery(queryParams);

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
          placeholder="Search requests..."
        />
        <Link href='/dashboard/admin/all-products'>
          <IconButton>
            <ArrowBackIcon />
          </IconButton>
        </Link>
      </Stack>
      <Box mt='1.5rem'>
        {
          isLoading || productsRequestData ? <NFDataTable
            data={productsRequestData?.data as TRequestProducts[]}
            columns={[
              { label: 'Equipment Name', field: (row) => row.product.equipmentName },
              { label: 'Project Name', field: (row) => row.project.projectName },
              { label: 'Starting Date', field: (row) => dateFormate(row.startDate) },
              { label: 'End Date', field: (row) => dateFormate(row.endDate) },
              { label: 'Status', field: (row) => row.status }
            ]}
            page={page}
            limit={limit}
            totalPages={productsRequestData?.mete?.totalPage}
            total={productsRequestData?.mete?.total}
            onPageChange={setPage}
            onLimitChange={setLimit}
            isLoading={isLoading || isFetching}
            actions={(row) => (
              <>
                <ViewDialogs data={row} />
              </>
            )}
          /> :
            isError ? <DataNotFound /> :
              <></>
        }
      </Box>
    </Box>
  );
};
