"use client";

import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import { RootState } from "@/store/store";

export default function DashboardWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const { user } = useSelector(
    (state: RootState) => state.auth
  );

  const userName = user?.first_name
    ? `${user.first_name} ${user.last_name ?? ""}`.trim()
    : user?.email ?? "Admin";

  const showDashboard =
    pathname !== "/login";

  if (!showDashboard) {
    return <>{children}</>;
  }

  return (
    <main className="w-full h-screen bg-[#FAFCFF] flex overflow-hidden">
      <Sidebar userName={userName} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          userName={userName}
          role="Platform Admin"
        />

        <div className="flex-1 overflow-y-auto p-8 lg:p-10">
          {children}
        </div>
      </div>
    </main>
  );
}