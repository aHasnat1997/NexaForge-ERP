import { baseApi } from '../baseApi';

const paymentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPayments: builder.query<
      { success: boolean; data: unknown[]; meta?: { page: number; limit: number; total: number } },
      { page?: number; limit?: number; status?: string }
    >({
      query: (params) => ({ url: '/payment', params }),
      providesTags: ['Payment'],
    }),
    createPayment: builder.mutation<{ success: boolean; data: unknown }, Record<string, unknown>>({
      query: (body) => ({ url: '/payment', method: 'POST', body }),
      invalidatesTags: ['Payment'],
    }),
    approvePayment: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/payment/${id}/approve`, method: 'PATCH' }),
      invalidatesTags: ['Payment'],
    }),
    rejectPayment: builder.mutation<
      { success: boolean },
      { id: string; declineReason: string }
    >({
      query: ({ id, declineReason }) => ({
        url: `/payment/${id}/reject`,
        method: 'PATCH',
        body: { declineReason },
      }),
      invalidatesTags: ['Payment'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPaymentsQuery,
  useCreatePaymentMutation,
  useApprovePaymentMutation,
  useRejectPaymentMutation,
} = paymentsApi;
