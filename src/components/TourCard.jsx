import { Clock, MapPin, Users } from "lucide-react"; 

export default function TourCard({ tour, onBook }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
     
      <div className="relative">
        <img
          src={tour.image}
          alt={tour.title}
          className="  object-cover"
        />
        <span className="absolute top-3 left-3 bg-gray-900/70 text-white text-xs px-3 py-1 rounded-full">
          Available Now
        </span>
      </div>

    
      <div className="p-4">
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
          <Clock size={14} /> {tour.duration}
        </div>

        <h3 className="text-lg font-semibold mb-1">{tour.title}</h3>
        <p className="text-sm text-gray-600 mb-2">{tour.location}</p>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-green-600 font-bold text-lg">
            ₹{tour.price}
          </span>
          {tour.oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              ₹{tour.oldPrice}
            </span>
          )}
        </div>
        <button
          onClick={onBook}
          className=" my-2 w-1/3 bg-yellow-300 text-black font-semibold py-2 rounded-full hover:bg-yellow-500"
        >
          Book Now
        </button>

        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>📍 {tour.distance}</span>
          <span>
            <Users size={14} className="inline-block mr-1" />
            {tour.capacity} People
          </span>
        </div>
      </div>
    </div>
  );
}
