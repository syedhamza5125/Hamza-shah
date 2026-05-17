"use client";
import React from "react";

interface HeaderProps {
  userName: string;
  role: string;
}

export default function Header({ userName, role }: HeaderProps) {
  const getInitials = (name: string) => {
    if (!name) return "AD";
    const parts = name.trim().split(" ");
    return parts.length > 1 ? `${parts[0][0]}${parts[1][0]}`.toUpperCase() : name[0].toUpperCase();
  };

  return (
    <div
      className="w-full h-[80px] bg-white flex items-center justify-between px-8 flex-shrink-0 z-10"
      style={{ borderBottom: "1.28px solid #EBEBEC" }}
    >
      <h1 className="text-[#191C21] font-semibold text-[20px] font-jakarta">Dashboard</h1>

      <div className="flex items-center gap-6">
        <button className="relative text-[#6B7280] hover:text-[#0867F9] transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#EF4444] rounded-full border-2 border-white"></span>
        </button>

        <div className="w-[1.28px] h-8 bg-[#EBEBEC] mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col text-right">
            <span className="font-bold text-[15px] text-[#191C21] font-jakarta leading-tight">{userName}</span>
            <span className="text-[13px] text-[#6B7280] font-jakarta">{role}</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#C7F9E9] text-[#00895A] flex items-center justify-center font-bold text-[16px] font-jakarta">
            {getInitials(userName)}
          </div>
        </div>
      </div>
    </div>
  );
}