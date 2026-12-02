import { baseApi } from '../baseApi';

const applicationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getApplications: builder.query<
      { success: boolean; data: unknown[]; meta?: { page: number; limit: number; total: number } },
      { page?: number; limit?: number; status?: string; type?: string }
    >({
      query: (params) => ({ url: '/application', params }),
      providesTags: ['Application'],
    }),
    createApplication: builder.mutation<
      { success: boolean; data: unknown },
      Record<string, unknown>
    >({
      query: (body) => ({ url: '/application', method: 'POST', body }),
      invalidatesTags: ['Application'],
    }),
    approveApplication: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/application/${id}/approve`, method: 'PATCH' }),
      invalidatesTags: ['Application'],
    }),
    rejectApplication: builder.mutation<
      { success: boolean },
      { id: string; declineReason: string }
    >({
      query: ({ id, declineReason }) => ({
        url: `/application/${id}/reject`,
        method: 'PATCH',
        body: { declineReason },
      }),
      invalidatesTags: ['Application'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetApplicationsQuery,
  useCreateApplicationMutation,
  useApproveApplicationMutation,
  useRejectApplicationMutation,
} = applicationsApi;
