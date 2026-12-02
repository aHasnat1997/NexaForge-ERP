import { baseApi } from '../baseApi';

const clientsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getClients: builder.query<
      { success: boolean; data: unknown[]; meta?: { page: number; limit: number; total: number } },
      { page?: number; limit?: number; search?: string }
    >({
      query: (params) => ({ url: '/client', params }),
      providesTags: ['Client'],
    }),
    getClient: builder.query<{ success: boolean; data: unknown }, string>({
      query: (id) => `/client/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Client', id }],
    }),
    createClient: builder.mutation<{ success: boolean; data: unknown }, Record<string, unknown>>({
      query: (body) => ({ url: '/client', method: 'POST', body }),
      invalidatesTags: ['Client'],
    }),
  }),
  overrideExisting: false,
});

export const { useGetClientsQuery, useGetClientQuery, useCreateClientMutation } = clientsApi;
