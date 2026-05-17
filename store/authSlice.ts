import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  user: any | null;
  isAuthenticated: boolean;
  // becomes true once AuthInit has run, frontend should wait for this before deciding to redirect
  initialized: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  initialized: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    initializeAuth: (state, action: PayloadAction<any | null>) => {
      state.user = action.payload;
      state.isAuthenticated = action.payload !== null;
      state.initialized = true;
    },
    setUser: (state, action: PayloadAction<any>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { initializeAuth, setUser, logout } = authSlice.actions;
export default authSlice.reducer;