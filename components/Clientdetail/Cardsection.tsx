export default function Cardsection(){
    return(
        <div>



    
      
     {/* ================= CARDS ================= */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">

  {/* LEFT COLUMN */}
  <div className="lg:col-span-1 flex flex-col gap-6">

    {/* Basic Information */}
    <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">

      <div className="p-4 border-b border-blue-100 flex justify-between items-center">
        <h3 className="font-semibold text-gray-700">
          Basic Information   <p className="text-xs text-gray-400  justify-between  pt-4">
          Tell us about your practice
        </p>
        </h3>

        <button className="text-sm text-blue-600 pb-8">
          Edit
        </button>
      </div>

      <div className="p-4">

       

        <div className="space-y-4">

          <div className="flex justify-between ">
            <span>Practice Name</span>
            <span className="text-slate-500">St. Mary Hospital</span>
          </div>

          <div className="flex justify-between  ">
            <span>Practice Type</span>
            <span className="text-slate-500">22 Creative London</span>
          </div>

          <div className="flex justify-between ">
            <span>Registration Number</span>
            <span className="text-slate-500">Independent Clinic</span>
          </div>

          <div>

            <span className="block mb-2">
              Description
            </span>

             <div className="p-4">
            <textarea
              className="w-full h-32 sm:h-40 p-4 rounded-xl border border-blue-100 outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Type Details"
            />
          </div>

          </div>

        </div>

      </div>

    </div>



    {/* Address */}
    <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">

      <div className="p-4 border-b border-blue-100 flex justify-between">

        <h3 className="font-semibold text-gray-700">
          Address & Contact
        </h3>

        <button className="text-sm text-blue-600">
          Edit
        </button>

      </div>

      <div className="p-4 space-y-4">

        <div className="flex justify-between  pb-2">
          <span>Address</span>
          <span className="text-slate-500">London UK</span>
        </div>

        <div className="flex justify-between  pb-2">
          <span>City</span>
          <span className="text-slate-500">London</span>
        </div>

        <div className="flex justify-between  pb-2">
          <span>Country</span>
          <span className="text-slate-500">Pakistan</span>
        </div>

        <div className="flex justify-between  pb-2">
          <span>Phone</span>
          <span className="text-slate-500">02312323</span>
        </div>

        <div className="flex justify-between">
          <span>Website</span>
          <span className="text-slate-500">creative.co.uk</span>
        </div>

      </div>

    </div>

  </div>



  {/* MIDDLE */}
  <div className="lg:col-span-1 flex flex-col gap-6">

    {/* Clinic Owner */}
    <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">

      <div className="p-4 border-b border-blue-100 flex justify-between">

        <h3 className="font-semibold text-gray-700">
          Clinic Owner  <p className="text-xs text-gray-400  pt-4">
          Tell us about your practice
        </p>
        </h3>

        <button className="text-sm text-blue-600 pb-8">
          Edit
        </button>

      </div>

      <div className="p-4">

       

        <div className="space-y-4">

          <div className="flex justify-between  pb-2">
            <span>First Name</span>
            <span className="text-slate-500">Haider</span>
          </div>

          <div className="flex justify-between  pb-2">
            <span>Last Name</span>
            <span className="text-slate-500">Naqvi</span>
          </div>

          <div className="flex justify-between  pb-2">
            <span>Email</span>
            <span className="text-slate-500">example@gmail.com</span>
          </div>

          <div className="flex justify-between">
            <span>Role</span>
            <span className="text-slate-500">Practice Manager</span>
          </div>

        </div>

      </div>

    </div>



    {/* Practice Hours */}
    <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden">

      <div className="p-4 border-b border-blue-100 flex justify-between">

        <h3 className="font-semibold text-gray-700">
          Practice Hours
        </h3>

        <button className="text-sm text-blue-600">
          Edit
        </button>

      </div>

      <div className="p-4 space-y-4">

        <div>

          <p className="mb-2">
            Monday
          </p>

          <div className="grid grid-cols-2 gap-4">

            <div className=" p-2 rounded-xl bg-white">
              09:10 AM
            </div>

            <div className=" p-2 rounded-xl bg-white">
              09:10 PM
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>



  {/* RIGHT */}
  <div>

    <div className="bg-blue-50/50 rounded-2xl border border-blue-100 overflow-hidden h-full">

      <div className="p-4 border-b border-blue-100 flex justify-between">

        <h3 className="font-semibold text-gray-700">
          Documents
        </h3>

        <button className="text-sm text-blue-600">
          Edit
        </button>

      </div>


      <div className="p-4 space-y-3">

        <div className="bg-white  rounded-xl p-3 flex justify-between">

          <div>

            <h4>
              Vacations
            </h4>

            <p className="text-xs">
              PDF • 1.6GB
            </p>

          </div>

          📥

        </div>


        <div className="bg-white  rounded-xl p-3 flex justify-between">

          <div>

            <h4>
              Work Documents
            </h4>

            <p className="text-xs">
              PDF • 18MB
            </p>

          </div>

          📥

        </div>

      </div>

    </div>

  </div>

</div>
</div>
    );
}