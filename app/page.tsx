"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";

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

  const userName = user?.first_name ? `${user.first_name} ${user.last_name ?? ""}`.trim() : (user?.email ?? "Admin");

  return (
    <main className="w-full h-screen bg-[#FAFCFF] flex overflow-hidden font-jakarta">
      <Sidebar userName={userName} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <Header userName={userName} role="Platform Admin" />

        <div className="flex-1 overflow-y-auto p-8 lg:p-10 relative z-10">
          <div className="max-w-[1440px] mx-auto">
            <WelcomeBanner userName={userName} />

            {/* To do: build dashboard widgets (metrics, recent activity, charts) here */}
            <div className="bg-white rounded-[24px] p-8 lg:p-10 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] border border-gray-100">
              <h2 className="text-[#191C21] font-semibold text-[18px] mb-2">Coming soon</h2>
              <p className="text-[#6B7280] text-[14px]">
                Dashboard widgets (metrics, activity feed, charts) will live here. Follow the patterns from
                <span className="font-mono text-[13px] bg-gray-50 px-1.5 py-0.5 rounded mx-1">components/dashboard/</span>
                to add new widgets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}