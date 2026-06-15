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

  tagTypes: ['User', 'Me', 'Station', 'Line', 'Trajet', 'Notification', 'Setting', 'FraudAlert',
             'Vehicle', 'Trip', 'Subscription', 'Fare', 'Invoice', 'Incident',
             'TrajetStation', 'ImportedStation', 'ImportedRoute'],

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

    // ============= LINES (Admin) =============
    getLines: builder.query({
      query: () => '/transit/admin/lines/',
      providesTags: ['Line'],
    }),
    createLine: builder.mutation({
      query: (body) => ({ url: '/transit/admin/lines/', method: 'POST', body }),
      invalidatesTags: ['Line'],
    }),
    updateLine: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/admin/lines/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Line'],
    }),
    deleteLine: builder.mutation({
      query: (id) => ({ url: `/transit/admin/lines/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Line'],
    }),

    // ============= TRAJETS (Admin routes) =============
    getTrajets: builder.query({
      query: () => '/transit/admin/trajets/',
      providesTags: ['Trajet'],
    }),
    createTrajet: builder.mutation({
      query: (body) => ({ url: '/transit/admin/trajets/', method: 'POST', body }),
      invalidatesTags: ['Trajet'],
    }),
    updateTrajet: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/admin/trajets/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Trajet'],
    }),
    deleteTrajet: builder.mutation({
      query: (id) => ({ url: `/transit/admin/trajets/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Trajet'],
    }),
    getTrajetStations: builder.query({
      query: (trajetId) => ({ url: `/transit/admin/trajet-stations/?trajet=${trajetId}`, method: 'GET' }),
      providesTags: ['TrajetStation'],
    }),
    createTrajetStation: builder.mutation({
      query: (body) => ({ url: '/transit/admin/trajet-stations/', method: 'POST', body }),
      invalidatesTags: ['TrajetStation'],
    }),
    updateTrajetStation: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/admin/trajet-stations/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['TrajetStation'],
    }),
    deleteTrajetStation: builder.mutation({
      query: (id) => ({ url: `/transit/admin/trajet-stations/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['TrajetStation'],
    }),

    // ============= VEHICLES / BUSES (Admin) =============
    getVehicles: builder.query({
      query: () => '/transit/admin/buses/',
      providesTags: ['Vehicle'],
    }),
    createVehicle: builder.mutation({
      query: (body) => ({ url: '/transit/admin/buses/', method: 'POST', body }),
      invalidatesTags: ['Vehicle'],
    }),
    updateVehicle: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/transit/admin/buses/${id}/`, method: 'PUT', body }),
      invalidatesTags: ['Vehicle'],
    }),
    deleteVehicle: builder.mutation({
      query: (id) => ({ url: `/transit/admin/buses/${id}/`, method: 'DELETE' }),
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
      query: (body) => ({ url: '/transit/trips/', method: 'POST', body }),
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

    // ============= LIVE FLEET =============
    getLiveFleet: builder.query({
      query: () => '/transit/live-vehicles/',
    }),

    // ============= IMPORTED STATIONS & ROUTES (Admin GTFS) =============
    getImportedStations: builder.query({
      query: () => '/transit/admin/imported-stations/',
      providesTags: ['ImportedStation'],
    }),
    getImportedRoutes: builder.query({
      query: () => '/transit/admin/imported-routes/',
      providesTags: ['ImportedRoute'],
    }),
    promoteStations: builder.mutation({
      query: (body) => ({ url: '/transit/admin/promote-stations/', method: 'POST', body }),
      invalidatesTags: ['ImportedStation', 'Station'],
    }),
    promoteRoutes: builder.mutation({
      query: (body) => ({ url: '/transit/admin/promote-routes/', method: 'POST', body }),
      invalidatesTags: ['ImportedRoute', 'Trajet', 'TrajetStation'],
    }),
    importGTFS: builder.mutation({
      query: (formData) => ({ url: '/transit/admin/gtfs-import/', method: 'POST', body: formData }),
    }),
    fetchStationsOSM: builder.mutation({
      query: (body) => ({ url: '/transit/admin/fetch-stations/', method: 'POST', body }),
      invalidatesTags: ['ImportedStation'],
    }),
    getImportSummary: builder.query({
      query: () => '/transit/admin/import-summary/',
      providesTags: ['ImportedStation', 'ImportedRoute'],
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
  useGetTrajetsQuery, useCreateTrajetMutation, useUpdateTrajetMutation, useDeleteTrajetMutation,
  useGetTrajetStationsQuery, useCreateTrajetStationMutation, useUpdateTrajetStationMutation, useDeleteTrajetStationMutation,
  useGetVehiclesQuery, useCreateVehicleMutation, useUpdateVehicleMutation, useDeleteVehicleMutation,
  useGetTripsQuery, useCreateTripMutation, useStartTripMutation, useEndTripMutation,
  useGetImportedStationsQuery, useGetImportedRoutesQuery,
  usePromoteStationsMutation, usePromoteRoutesMutation, useImportGTFSMutation,
  useFetchStationsOSMMutation, useGetImportSummaryQuery,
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
