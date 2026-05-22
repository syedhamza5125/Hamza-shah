export default function Financial(){
    return(
      
      <div className="bg-gray-200 rounded-2xl p-6 flex justify-between items-center ">

        <div>

          <h4 className="font-bold text-slate-800">
            Estimated Payout-May 2026
          </h4>

          <p className="text-sm text-slate-600 pt-4">
            proceed automticly on 31 May to your stripe accept
          </p>

        </div>
      <div className="flex items-center gap-4">
  <h2 className="text-[20px] font-bold">
    +€5553
  </h2>

 <button className="bg-blue-500 text-white px-4 py-2 rounded-2xl text-sm hover:bg-blue-600 transition">
  Withdraw Pay
</button>
</div>
      </div>
    );

}