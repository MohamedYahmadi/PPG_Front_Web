import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const sitpApi = createApi({
  reducerPath: 'sitpApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api/v1',
    prepareHeaders: (headers, { getState, endpoint }) => {
      const token = getState()?.auth?.token;
      if (token && endpoint !== 'loginAdmin') {
        headers.set('Authorization', `Bearer ${token}`);
      }
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),

  tagTypes: ['User', 'Me', 'Station', 'Line', 'Route', 'Notification', 'Setting', 'FraudAlert',
             'Vehicle', 'Trip', 'Schedule', 'Connection', 'Subscription', 'Fare', 'Invoice', 'Incident'],

  endpoints: (builder) => ({
    // ============= AUTH =============
    loginAdmin: builder.mutation({
      query: (body) => ({ url: '/auth/login/', method: 'POST', body }),
    }),

    // ============= PROFILE =============
    getMe: builder.query({
      query: () => '/auth/me/',
      providesTags: ['Me'],
    }),
    updateMe: builder.mutation({
      query: (body) => ({ url: '/auth/me/', method: 'PATCH', body }),
      invalidatesTags: ['Me'],
    }),

    // ============= USERS (Admin CRUD) =============
    getUsers: builder.query({
      query: () => '/auth/admin/users/',
      providesTags: ['User'],
    }),
    createUser: builder.mutation({
      query: (body) => ({ url: '/auth/admin/users/', method: 'POST', body }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/auth/admin/users/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['User'],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({ url: `/auth/admin/users/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['User'],
    }),

    // ============= METRICS =============
    getMetrics: builder.query({
      query: () => '/admin/metrics/',
      keepUnusedDataFor: 60,
    }),

    // ============= FINES =============
    getFines: builder.query({
      query: () => '/admin/fines/all/',
      providesTags: ['FraudAlert'],
    }),
    resolveDispute: builder.mutation({
      query: ({ disputeId, ...body }) => ({
        url: `/admin/disputes/${disputeId}/resolve/`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['FraudAlert'],
    }),

    // ============= WALLETS =============
    getWallets: builder.query({
      query: () => '/admin/wallets/list/',
    }),

    // ============= STATIONS =============
    getStations: builder.query({
      query: () => '/transit/stations/',
      providesTags: ['Station'],
    }),
    createStation: builder.mutation({
      query: (body) => ({ url: '/transit/stations/', method: 'POST', body }),
      invalidatesTags: ['Station'],
    }),
    updateStation: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/stations/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Station'],
    }),
    deleteStation: builder.mutation({
      query: (id) => ({ url: `/transit/stations/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Station'],
    }),

    // ============= LINES =============
    getLines: builder.query({
      query: () => '/transit/lines/',
      providesTags: ['Line'],
    }),
    createLine: builder.mutation({
      query: (body) => ({ url: '/transit/lines/', method: 'POST', body }),
      invalidatesTags: ['Line'],
    }),
    updateLine: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/lines/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Line'],
    }),
    deleteLine: builder.mutation({
      query: (id) => ({ url: `/transit/lines/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Line'],
    }),

    // ============= ROUTES =============
    getRoutes: builder.query({
      query: () => '/transit/routes/',
      providesTags: ['Route'],
    }),
    createRoute: builder.mutation({
      query: (body) => ({ url: '/transit/routes/', method: 'POST', body }),
      invalidatesTags: ['Route'],
    }),
    updateRoute: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/routes/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Route'],
    }),
    deleteRoute: builder.mutation({
      query: (id) => ({ url: `/transit/routes/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Route'],
    }),

    // ============= VEHICLES =============
    getVehicles: builder.query({
      query: () => '/transit/vehicles/',
      providesTags: ['Vehicle'],
    }),
    createVehicle: builder.mutation({
      query: (body) => ({ url: '/transit/vehicles/', method: 'POST', body }),
      invalidatesTags: ['Vehicle'],
    }),
    updateVehicle: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/vehicles/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Vehicle'],
    }),
    deleteVehicle: builder.mutation({
      query: (id) => ({ url: `/transit/vehicles/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Vehicle'],
    }),

    // ============= TRIPS =============
    getTrips: builder.query({
      query: (params) => {
        const query = params ? '?' + new URLSearchParams(params).toString() : '';
        return `/transit/trips/${query}`;
      },
      providesTags: ['Trip'],
    }),
    createTrip: builder.mutation({
      query: (body) => ({ url: '/transit/trips/create/', method: 'POST', body }),
      invalidatesTags: ['Trip'],
    }),
    startTrip: builder.mutation({
      query: (tripId) => ({ url: `/transit/trips/${tripId}/start/`, method: 'POST' }),
      invalidatesTags: ['Trip'],
    }),
    endTrip: builder.mutation({
      query: (tripId) => ({ url: `/transit/trips/${tripId}/end/`, method: 'POST' }),
      invalidatesTags: ['Trip'],
    }),

    // ============= SCHEDULES =============
    getSchedules: builder.query({
      query: () => '/transit/schedules/',
      providesTags: ['Schedule'],
    }),
    createSchedule: builder.mutation({
      query: (body) => ({ url: '/transit/schedules/', method: 'POST', body }),
      invalidatesTags: ['Schedule'],
    }),
    updateSchedule: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/schedules/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Schedule'],
    }),
    deleteSchedule: builder.mutation({
      query: (id) => ({ url: `/transit/schedules/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Schedule'],
    }),

    // ============= LINE CONNECTIONS =============
    getConnections: builder.query({
      query: () => '/transit/connections/',
      providesTags: ['Connection'],
    }),
    createConnection: builder.mutation({
      query: (body) => ({ url: '/transit/connections/', method: 'POST', body }),
      invalidatesTags: ['Connection'],
    }),
    updateConnection: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/connections/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Connection'],
    }),
    deleteConnection: builder.mutation({
      query: (id) => ({ url: `/transit/connections/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Connection'],
    }),

    // ============= LIVE FLEET =============
    getLiveFleet: builder.query({
      query: () => '/transit/live-vehicles/',
    }),

    // ============= NOTIFICATIONS =============
    getNotifications: builder.query({
      query: () => '/notifications/',
      providesTags: ['Notification'],
    }),
    markNotificationRead: builder.mutation({
      query: (id) => ({ url: `/notifications/${id}/read/`, method: 'POST' }),
      invalidatesTags: ['Notification'],
    }),
    markAllNotificationsRead: builder.mutation({
      query: () => ({ url: '/notifications/mark-all-read/', method: 'POST' }),
      invalidatesTags: ['Notification'],
    }),
    sendBroadcastNotification: builder.mutation({
      query: (body) => ({ url: '/notifications/broadcast/', method: 'POST', body }),
      invalidatesTags: ['Notification'],
    }),

    // ============= INCIDENTS =============
    getIncidents: builder.query({
      query: () => '/notifications/incidents/',
      providesTags: ['Incident'],
    }),
    reportIncident: builder.mutation({
      query: (body) => ({ url: '/notifications/incidents/report/', method: 'POST', body }),
      invalidatesTags: ['Incident'],
    }),
    resolveIncident: builder.mutation({
      query: (id) => ({ url: `/notifications/incidents/${id}/resolve/`, method: 'POST' }),
      invalidatesTags: ['Incident'],
    }),

    // ============= FRAUD =============
    getFraudAlerts: builder.query({
      query: () => '/admin/fraud/alerts/',
      providesTags: ['FraudAlert'],
    }),

    // ============= SUBSCRIPTIONS =============
    getSubscriptionTypes: builder.query({
      query: () => '/tickets/subscriptions/types/',
      providesTags: ['Subscription'],
    }),
    purchaseSubscription: builder.mutation({
      query: (body) => ({ url: '/tickets/subscriptions/purchase/', method: 'POST', body }),
      invalidatesTags: ['Subscription'],
    }),
    getSubscriptionHistory: builder.query({
      query: () => '/tickets/subscriptions/history/',
      providesTags: ['Subscription'],
    }),

    // ============= FARES =============
    getFares: builder.query({
      query: () => '/tickets/fares/',
      providesTags: ['Fare'],
    }),
    createFare: builder.mutation({
      query: (body) => ({ url: '/tickets/fares/', method: 'POST', body }),
      invalidatesTags: ['Fare'],
    }),
    updateFare: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/tickets/fares/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Fare'],
    }),
    deleteFare: builder.mutation({
      query: (id) => ({ url: `/tickets/fares/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Fare'],
    }),

    // ============= INVOICES =============
    getInvoices: builder.query({
      query: () => '/tickets/invoices/',
      providesTags: ['Invoice'],
    }),

    // ============= SETTINGS =============
    getSettings: builder.query({
      query: () => '/admin/settings/',
      providesTags: ['Setting'],
    }),
    updateSetting: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/admin/settings/${id}/`, method: 'PATCH', body }),
      invalidatesTags: ['Setting'],
    }),
  }),
});

export const {
  useLoginAdminMutation,
  useGetMeQuery, useUpdateMeMutation,
  useGetUsersQuery, useCreateUserMutation, useUpdateUserMutation, useDeleteUserMutation,
  useGetMetricsQuery,
  useGetFinesQuery, useResolveDisputeMutation,
  useGetWalletsQuery,
  useGetStationsQuery, useCreateStationMutation, useUpdateStationMutation, useDeleteStationMutation,
  useGetLinesQuery, useCreateLineMutation, useUpdateLineMutation, useDeleteLineMutation,
  useGetRoutesQuery, useCreateRouteMutation, useUpdateRouteMutation, useDeleteRouteMutation,
  useGetVehiclesQuery, useCreateVehicleMutation, useUpdateVehicleMutation, useDeleteVehicleMutation,
  useGetTripsQuery, useCreateTripMutation, useStartTripMutation, useEndTripMutation,
  useGetSchedulesQuery, useCreateScheduleMutation, useUpdateScheduleMutation, useDeleteScheduleMutation,
  useGetConnectionsQuery, useCreateConnectionMutation, useUpdateConnectionMutation, useDeleteConnectionMutation,
  useGetLiveFleetQuery,
  useGetNotificationsQuery, useMarkNotificationReadMutation, useMarkAllNotificationsReadMutation,
  useSendBroadcastNotificationMutation,
  useGetIncidentsQuery, useReportIncidentMutation, useResolveIncidentMutation,
  useGetFraudAlertsQuery,
  useGetSubscriptionTypesQuery, usePurchaseSubscriptionMutation, useGetSubscriptionHistoryQuery,
  useGetFaresQuery, useCreateFareMutation, useUpdateFareMutation, useDeleteFareMutation,
  useGetInvoicesQuery,
  useGetSettingsQuery, useUpdateSettingMutation,
} = sitpApi;
