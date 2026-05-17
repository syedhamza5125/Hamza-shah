"use client";
import React from "react";

interface WelcomeBannerProps {
  userName: string;
}

export default function WelcomeBanner({ userName }: WelcomeBannerProps) {
  const firstName = userName ? userName.split(" ")[0] : "Admin";

  return (
    <div className="flex flex-col gap-6 w-full mb-8">
      <div>
        <h1 className="text-[#191C21] font-jakarta font-bold tracking-normal text-[30px] leading-[36px]">
          Welcome back, {firstName}!
        </h1>
        <p className="text-[#6B7280] font-jakarta font-normal mt-1.5 text-[16px] leading-[24px]">
          Here&apos;s an overview of the EveryClinic platform.
        </p>
      </div>
    </div>
  );
}