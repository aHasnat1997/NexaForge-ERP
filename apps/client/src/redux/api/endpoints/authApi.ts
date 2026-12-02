import { baseApi } from '../baseApi';

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<
      { success: boolean; data: { accessToken: string; user: Record<string, unknown> } },
      { email: string; password: string }
    >({
      query: (body) => ({ url: '/user/login', method: 'POST', body }),
    }),
    getMe: builder.query<{ success: boolean; data: Record<string, unknown> }, void>({
      query: () => '/user/me',
      providesTags: ['User'],
    }),
    changePassword: builder.mutation<
      { success: boolean; message: string },
      { currentPassword: string; newPassword: string }
    >({
      query: (body) => ({ url: '/user/change-password', method: 'PATCH', body }),
    }),
    forgotPassword: builder.mutation<{ success: boolean; message: string }, { email: string }>({
      query: (body) => ({ url: '/user/forgot-password', method: 'POST', body }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useLoginMutation,
  useGetMeQuery,
  useChangePasswordMutation,
  useForgotPasswordMutation,
} = authApi;
