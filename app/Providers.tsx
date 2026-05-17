"use client";

import { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { store } from "@/store/store";
import { initializeAuth } from "@/store/authSlice";

// reads the saved user from localStorage on first paint and pushes it into redux
function AuthInit() {
  const dispatch = useDispatch();

  useEffect(() => {
    try {
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;
      dispatch(initializeAuth(user));
    } catch {
      dispatch(initializeAuth(null));
    }
  }, [dispatch]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthInit />
      {children}
    </Provider>
  );
}