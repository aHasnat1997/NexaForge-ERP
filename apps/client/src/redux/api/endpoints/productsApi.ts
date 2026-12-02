import { baseApi } from '../baseApi';

const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      { success: boolean; data: unknown[]; meta?: { page: number; limit: number; total: number } },
      { page?: number; limit?: number; search?: string; status?: string }
    >({
      query: (params) => ({ url: '/product', params }),
      providesTags: ['Product'],
    }),
    getProduct: builder.query<{ success: boolean; data: unknown }, string>({
      query: (id) => `/product/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Product', id }],
    }),
    createProduct: builder.mutation<{ success: boolean; data: unknown }, Record<string, unknown>>({
      query: (body) => ({ url: '/product', method: 'POST', body }),
      invalidatesTags: ['Product'],
    }),
    updateProduct: builder.mutation<
      { success: boolean; data: unknown },
      { id: string; data: Record<string, unknown> }
    >({
      query: ({ id, data }) => ({ url: `/product/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: (_r, _e, { id }) => [{ type: 'Product', id }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
} = productsApi;
