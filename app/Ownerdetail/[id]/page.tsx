import Link from "next/link";
export default async function OwnerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="p-4 sm:p-6 lg:p-1 bg-gray-50 min-h-screen font-sans">

      {/* ================= HEADER (ADDED ABOVE CARDS) ================= */}
      <div className="flex flex-col gap-4 mb-6">

       
       {/* BACK BUTTON */}
       
        <Link href="/Onboarding" className="flex items-center gap-2 text-xs text-slate-500 hover:text-blue-600 w-fit"
       >
       <button className="flex items-center gap-2 text-xs text-slate-500 hover:text-blue-600 w-fit">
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
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Clinic
        </button>
        </Link>

        {/* TITLE SECTION */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* ICON */}
            <div className="p-3 bg-teal-50 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="h-8 w-8"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg>
            </div>

            {/* TEXT */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {decodeURIComponent(id)}
              </h2>

              <p className="text-slate-500 text-sm">
                32 Harley Street London W1G 9PL - Active Since
              </p>
            </div>

          </div>

          {/* BUTTONS */}
         {/* BUTTONS */}
<div className="flex flex-wrap gap-2">

  {/* REJECTED */}
  <button className="px-4 py-2 bg-pink-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-pink-600 transition">

    Rejected
  </button>

  {/* APPROVE APPLICATION */}
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700 transition">

    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/></svg>

    Approve Application
  </button>

</div>

        </div>
      </div>

      {/* ================= GRID CARDS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">

        {/* 1 */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            <h2>Submitted</h2>
            
          </div>
         
          <div className="p-4 space-y-3 text-sm">

            <div className="flex justify-between">
              <span>Clinic Name</span>
              <span className="text-gray-500">
                {decodeURIComponent(id)}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Address</span>
              <span className="text-gray-500">12 London, UK</span>
            </div>

            <div className="flex justify-between">
              <span>Provider Type</span>
              <span className="text-gray-500">Independent clinic</span>
            </div>

            <div className="flex justify-between">
              <span>CQC Rating</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                Good
              </span>
            </div>

            <div className="flex justify-between">
              <span>Manager</span>
              <span className="text-gray-500">Dr. Sarah Ahmad</span>
            </div>

          </div>
        </div>

        {/* 2 */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            Uploaded Document
          </div>

          <div className="p-4 space-y-3 text-sm">

            <div className="flex justify-between">
              <span>Registered Name</span>
              <span className="text-gray-500">
                {decodeURIComponent(id)}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Address</span>
              <span className="text-gray-500">12 London, UK</span>
            </div>

            <div className="flex justify-between">
              <span>CQC Status</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                Active
              </span>
            </div>

            <div className="flex justify-between">
              <span>CQC Rating</span>
              <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                Good
              </span>
            </div>

            <div className="flex justify-between">
              <span>Provider Type</span>
              <span className="text-gray-500">Independent Clinic</span>
            </div>

          </div>
        </div>

        {/* 3 */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            Match Confidence
          </div>

          <div className="p-6 space-y-4">

            {[
              { label: "Overall", value: 85 },
              { label: "Name", value: 85 },
              { label: "Address", value: 85 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>

                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* 4 */}
        <div className="lg:col-span-3 bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">

          <div className="p-4 border-b border-blue-100 font-semibold text-gray-700">
            Admin Notes (Internal Only)
          </div>

          <div className="p-4">
            <textarea
              className="w-full h-32 sm:h-40 p-4 rounded-xl border border-blue-100 outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Type Details"
            />
          </div>

        </div>

      </div>
    </div>
  );
}