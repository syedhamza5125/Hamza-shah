"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "@/store/authSlice";

interface SidebarProps {
  userName: string;
}

export default function Sidebar({ userName }: SidebarProps) {
  const pathname = usePathname();
  const dispatch = useDispatch();

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isActive = (path: string) => pathname === path;

  // wipes server cookies + local state, then hard reloads to /login so nothing stale stays in memory
  const performLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST", cache: "no-store" });
    } catch (e) {
      console.error("Logout API failed", e);
    }

    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {}

    dispatch(logout());
    window.location.replace("/login");
  };

  return (
    <div
      className="w-[280px] h-screen bg-white flex flex-col flex-shrink-0 z-20 relative"
      style={{ borderRight: "1.28px solid #EBEBEC" }}
    >
      <div className="px-6 pt-8 pb-6">
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <img src="/assets/everyclinic-logo.png" alt="EveryClinic" className="h-8 w-auto object-contain" />
        </Link>
      </div>

      <div className="px-6 mb-8">
        <div
          className="flex items-center justify-between p-3 rounded-[12px] bg-white"
          style={{
            border: "1.28px solid #EBEBEC",
            boxShadow: "0px 5.12px 5.12px 0px rgba(230, 229, 234, 0.3)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0867F9] text-white flex items-center justify-center font-bold text-[14px] flex-shrink-0">
              {userName ? userName.charAt(0).toUpperCase() : "A"}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[15px] text-[#191C21] font-jakarta leading-tight truncate w-[110px]">
                {userName || "Admin"}
              </span>
              <span className="text-[12px] text-[#4A5565] font-jakarta mt-0.5">Platform Admin</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 flex-1 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <p className="text-[12px] font-bold text-[#4A5565] tracking-wider mb-4 font-jakarta uppercase">Overview</p>
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                className={`flex items-center gap-3 px-4 py-3.5 rounded-[12px] transition-colors ${isActive("/") ? "bg-[#0867F9] text-white" : "text-[#4A5565] hover:bg-gray-50"}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={isActive("/") ? "currentColor" : "none"} stroke={isActive("/") ? "none" : "currentColor"} strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                <span className="font-medium text-[16px] font-jakarta tracking-[-0.04em] leading-none">Dashboard</span>
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-[12px] font-bold text-[#4A5565] tracking-wider mb-4 font-jakarta uppercase">Clinic</p>
            <nav className="flex flex-col gap-2">
              <Link
                href="/Onboarding"
                className={`flex items-center gap-3 px-4 py-3.5 rounded-[12px] transition-colors ${isActive("/Onboarding") ? "bg-[#0867F9] text-white" : "text-[#4A5565] hover:bg-blue-50"}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M12 11v4"/><path d="M14 13h-4"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M18 6v14"/><path d="M6 6v14"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
                <span className="font-medium text-[16px] font-jakarta tracking-[-0.04em] leading-none">Onboarding</span>
              </Link>

              <Link
                href="/Clinicmangements"
                className={`flex items-center gap-3 px-4 py-3.5 rounded-[12px] transition-colors ${isActive("/Clinicmangements") ? "bg-[#0867F9] text-white" : "text-[#4A5565] hover:bg-blue-50"}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                <span className="font-medium text-[16px] font-jakarta tracking-[-0.04em] leading-none">Clinic Mangements</span>
              </Link>

              <Link
                href="/CQCvarification"
                className={`flex items-center gap-3 px-4 py-3.5 rounded-[12px] transition-colors ${isActive("/CQCvarification") ? "bg-[#0867F9] text-white" : "text-[#4A5565] hover:bg-blue-50"}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>
                <span className="font-medium text-[16px] font-jakarta tracking-[-0.04em] leading-none">CQC Varification</span>
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-[12px] font-bold text-[#4A5565] tracking-wider mb-4 font-jakarta uppercase">Users</p>
            <nav className="flex flex-col gap-2 mb-3">
              <Link
                href="/patients"
                className={`flex items-center gap-3 px-4 py-3.5 rounded-[12px] transition-colors ${isActive("/patients") ? "bg-[#0867F9] text-white" : "text-[#4A5565] hover:bg-blue-50"}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
                <span className="font-medium text-[16px] font-jakarta tracking-[-0.04em] leading-none">Patients</span>
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-[12px] font-bold text-[#4A5565] tracking-wider mb-4 font-jakarta uppercase">Finance</p>
            <nav className="flex flex-col gap-2 mb-6">
              <Link
                href="/Payments"
                className={`flex items-center gap-3 px-4 py-3.5 rounded-[12px] transition-colors ${isActive("/payments") ? "bg-[#0867F9] text-white" : "text-[#4A5565] hover:bg-blue-50"}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                <span className="font-medium text-[16px] font-jakarta tracking-[-0.04em] leading-none">Payments</span>
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <div className="px-6 mb-8 mt-auto">
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-[12px] border-[1.5px] border-[#FF3B30] text-[#FF3B30] font-semibold text-[15px] hover:bg-red-50 transition-colors cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          Log Out
        </button>
      </div>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-[16px] shadow-2xl w-full max-w-[440px] p-7">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF3B30" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              </div>
              <div className="flex-1">
                <h2 className="text-[#191C21] font-bold text-[20px] leading-tight">Log out?</h2>
                <p className="text-[#6B7280] text-[14px] leading-relaxed mt-1.5">
                  You&apos;re about to log out of your account. You&apos;ll need to sign in again to access the admin panel.
                </p>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                disabled={isLoggingOut}
                className="px-6 py-2.5 rounded-full border border-gray-300 text-[#4A5565] font-semibold text-[14px] hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={performLogout}
                disabled={isLoggingOut}
                className="px-6 py-2.5 rounded-full bg-[#FF3B30] text-white font-semibold text-[14px] hover:bg-red-600 transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoggingOut ? "Logging out..." : "Log Out"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}