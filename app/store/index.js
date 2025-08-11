// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './usersSlice';

const store = configureStore({
  reducer: {
    users: usersReducer
  },
  // middleware default is fine
});

export default store;
