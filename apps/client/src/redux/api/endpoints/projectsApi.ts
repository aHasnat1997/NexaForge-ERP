import { baseApi } from '../baseApi';

const projectsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query<
      { success: boolean; data: unknown[]; meta?: { page: number; limit: number; total: number } },
      { page?: number; limit?: number; search?: string }
    >({
      query: (params) => ({ url: '/project', params }),
      providesTags: ['Project'],
    }),
    getProject: builder.query<{ success: boolean; data: unknown }, string>({
      query: (id) => `/project/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Project', id }],
    }),
    createProject: builder.mutation<{ success: boolean; data: unknown }, Record<string, unknown>>({
      query: (body) => ({ url: '/project', method: 'POST', body }),
      invalidatesTags: ['Project'],
    }),
    updateProject: builder.mutation<
      { success: boolean; data: unknown },
      { id: string; data: Record<string, unknown> }
    >({
      query: ({ id, data }) => ({ url: `/project/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: (_r, _e, { id }) => [{ type: 'Project', id }],
    }),
    deleteProject: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/project/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Project'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProjectsQuery,
  useGetProjectQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = projectsApi;
