export default function Statesection(){
    return(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 mb-4">
  
  {/* Card 1: Total Bookings */}
  <div className="h-20 w-50 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-gray-400 mb-1">Total Bookings</p>
      <h3 className=" font-bold text-gray-900">342</h3>
    </div>
    <div className="w-10 h-10 rounded-full bg-[#1b64f2] flex items-center justify-center text-white">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
    </div>
  </div>

  {/* Card 2: Gross Revenues */}
  <div className="h-20 w-50 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-gray-400 mb-1">Gross revenues</p>
      <h3 className="font-bold text-gray-900">£41.2K</h3>
    </div>
    <div className="w-10 h-10 rounded-full bg-[#0052ff] flex items-center justify-center text-white">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
    </div>
  </div>

  {/* Card 3: Commission Shared */}
  <div className=" h-20 w-50 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-gray-400 mb-1">Commission Shared</p>
      <h3 className=" font-bold text-gray-900">-£4.1K</h3>
    </div>
    <div className="w-10 h-10 rounded-full bg-[#0066ff] flex items-center justify-center text-white">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
    </div>
  </div>

  {/* Card 4: Average Booking value */}
  <div className="h-20 w-50 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-gray-400 mb-1">Average Booking value</p>
      <h3 className=" font-bold text-[#00a854]">+£5,550</h3>
    </div>
    <div className="w-12 h-10 rounded-full bg-[#00a854] flex items-center justify-center text-white">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5">
      <path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>
    </div>
  </div>
  

</div>
    );
}