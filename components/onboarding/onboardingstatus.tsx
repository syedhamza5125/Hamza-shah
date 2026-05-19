export default function Onboardingstatus() {
  const cards = [
    {
      title: "CQC Matched",
      value: "142",
      icon: (
       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
      ),
      iconBg: "bg-blue-600",
    },
    {
      title: "Partial Matched",
      value: "31",
      icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
      ),
      iconBg: "bg-blue-500",
    },
    {
      title: "No Matched",
      value: "2113",
      icon: (
       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
      ),
      iconBg: "bg-blue-600",
    },
    {
      title: "Rejected",
      value: "31",
      icon: (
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
  className="rotate-90"
>
  <path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"/>
</svg>
      ),
      iconBg: "bg-pink-500",
    },
  ];

  return (
    <div className="w-full px-2 sm:px-4 mb-8">
      
      {/* GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        
        {cards.map((item, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center"
          >
            {/* Left */}
            <div>
              <p className="text-xs text-slate-900">{item.title}</p>
              <p className="text-lg font-bold">{item.value}</p>
            </div>

            {/* Icon */}
            <div className={`p-2 rounded-full text-white ${item.iconBg}`}>
              {item.icon}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}