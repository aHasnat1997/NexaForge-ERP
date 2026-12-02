import { baseApi } from '../baseApi';

const requisitionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRequisitions: builder.query<
      { success: boolean; data: unknown[]; meta?: { page: number; limit: number; total: number } },
      { page?: number; limit?: number; status?: string }
    >({
      query: (params) => ({ url: '/requisition', params }),
      providesTags: ['Requisition'],
    }),
    createRequisition: builder.mutation<
      { success: boolean; data: unknown },
      Record<string, unknown>
    >({
      query: (body) => ({ url: '/requisition', method: 'POST', body }),
      invalidatesTags: ['Requisition'],
    }),
    approveRequisition: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/requisition/${id}/approve`, method: 'PATCH' }),
      invalidatesTags: ['Requisition'],
    }),
    rejectRequisition: builder.mutation<
      { success: boolean },
      { id: string; declineReason: string }
    >({
      query: ({ id, declineReason }) => ({
        url: `/requisition/${id}/reject`,
        method: 'PATCH',
        body: { declineReason },
      }),
      invalidatesTags: ['Requisition'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetRequisitionsQuery,
  useCreateRequisitionMutation,
  useApproveRequisitionMutation,
  useRejectRequisitionMutation,
} = requisitionsApi;
