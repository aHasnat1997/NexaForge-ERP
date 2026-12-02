'use client';

import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import EditIcon from "@/assets/icons/edit.svg";
import TrashIcon from "@/assets/icons/trash.svg";
import RequestIcon from "@/assets/icons/application.svg";
import Link from "next/link";
import NFDataTable from "../../../components/ui/NFDataTable";
import ViewProductDialogs from "@/app/(dashboard)/components/ProductViewDialog";
import { useAllProductsQuery } from "@/redux/api/endpoints/productsApi";
import DataNotFound from "@/app/(dashboard)/components/ui/DataNotFound";
import TableSearchInput from "@/app/(dashboard)/components/ui/TableSearchInput";
import useDebounce from "@/hooks/useDebounce";
import { TProduct } from "@/types";

type TProductCategory = 'CIVIL' | 'MARIN' | 'ENGINEERING';
type TProductMetaData = {
  category: TProductCategory;
  title: string;
  assigned: string;
  unassigned: string;
  total: string;
};

export default function AllProduct() {
  const [currentCategory, setCurrentCategory] = useState<TProductCategory>('CIVIL');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, currentCategory]);

  const queryParams: Record<string, string | number> = { page, limit, category: currentCategory };
  if (debouncedSearch.trim()) queryParams.searchTerm = debouncedSearch.trim();

  const { data: productsData, isLoading, isFetching, isError } = useAllProductsQuery(queryParams);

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
          placeholder="Search equipment..."
        />
        <Stack gap='1rem'>
          <Link href='/dashboard/admin/all-products/all-product-request'>
            <Button variant='outlined'>
              <Stack gap='.5rem' alignItems='center'>
                <RequestIcon /> Product Request
              </Stack>
            </Button>
          </Link>
          <Link href='/dashboard/admin/all-products/add-new-product'>
            <Button>
              <Stack gap='.5rem' alignItems='center'>
                <EditIcon /> Add Equipment
              </Stack>
            </Button>
          </Link>
        </Stack>
      </Stack>

      <Stack alignItems='center' gap='1rem' mt='1.5rem'>
        {
          productsData && !isError ? productsData?.data?.productMetaData?.map((data: TProductMetaData) => <Box
            key={data.category}
            component='div'
            sx={{
              width: '100%',
              padding: '1rem',
              border: '1px solid',
              borderRadius: '.8rem',
              borderColor: data.category === currentCategory ? 'primary.main' : 'transparent',
              cursor: 'pointer'
            }}
            onClick={() => setCurrentCategory(data.category as TProductCategory)}
          >
            <Box>
              <Typography fontSize='1.25rem' fontWeight={700}>
                {data.title}
              </Typography>
              <Typography color='text.secondary'>
                {data.total} Equipment&apos;s
              </Typography>
            </Box>
            <Stack justifyContent='space-between' mt='1.5rem'>
              <Typography color='text.secondary'>
                <Typography fontWeight={700} component='span'>
                  {data.assigned}
                </Typography> Assigned
              </Typography>
              <Typography color='text.secondary'>
                <Typography fontWeight={700} component='span'>
                  {data.unassigned}
                </Typography> Unassigned
              </Typography>
            </Stack>
          </Box>) :
            <></>
        }
      </Stack>

      <Box mt='1.5rem'>
        <Typography fontSize='1.25rem' fontWeight={700} mb='.8rem'>
          {
            currentCategory === 'CIVIL' ? 'Civil Products' :
              currentCategory === 'MARIN' ? 'Marine Products' :
                currentCategory === 'ENGINEERING' ? 'Engineering Products' :
                  ''
          }
        </Typography>
        {
          isLoading || productsData ? <NFDataTable
            data={productsData?.data?.products as TProduct[]}
            columns={[
              { label: 'Equipment ID', field: (row) => row.equipmentId },
              { label: 'Equipment Name', field: (row) => row.equipmentName },
              { label: 'Brand Name', field: (row) => row.brandName },
              { label: 'Model', field: (row) => row.model },
              { label: 'Status', field: (row) => row.status }
            ]}
            page={page}
            limit={limit}
            totalPages={productsData?.mete?.totalPage}
            total={productsData?.mete?.total}
            isLoading={isLoading || isFetching}
            onPageChange={setPage}
            onLimitChange={setLimit}
            actions={(row) => (
              <Stack gap='.2rem'>
                <Box>
                  <ViewProductDialogs data={row as unknown as TProduct} />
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
