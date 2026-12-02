import { baseApi } from "../baseApi";

const employeesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    allEmployees: build.query({
      query: (params) => ({
        method: "GET",
        url: "/admin/employee/all",
        params,
      }),
      providesTags: ["employees"],
    }),

    allProjectManagers: build.query({
      query: (params) => ({
        method: "GET",
        url: "/project-manager/all",
        params,
      }),
      providesTags: ["employees"],
    }),

    allEngineers: build.query({
      query: (params) => ({
        method: "GET",
        url: "/engineer/all",
        params,
      }),
      providesTags: ["employees"],
    }),

    singleEmployees: build.query({
      query: (id) => ({
        method: "GET",
        url: `/admin/employee/${id}`,
      }),
      providesTags: ["employees"],
    }),

    crateAdmin: build.mutation({
      query: (data) => ({
        method: "POST",
        url: "/user/registration/admin",
        data: data,
      }),
      invalidatesTags: ["employees"],
    }),

    crateProjectManager: build.mutation({
      query: (data) => ({
        method: "POST",
        url: "/user/registration/project-manager",
        data: data,
      }),
      invalidatesTags: ["employees"],
    }),

    crateEngineer: build.mutation({
      query: (data) => ({
        method: "POST",
        url: "/user/registration/engineer",
        data: data,
      }),
      invalidatesTags: ["employees"],
    }),

    updateAdmin: build.mutation({
      query: ({ data, userId }) => ({
        method: "PATCH",
        url: `/admin/${userId}/update`,
        data: data,
      }),
      invalidatesTags: ["employees"],
    }),

    updateEngineer: build.mutation({
      query: ({ data, userId }) => ({
        method: "PATCH",
        url: `/engineer/${userId}/update`,
        data: data,
      }),
      invalidatesTags: ["employees"],
    }),

    updateProjectManager: build.mutation({
      query: ({ data, userId }) => ({
        method: "PATCH",
        url: `/project-manager/${userId}/update`,
        data: data,
      }),
      invalidatesTags: ["employees"],
    }),

    softDeleteEmployee: build.mutation({
      query: ({ userId, isDeleted = true }: { userId: string; isDeleted?: boolean }) => ({
        method: "DELETE",
        url: `/user/${userId}/soft-delete`,
        data: { isDeleted },
      }),
      invalidatesTags: ["employees", "dashboards"],
    }),
  }),
});

export const {
  useAllEmployeesQuery,
  useAllProjectManagersQuery,
  useAllEngineersQuery,
  useSingleEmployeesQuery,
  useCrateAdminMutation,
  useCrateProjectManagerMutation,
  useCrateEngineerMutation,
  useUpdateAdminMutation,
  useUpdateEngineerMutation,
  useUpdateProjectManagerMutation,
  useSoftDeleteEmployeeMutation,
} = employeesApi;
export default employeesApi;
