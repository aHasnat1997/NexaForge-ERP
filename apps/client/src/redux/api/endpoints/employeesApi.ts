import { baseApi } from '../baseApi';

const employeesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployees: builder.query<
      { success: boolean; data: unknown[]; meta?: { page: number; limit: number; total: number } },
      { page?: number; limit?: number; search?: string; role?: string }
    >({
      query: (params) => ({ url: '/admin', params }),
      providesTags: ['Admin'],
    }),
    getEmployee: builder.query<{ success: boolean; data: unknown }, string>({
      query: (id) => `/admin/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Admin', id }],
    }),
    createEmployee: builder.mutation<{ success: boolean; data: unknown }, Record<string, unknown>>({
      query: (body) => ({ url: '/admin', method: 'POST', body }),
      invalidatesTags: ['Admin'],
    }),
    updateEmployee: builder.mutation<
      { success: boolean; data: unknown },
      { id: string; data: Record<string, unknown> }
    >({
      query: ({ id, data }) => ({ url: `/admin/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: (_r, _e, { id }) => [{ type: 'Admin', id }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetEmployeesQuery,
  useGetEmployeeQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
} = employeesApi;
