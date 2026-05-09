import { configureStore } from '@reduxjs/toolkit';
import { sitpApi } from './api';
import authReducer from './authSlice';

export const store = configureStore({
    reducer: {
        [sitpApi.reducerPath]: sitpApi.reducer,
        auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(sitpApi.middleware),
});
