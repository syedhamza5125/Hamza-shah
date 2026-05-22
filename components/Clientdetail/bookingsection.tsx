"use client";


export default function Booking() {
   const getInitials = (name: string) => {
    if (!name) return "NA";

    const parts = name.trim().split(" ");

    return parts.length > 1
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : name[0].toUpperCase();
  };

  const bookings = [
    {
      name: "Mr harry",
      Date: " 10 12-may",
      Doctor: "Dr sarah",
      amount: "£12,500",
      service: "General consultation",
      status: "Active",
    },
      {
      name: "Mr harry",
      Date: " 10 12-may",
      Doctor: "Dr sarah",
      amount: "£12,500",
      service: "General consultation",
      status: "Active",
    },
       {
      name: "Mr harry",
      Date: " 10 12-may",
      Doctor: "Dr sarah",
      amount: "£12,500",
      service: "General consultation",
      status: "Active",
    },
       {
      name: "Mr harry",
      Date: " 10 12-may",
      Doctor: "Dr sarah",
      amount: "£12,500",
      service: "General consultation",
      status: "Active",
    },
       {
      name: "Mr chips",
      Date: " 10 12-may",
      Doctor: "Dr sarah",
      amount: "£12,500",
      service: "General consultation",
      status: "Active",
    },
       {
      name: "Mr harry",
      Date: " 10 12-may",
      Doctor: "Dr sarah",
      amount: "£12,500",
      service: "General consultation",
      status: "Active",
    },
     
 
  ];

  return (
    <div className="bg-[#F8FAFC] p-4">

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">

        {/* Card */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Total Appointment</p>
            <h3 className="font-bold">15</h3>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Confirmed</p>
            <h3 className="font-bold">10</h3>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Pending</p>
            <h3 className="font-bold">0</h3>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Completed</p>
            <h3 className="font-bold text-green-600">2</h3>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">Cancelled</p>
            <h3 className="font-bold text-red-500">1</h3>
          </div>
        </div>

      </div>

      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row justify-between gap-4 mb-6">

        <h2 className="font-bold text-2xl text-slate-800 mt-6">
          Appointment  List
        </h2>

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

        </div>

      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto bg-white rounded-2xl">

        <table className="w-full min-w-[1100px]">

          <thead>
            <tr className="text-left text-sm border-b border-slate-200">
              <th className="p-4">patient Name</th>
              <th className="p-4">Date</th>
              <th className="p-4">Docter/Staff</th>
              <th className="p-4">Amount</th>
              <th className="p-4">service</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
<tbody>
  {bookings.map((item, index) => (
    <tr
      key={index}
      className="border-b border-slate-200 hover:bg-gray-50 cursor-pointer"
    >

      {/* Patient Name */}
      <td className="p-4">
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm">
            {getInitials(item.name)}
          </div>

          <span>{item.name}</span>

        </div>
      </td>

      <td className="p-4">{item.Date}</td>


      {/* Doctor */}
      <td className="p-4">
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm">
            {getInitials(item.Doctor)}
          </div>

          <span>{item.Doctor}</span>

        </div>
      </td>

      <td className="p-4">{item.amount}</td>

      <td className="p-4">{item.service}</td>

      <td className="p-4">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-xl text-xs">
          {item.status}
        </span>
      </td>

    </tr>
  ))}
</tbody>

        </table>

      </div>

    </div>
  );
}