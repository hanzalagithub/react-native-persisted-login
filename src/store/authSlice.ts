import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface User {
  email: string;
  name: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{email: string; password: string}>) => {
      // Mock validation - accept any non-empty credentials
      const {email, password} = action.payload;
      if (email.trim() && password.trim()) {
        state.isAuthenticated = true;
        state.user = {
          email: email,
          name: email.split('@')[0] || email, // Use part before @ as name, fallback to email
        };
        state.token = `mock-token-${Date.now()}`; // Mock token
      }
    },
    logout: state => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },
    // Action to restore auth state from persisted storage
    setAuthData: (
      state,
      action: PayloadAction<{user: User; token: string}>,
    ) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
  },
});

export const {login, logout, setAuthData} = authSlice.actions;
export default authSlice.reducer;