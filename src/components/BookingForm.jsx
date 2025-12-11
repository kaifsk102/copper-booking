
export default function BookingForm() {
  return (
    <div className="bg-neutral-900 text-white rounded-t-2xl md:rounded-2xl shadow-2xl p-6">
      
      <div className="flex items-center gap-2 mb-6">
          <img src="/helicopter.svg" alt="helicopter" className="w-6 h-6 " />
        <span className=" font-semibold">Book Chopper</span>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
       
        <div>
          <label className="text-xs text-gray-300 mb-1 block">Destinations</label>
          <select className="w-full p-3 rounded-md bg-neutral-800 focus:outline-none">
            <option>Select Destinations</option>
            <option>Gulmarg, Jammu & Kashmir</option>
            <option>Leh, Ladakh</option>
            <option>Shimla, Himachal Pradesh</option>
          </select>
        </div>

        <div>
          <label className="text-xs text-gray-300 mb-1 block">Date</label>
          <input type="date" className="w-full p-3 rounded-md bg-neutral-800 focus:outline-none" />
        </div>

        <div>
          <label className="text-xs text-gray-300 mb-1 block">Number of passengers</label>
          <input type="number" placeholder="Passengers" className="w-full p-3 rounded-md bg-neutral-800 focus:outline-none" />
        </div>

        
        <div className="flex items-end">
          <button className="w-full p-3 rounded-md bg-yellow-400 text-black font-semibold hover:bg-yellow-500">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
