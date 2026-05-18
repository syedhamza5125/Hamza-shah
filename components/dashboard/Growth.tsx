"use client";

import React from "react";

interface Card {
  title: string;
  value: string;
  icon: string;
  iconBg: string;
  green?: boolean;
}

export default function Growth() {
  const cards: Card[] = [
    {
      title: "Total Bookings",
      value: "342",
      icon: "fa-regular fa-credit-card",
      iconBg: "bg-blue-600",
    },
    {
      title: "Gross Revenues",
      value: "£41.2K",
      icon: "fa-solid fa-arrow-rotate-left",
      iconBg: "bg-blue-500",
    },
    {
      title: "Commission Earned",
      value: "-£4.1K",
      icon: "fa-regular fa-camera",
      iconBg: "bg-blue-600",
    },
    {
      title: "Avg Booking Value",
      value: "+£5,550",
      icon: "fa-solid fa-arrow-up-right-from-square",
      iconBg: "bg-emerald-500",
      green: true,
    },
  ];

  return (
  <div className="flex flex-wrap gap-3 mt-5">
    {cards.map((item, i) => (
      <div
        key={i}
        className="min-w-[250px] bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center"
      >
        {/* Left Side */}
        <div>
          <p className="text-xs text-gray-400">{item.title}</p>

          <p className={`text-lg font-bold ${item.green ? "text-emerald-600" : ""}`}>
            {item.value}
          </p>
        </div>

        {/* Icon */}
        <div className={`p-2 rounded-full text-white text-sm ${item.iconBg}`}>
          <i className={item.icon}></i>
        </div>
      </div>
    ))}
  </div>
);
}