import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const sitpApi = createApi({
  reducerPath: 'sitpApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api/v1',
    prepareHeaders: (headers, { getState, endpoint }) => {
      const token = getState()?.auth?.token;

      // Do not send the token for the login endpoint to prevent 401s if token is expired
      if (token && endpoint !== 'loginAdmin') {
        headers.set('Authorization', `Bearer ${token}`);
      }

      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),


  endpoints: (builder) => ({
    loginAdmin: builder.mutation({
      query: (body) => ({
        url: '/auth/login/',
        method: 'POST',
        body,
      }),
    }),

    getMetrics: builder.query({
      query: () => '/admin/metrics/',
      keepUnusedDataFor: 60,
    }),

    getFines: builder.query({
      query: () => '/fines/all/',
    }),

    getWallets: builder.query({
      query: () => '/wallet/admin/list/',
    }),

    getUsers: builder.query({
      query: () => '/auth/admin/users/',
      providesTags: ['User'],
    }),
    createUser: builder.mutation({
      query: (body) => ({
        url: '/auth/admin/users/',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/auth/admin/users/${id}/`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/auth/admin/users/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),

    getMe: builder.query({
      query: () => '/auth/me/',
      providesTags: ['Me'],
    }),
    updateMe: builder.mutation({
      query: (body) => ({
        url: '/auth/me/',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Me'],
    }),

    getStations: builder.query({
      query: () => '/transit/stations/',
      providesTags: ['Station'],
    }),
    createStation: builder.mutation({
      query: (body) => ({
        url: '/transit/stations/',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Station'],
    }),
    updateStation: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/transit/stations/${id}/`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Station'],
    }),
    deleteStation: builder.mutation({
      query: (id) => ({
        url: `/transit/stations/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Station'],
    }),

    getLines: builder.query({
      query: () => '/transit/lines/',
      providesTags: ['Line'],
    }),
    createLine: builder.mutation({
      query: (body) => ({
        url: '/transit/lines/',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Line'],
    }),
    updateLine: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/transit/lines/${id}/`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Line'],
    }),
    deleteLine: builder.mutation({
      query: (id) => ({
        url: `/transit/lines/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Line'],
    }),

    getRoutes: builder.query({
      query: () => '/transit/routes/',
      providesTags: ['Route'],
    }),
    createRoute: builder.mutation({
      query: (body) => ({
        url: '/transit/routes/',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Route'],
    }),
    updateRoute: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/transit/routes/${id}/`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Route'],
    }),
    deleteRoute: builder.mutation({
      query: (id) => ({
        url: `/transit/routes/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Route'],
    }),

    getNotifications: builder.query({
      query: () => '/notifications/',
      providesTags: ['Notification'],
    }),
    sendBroadcastNotification: builder.mutation({
      query: (body) => ({
        url: '/notifications/broadcast/',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Notification'],
    }),

    getSettings: builder.query({
      query: () => '/admin/settings/',
      providesTags: ['Setting'],
    }),
    updateSetting: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/admin/settings/${id}/`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Setting'],
    }),

    getFraudAlerts: builder.query({
      query: () => '/transit/fraud/alerts/',
      providesTags: ['FraudAlert'],
    }),

    getLiveFleet: builder.query({
      query: () => '/transit/live-fleet/',
    }),
  }),
});

export const {
  useLoginAdminMutation,
  useGetMetricsQuery,
  useGetFinesQuery,
  useGetWalletsQuery,
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetMeQuery,
  useUpdateMeMutation,
  useGetStationsQuery,
  useCreateStationMutation,
  useUpdateStationMutation,
  useDeleteStationMutation,
  useGetLinesQuery,
  useCreateLineMutation,
  useUpdateLineMutation,
  useDeleteLineMutation,
  useGetRoutesQuery,
  useCreateRouteMutation,
  useUpdateRouteMutation,
  useDeleteRouteMutation,
  useGetNotificationsQuery,
  useSendBroadcastNotificationMutation,
  useGetSettingsQuery,
  useUpdateSettingMutation,
  useGetFraudAlertsQuery,
  useGetLiveFleetQuery,
} = sitpApi;