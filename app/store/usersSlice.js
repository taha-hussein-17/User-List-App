// src/store/usersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsersApi } from '../api/users';
import { saveUsersToStorage, loadUsersFromStorage } from '../utils/storage';

// Thunk: fetch from API; if success -> cache to AsyncStorage
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchUsersApi();
      // Transform address into single string
      const transformed = data.map(user => ({
        ...user,
        addressString: `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`
      }));
      // Save to AsyncStorage
      await saveUsersToStorage(transformed);
      return transformed;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch users');
    }
  }
);

// Thunk: load from AsyncStorage (offline support)
export const loadUsersFromCache = createAsyncThunk(
  'users/loadFromCache',
  async (_, { rejectWithValue }) => {
    try {
      const cached = await loadUsersFromStorage();
      if (!cached) return [];
      return cached;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to load cache');
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    allUsers: [],       // full fetched users (transformed)
    visibleUsers: [],   // for client-side pagination (subset)
    status: 'idle',     // idle | loading | succeeded | failed
    error: null,
    page: 1,
    perPage: 5,         // number of items per "page"
    searchQuery: ''
  },
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
      // Reset pagination when searching
      state.page = 1;
      // apply visibleUsers immediately (we'll select later)
    },
    loadMore(state) {
      state.page += 1;
    },
    // helper to update visibleUsers according to page & search
    applyFilters(state) {
      const q = state.searchQuery.trim().toLowerCase();
      let filtered = state.allUsers;
      if (q.length > 0) {
        filtered = filtered.filter(u => u.name.toLowerCase().includes(q));
      }
      const end = state.page * state.perPage;
      state.visibleUsers = filtered.slice(0, end);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.allUsers = action.payload;
        state.page = 1;
        // set visible to first page
        state.visibleUsers = action.payload.slice(0, state.perPage);
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      })
      .addCase(loadUsersFromCache.fulfilled, (state, action) => {
        const payload = action.payload || [];
        state.allUsers = payload;
        state.page = 1;
        state.visibleUsers = payload.slice(0, state.perPage);
      })
      .addCase(loadUsersFromCache.rejected, (state, action) => {
        // do nothing special, keep defaults
        state.error = action.payload || action.error.message;
      });
  }
});

export const { setSearchQuery, loadMore, applyFilters } = usersSlice.actions;

export default usersSlice.reducer;
