"use client";

import Link from "next/link";
import { useState } from "react";

import Statesection from "./Statesection";
import Cardsection from "./Cardsection";
import Booking from "./bookingsection";
import Review from "./REviewsection";
import Financial from "./Financialsection";


export default function HeroSection({ id }: { id: string }) {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className=" bg-gray-10 rounded-xl">
<div className="flex flex-col lg:flex-row justify-between gap-6 mb-8"> {/* LEFT */}
   <div>
     <Link 
     href="/Clinic-mangements" 
     className="flex items-center gap-2 text-xs text-slate-500 mb-4 hover:text-blue-600" 
     > 
     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" > <path d="m15 18-6-6 6-6" /> </svg> Back to Clients </Link>
      <div className="flex flex-col md:flex-row md:items-center gap-4">
         <div className="p-3 bg-teal-50 rounded-xl w-fit">
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="h-8 w-8"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg> 
           </div> 
           <div>
             <h2 className="text-2xl font-bold"> {decodeURIComponent(id)} </h2> 
             <p className="text-slate-500 text-sm"> 32 Harley Street London • Active Since 5 Years </p> 
             </div> <div className="flex flex-wrap gap-2">
               <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex gap-2 hover:bg-blue-700 transition">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-5 h-5"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>
                 </svg>
                  Sync Appointments </button>
                   </div>
                    </div>
                     </div>
                      {/* RIGHT */} <div className="text-left lg:text-right"> 
                        <div className="text-4xl font-bold"> 4.7/5 </div>
                         <div className="text-yellow-400"> ★★★★☆ </div>
                           <p className="text-xs text-slate-400"> 88 Reviews </p>
                            </div>
                             </div>
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">

        {[
          "Overview",
          "Bookings",
          "Financials",
          "Reviews",
          "Audit Trails",
        ].map((tab) => (

          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full
            ${
              activeTab === tab
                ? "bg-blue-600 text-white"
                : "bg-slate-200"
            }`}
          >
            {tab}
          </button>

        ))}

      </div>


      {/* Content change */}

      {activeTab === "Overview" && (
        <>
          <Statesection />
          <Cardsection />
        </>
      )}

      {activeTab === "Bookings" && (
        <Booking/>
      )}

      {activeTab === "Financials" && (
        <Financial />
      )}

      {activeTab === "Reviews" && (
        <Review />
      )}

      {activeTab === "Audit Trails" && (
        <h1>Audit Trails Data</h1>
      )}

    </div>
  );
}