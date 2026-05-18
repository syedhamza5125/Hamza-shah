"use client";
import React from "react";

export default function Hero() {
  return (
    <div className="w-full">

      {/* TOP SECTION */}
      <div className="flex flex-col lg:flex-row lg:justify-between gap-6 mb-6">

        {/* LEFT SIDE */}
        <div className="w-full">

          {/* BACK BUTTON */}
          <button className="flex items-center text-xs text-slate-500 mb-4 hover:text-blue-600 gap-1">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>

            Back to Services
          </button>

          {/* MAIN CONTENT */}
          <div className="flex flex-col md:flex-row md:items-center gap-4">

            {/* ICON */}
            <div className="p-3 bg-teal-50 rounded-xl w-fit">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <path d="M11 2v2" />
                <path d="M5 2v2" />
                <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                <path d="M8 15a6 6 0 0 0 12 0v-3" />
                <circle cx="20" cy="10" r="2" />
              </svg>
            </div>

            {/* TEXT */}
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-bold text-[#191C21]">
                Harley Street Physio
              </h2>

              <p className="text-slate-500 text-sm">
                32 Harley Street London W1G 9PL - Active Since
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap gap-2">

              <button className="px-4 py-2 border rounded-lg text-sm font-medium text-slate-600 hover:bg-green-600 hover:text-white transition">
                Edit Service
              </button>

              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                Sync Appointments
              </button>

            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="text-left lg:text-right">

          <div className="text-3xl lg:text-4xl font-bold text-[#191C21]">
            4.7/5
          </div>

          <div className="flex text-yellow-400 lg:justify-end my-1">
            ★★★★☆
          </div>

          <p className="text-xs text-slate-400">
            88 Reviews
          </p>

        </div>

      </div>

      {/* TABS */}
      <div className="flex flex-wrap gap-2 mb-8">

        {["Overview", "Bookings", "Financials", "Reviews", "Audit Trails"].map(
          (tab) => (
            <button
              key={tab}
              className="px-4 md:px-6 py-2 rounded-full text-sm font-medium bg-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white transition"
            >
              {tab}
            </button>
          )
        )}

      </div>

      {/* ALERT BOX */}
      <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row md:justify-between gap-4">

        {/* LEFT TEXT */}
        <div>

          <h4 className="font-bold text-slate-800">
            EHR Sync Errors - Action May be Needed
          </h4>

          <p className="text-sm text-slate-600">
            6 bookings stuck in pending for more than 4 hours.
          </p>

        </div>

        {/* BUTTON */}
        <button className="bg-rose-500 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-medium w-fit hover:bg-rose-600 transition">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="m16 17 5-5-5-5" />
            <path d="M21 12H9" />
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          </svg>

          View Errors
        </button>

      </div>

    </div>
  );
}