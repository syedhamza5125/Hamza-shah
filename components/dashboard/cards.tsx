"use client";

import React from "react";

/* ===== Types ===== */
type RowProps = {
  label: string;
  value: string;
  badge?: "blue" | "orange";
  green?: boolean;
};

/* ===== Main Component ===== */
export default function Cards() {
  return (
    <div className="p-4 bg-[#F8FAFC] space-y-8">
      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ================= Clinic Profile ================= */}
        <div className="bg-[#F0F7FF] p-6 border border-blue-100 rounded-2xl">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-slate-800">Clinic Profile</h3>
            <button className="text-blue-600 text-sm font-bold hover:underline">
              Edit
            </button>
          </div>

          <div className="h-[1px] bg-blue-200/60 mb-4"></div>

          <div className="space-y-2 text-sm">
            <Row label="Registered Name" value="Harley St Physio LTD" />
            <Row label="Address" value="22 Creative London" />
            <Row label="Provider Type" value="Independent Clinic" />
            <Row label="Manager" value="Dr. James Oksafar" />
            <Row label="Email" value="admin@gmail.com" />
            <Row label="Active Since" value="14 March 2025" />
            <Row label="Services" value="12 Services" />
          </div>
        </div>

        {/* ================= EHR Integration ================= */}
        <div className="bg-[#F0F7FF] p-6 border border-blue-100 rounded-2xl">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-slate-800">EHR Integration</h3>
            <button className="text-blue-600 text-sm font-bold hover:underline">
              Edit
            </button>
          </div>

          <div className="h-[1px] bg-blue-200/60 mb-4"></div>

          <div className="space-y-3 text-sm">
            <Row label="EHR Provider" value="Cliniko" badge="blue" />
            <Row label="Integration Status" value="Degraded" badge="orange" />
            <Row label="Last Sync" value="Today 15:03" />
            <Row label="Stuck Bookings" value="6 pending" />
            <Row label="Synced (Month)" value="336 / 342" />

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Sync Success Rate</span>
                <span className="text-blue-600">45%</span>
              </div>

              <div className="w-full bg-slate-200 h-1.5 rounded-full">
                <div className="bg-blue-500 h-1.5 rounded-full w-[45%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= Stripe Account ================= */}
        <div className="bg-[#F0F7FF] p-6 border border-blue-100 rounded-2xl">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-slate-800">Stripe Account</h3>
            <span className="bg-blue-100 text-blue-600 px-3 py-0.5 rounded-full text-xs font-bold">
              Connected
            </span>
          </div>

          <div className="h-[1px] bg-blue-200/60 mb-4"></div>

          <div className="space-y-2 text-sm">
            <Row label="Account ID" value="acc-2!BDSDxz..." />
            <Row label="Status" value="Active" green />
            <Row label="Payouts Enabled" value="Yes" />
            <Row label="Last Payout" value="1 May 2026 - 34.1k" />
            <Row label="Schedule" value="Monthly" />
            <Row label="Bank Account" value="*****3132" />
            <Row label="Services" value="12 Services" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== Reusable Row Component ===== */
function Row({ label, value, badge, green }: RowProps) {
  const badgeStyles = {
    blue: "bg-blue-100 text-blue-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="flex justify-between items-center">
      <span className="font-semibold text-slate-800">{label}</span>

      {badge ? (
        <span
          className={`px-2 py-0.5 rounded text-xs font-bold ${
            badgeStyles[badge]
          }`}
        >
          {value}
        </span>
      ) : (
        <span
          className={`text-sm ${
            green ? "text-emerald-500 font-bold" : "text-slate-500"
          }`}
        >
          {value}
        </span>
      )}
    </div>
  );
}