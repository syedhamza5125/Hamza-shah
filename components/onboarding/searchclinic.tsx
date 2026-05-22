"use client";

import { useRouter } from "next/navigation";

export default function Searchtabe() {
  const router = useRouter();

  const handleRowClick = (id: string) => {
    router.push(`/Ownerdetail/${id}`);
  };

  const bookings = [
    {
      id: "northgate-dermatology",
      clinic: "Northgate Dermatology",
      date: "2/5/2020 06:24 AM",
      owner: "Awais Alex",
      email: "example@gmail.com",
      country: "UK",
    },
    {
      id: "park-side-woman",
      clinic: "Park Side Woman",
      date: "5/8/2020 10:30 AM",
      owner: "Awais Alex",
      email: "example@gmail.com",
      country: "Pakistan",
    },
    {
      id: "pak-side-woman",
      clinic: "Pak Side Woman",
      date: "7/12/2020 09:15 AM",
      owner: "Awais Alex",
      email: "example@gmail.com",
      country: "USA",
    },
     {
      id: "northgate-dermatology",
      clinic: "Northgate Dermatology",
      date: "2/5/2020 06:24 AM",
      owner: "Awais Alex",
      email: "example@gmail.com",
      country: "UK",
    },
    {
      id: "park-side-woman",
      clinic: "Park Side Woman",
      date: "5/8/2020 10:30 AM",
      owner: "Awais Alex",
      email: "example@gmail.com",
      country: "Pakistan",
    },
    {
      id: "pak-side-woman",
      clinic: "Pak Side Woman",
      date: "7/12/2020 09:15 AM",
      owner: "Awais Alex",
      email: "example@gmail.com",
      country: "USA",
    },
  ];

  return (
    <div className="bg-[#F8FAFC] p-4">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 mb-6">

        <h2 className="font-bold text-2xl text-slate-800">
          Clinics
        </h2>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <label className="text-sm text-slate-600 mb-1 block">
              Search Clinic
            </label>

            <input
              className="border border-slate-200 p-2.5 rounded-xl text-sm w-full outline-none bg-white pl-10"
              placeholder="Search..."
            />

            <i className="fa-solid fa-magnifying-glass absolute left-3 top-[42px] text-slate-500"></i>
          </div>

          {/* Filter */}
          <div className="w-full sm:w-36">
            <label className="text-sm text-slate-600 mb-1 block">
              Filter
            </label>

            <select className="border border-slate-200 p-2.5 rounded-xl text-sm bg-white w-full ">
              <option>All</option>
              <option>UK</option>
              <option>Pakistan</option>
              <option>USA</option>
            </select>
          </div>

          {/* Date Filter */}
          <div className="w-full sm:w-40">
            <label className="text-sm text-slate-600 mb-1 block">
              Filter by Date
            </label>

            <select className="border border-slate-200 p-2.5 rounded-xl text-sm bg-white w-full ">
              <option><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-calendar-days-icon lucide-calendar-days"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg> All Dates</option>
              <option>2020</option>
              <option>2021</option>
              <option>2022</option>
            </select>
          </div>

        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto bg-white rounded-2xl">

        <table className="w-full min-w-[900px]">

          <thead className="border-b border-slate-200">
            <tr className="text-slate-500 text-xs uppercase">

              {[
                "Clinic Name",
                "Date",
                "Clinic Owner",
                "Clinic Email",
                "Country",
              ].map((head) => (
                <th key={head} className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {head}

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
                      className="text-slate-400"
                    >
                      <path d="m7 20 5-5 5 5" />
                      <path d="m7 4 5 5 5-5" />
                    </svg>
                  </div>
                </th>
              ))}

              <th className="px-6 py-4 text-right whitespace-nowrap">
                Action
              </th>

            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">

            {bookings.map((item, i) => (
              <tr
                key={i}
                onClick={() => handleRowClick(item.id)}
                className="hover:bg-slate-50 transition cursor-pointer"
              >

                <td className="px-6 py-5 whitespace-nowrap font-medium text-slate-700">
                  {item.clinic}
                </td>

                <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-600">
                  {item.date}
                </td>

                <td className="px-6 py-5 whitespace-nowrap text-center">
                  {item.owner}
                </td>

                <td className="px-6 py-5 whitespace-nowrap text-center">
                  {item.email}
                </td>

                <td className="px-6 py-5 whitespace-nowrap text-center">
                  {item.country}
                </td>

                <td className="px-6 py-5 whitespace-nowrap text-right">
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="text-slate-400 hover:text-blue-500 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}