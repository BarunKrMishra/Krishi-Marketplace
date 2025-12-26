import { configureStore } from '@reduxjs/toolkit';
// Import reducers as we create them
// import authReducer from './slices/authSlice';
// import listingReducer from './slices/listingSlice';

export const store = configureStore({
  reducer: {
    // auth: authReducer,
    // listings: listingReducer,
  },
});

