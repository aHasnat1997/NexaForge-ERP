'use client';

import { Box, Button, Pagination, Stack } from "@mui/material";
import Link from "next/link";
import EditIcon from "@/assets/icons/edit.svg";
import ProjectCard from "../../../components/ui/ProjectCard";
import { dateFormate } from "@/utils/dateFormate";
import { useAllProjectsQuery } from "@/redux/api/endpoints/projectsApi";
import { TProject } from "@/types";
import { useEffect, useState } from "react";
import DataNotFound from "@/app/(dashboard)/components/ui/DataNotFound";
import TableSearchInput from "@/app/(dashboard)/components/ui/TableSearchInput";
import useDebounce from "@/hooks/useDebounce";

export default function AllProjects() {
  const limit = 6;
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const queryParams: Record<string, string | number> = { page, limit };
  if (debouncedSearch.trim()) queryParams.searchTerm = debouncedSearch.trim();

  const { data: projectData, isLoading, isFetching, isError } = useAllProjectsQuery(queryParams);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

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
          placeholder="Search projects..."
        />
        <Link href='/dashboard/admin/all-projects/add-new-project'>
          <Button>
            <Stack gap='.5rem' alignItems='center'>
              <EditIcon /> Add Project
            </Stack>
          </Button>
        </Link>
      </Stack>
      <Stack flexWrap='wrap' gap='1rem'>
        {
          isError || projectData?.data.length === 0 ? <DataNotFound /> :
            isLoading || isFetching ? Array.from({ length: limit || 10 }).map((_, i) => <Box key={i} width='49%'>
              <ProjectCard
                cardTitle=''
                cardSubTitle=''
                detailsInfoPath=''
                clientFullName=''
                clientImage={null}
                projectManagerFullName=''
                projectManagerImage={null}
                startDate=''
                endDate=''
                status=''
                isLoading={isLoading || isFetching}
              />
            </Box>) :
              projectData ? projectData?.data.map((data: TProject, i: number) => <Box
                key={i}
                width='49%'
              >
                <ProjectCard
                  cardTitle={data?.projectName}
                  cardSubTitle={`${data?.engineers?.length + 2} Members`}
                  detailsInfoPath={`/dashboard/admin/all-projects/${data?.id}`}
                  clientFullName={`${data.client.user.firstName} ${data?.client?.user?.lastName}`}
                  clientImage={`${data?.client?.user.profileImage?.secure_url}`}
                  projectManagerFullName={`${data?.projectManager?.user?.firstName} ${data?.projectManager?.user?.lastName}`}
                  projectManagerImage={`${data?.engineers?.length + 2}`}
                  startDate={`${dateFormate(data?.startDate)}`}
                  endDate={`${dateFormate(data?.estimatedEndDate)}`}
                  status={`${data.status}`}
                />
              </Box>) :
                <></>
        }
      </Stack>
      <Stack alignItems='center' justifyContent='center' mt='2rem'>
        <Pagination
          count={projectData?.mete?.totalPage}
          page={page}
          onChange={handleChange}
          color="primary"
        />
      </Stack>
    </Box>
  );
};
