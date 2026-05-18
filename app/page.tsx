"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

import Hero from "@/components/dashboard/Herosection";

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, initialized, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!initialized) return;
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, initialized, router]);

  // wait until AuthInit has read localStorage before deciding what to show
  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFCFF] font-jakarta">
        <span className="flex items-center gap-3 text-[#0867F9] font-semibold text-lg">
          <svg className="animate-spin h-6 w-6 text-[#0867F9]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return <Hero />;
}