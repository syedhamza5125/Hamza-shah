"use client";

import { useRouter } from "next/navigation";

export default function Clientdetail() {
  const router = useRouter();

  const handleRowClick = (id: string) => {
    router.push(`/Clientdetail/${id}`);
  };

  const bookings = [
    {
      id: "harley-physio",
      name: "Harley St Physio LTD",
      address: "32 Harley Street London",
      booking: "245",
      revenue: "£12,500",
      active: "5 Years",
      status: "Active",
    },
    {
      id: "northgate",
      name: "Northgate Dermatology",
      address: "12 London UK",
      booking: "120",
      revenue: "£8,900",
      active: "3 Years",
      status: "Active",
    },
    {
      id: "parkside",
      name: "Park Side Woman",
      address: "Manchester UK",
      booking: "80",
      revenue: "£4,200",
      active: "2 Years",
      status: "Active",
    },
      {
      id: "harley-physio",
      name: "Harley St Physio LTD",
      address: "32 Harley Street London",
      booking: "245",
      revenue: "£12,500",
      active: "5 Years",
      status: "Active",
    },
    {
      id: "northgate",
      name: "Northgate Dermatology",
      address: "12 London UK",
      booking: "120",
      revenue: "£8,900",
      active: "3 Years",
      status: "Active",
    },
    {
      id: "parkside",
      name: "Park Side Woman",
      address: "Manchester UK",
      booking: "80",
      revenue: "£4,200",
      active: "2 Years",
      status: "Active",
    },
      {
      id: "harley-physio",
      name: "Harley St Physio LTD",
      address: "32 Harley Street London",
      booking: "245",
      revenue: "£12,500",
      active: "5 Years",
      status: "Active",
    },
    {
      id: "northgate",
      name: "Northgate Dermatology",
      address: "12 London UK",
      booking: "120",
      revenue: "£8,900",
      active: "3 Years",
      status: "Active",
    },
    {
      id: "parkside",
      name: "Park Side Woman",
      address: "Manchester UK",
      booking: "80",
      revenue: "£4,200",
      active: "2 Years",
      status: "Active",
    },
  ];

  return (
    <div className="bg-[#F8FAFC] p-4">

      {/* ================= HEADER ================= */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4 mb-6">

        <h2 className="font-bold text-2xl text-slate-800">
          Clinic List
        </h2>


        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">

          {/* Search */}
          <div className="relative w-full sm:w-72">

            <label className="text-sm text-slate-600 mb-1 block">
              Search Appointment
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

            <select className="border border-slate-200 p-2.5 rounded-xl text-sm bg-white w-full">

              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>

            </select>

          </div>


          {/* Date */}
          <div className="w-full sm:w-40">

            <label className="text-sm text-slate-600 mb-1 block">
              Filter by Date
            </label>

            <select className="border border-slate-200 p-2.5 rounded-xl text-sm bg-white w-full">

              <option>All</option>
              <option>1 Year</option>
              <option>2 Years</option>
              <option>5 Years</option>

            </select>

          </div>

        </div>

      </div>


      {/* ================= TABLE ================= */}

      <div className="overflow-x-auto bg-white rounded-2xl">

        <table className="w-full min-w-[1100px]">

          <thead className="border-b border-slate-200">

            <tr className="text-slate-500 text-xs uppercase">

              {[
                "Registered Name",
                "Address",
                "Total Booking",
                "Gross Revenue",
                "Active Since",
                "Status",
              ].map((head) => (

                <th
                  key={head}
                  className="px-6 py-4 whitespace-nowrap"
                >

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
                    >
                      <path d="m7 20 5-5 5 5" />
                      <path d="m7 4 5 5 5-5" />
                    </svg>

                  </div>

                </th>

              ))}

              <th className="px-6 py-4 text-right">
                Action
              </th>

            </tr>

          </thead>


          <tbody className="divide-y divide-slate-200">

            {bookings.map((item, i) => (

              <tr
                key={i}
                onClick={() => handleRowClick(item.id)}
                className="hover:bg-slate-50 cursor-pointer"
              >

                <td className="px-6 py-5">
                  {item.name}
                </td>

                <td className="px-6 py-5">
                  {item.address}
                </td>

                <td className="px-6 py-5 text-center">
                  {item.booking}
                </td>

                <td className="px-6 py-5 text-center">
                  {item.revenue}
                </td>

                <td className="px-6 py-5 text-center">
                  {item.active}
                </td>

                <td className="px-6 py-5 text-center">

                  <span className="bg-green-100 text-green-700 px-4 py-1 rounded-xl text-sm">

                    {item.status}

                  </span>

                </td>


                <td className="px-6 py-5 text-right">

                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="text-slate-400 hover:text-blue-500"
                  >

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0Z"/>
                      <circle cx="12" cy="12" r="3"/>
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