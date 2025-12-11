"use client";
import { useState } from "react";
import TourCard from "./TourCard";
import { Calendar, SlidersHorizontal } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import BookingModal from "./BookingModal"; 



const toursData = [
  {
    id: 1,
    title: "Gulmarg Highlights",
    location: "Gulmarg, Jammu & Kashmir",
    duration: "15-30 minutes",
    price: 15000,
    oldPrice: 20000,
    capacity: 2,
    distance: "15km",
    image: "/helicopter1.png",
  },
  {
    id: 2,
    title: "Gulmarg Deluxe",
    location: "Gulmarg, Jammu & Kashmir",
    duration: "15-30 minutes",
    price: 20000,
    oldPrice: 25000,
    capacity: 2,
    distance: "18km",
    image: "/helicopter2.png",
  },
  {
    id: 3,
    title: "Gulmarg Classic",
    location: "Gulmarg, Jammu & Kashmir",
    duration: "15-30 minutes",
    price: 15000,
    oldPrice: 20000,
    capacity: 2,
    distance: "12km",
    image: "/helicopter3.png",
  },
  {
    id: 4,
    title: "Gulmarg Scenic Ride",
    location: "Gulmarg, Jammu & Kashmir",
    duration: "15-30 minutes",
    price: 18000,
    oldPrice: 22000,
    capacity: 2,
    distance: "15km",
    image: "/helicopter4.png",
  },
  {
    id: 5,
    title: "Gulmarg Adventure",
    location: "Gulmarg, Jammu & Kashmir",
    duration: "15-30 minutes",
    price: 14000,
    oldPrice: 19000,
    capacity: 2,
    distance: "10km",
    image: "/helicopter5.png",
  },
  {
    id: 6,
    title: "Premium Gulmarg Tour",
    location: "Gulmarg, Jammu & Kashmir",
    duration: "15-30 minutes",
    price: 22000,
    oldPrice: 28000,
    capacity: 2,
    distance: "20km",
    image: "/helicopter6.png",
  },
];

export default function ToursGrid() {
  const [tours, setTours] = useState(toursData);
  const [filterOpen, setFilterOpen] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [selectedTour, setSelectedTour] = useState(null);



 
  const sortTours = (type) => {
    let sorted = [...tours];
    if (type === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (type === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (type === "distance") {
      sorted.sort(
        (a, b) =>
          parseInt(a.distance.replace("km", "")) -
          parseInt(b.distance.replace("km", ""))
      );
    }
    setTours(sorted);
    setFilterOpen(false);
  };

  return (
    <section className="relative max-w-7xl mx-auto px-6 py-12 text-black">
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-bold">Top Helicopter Tours</h2>

        <div className="flex gap-3 mt-4 md:mt-0 relative">
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            customInput={
              <button className="flex items-center gap-2 border rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-100 transition">
                <Calendar size={16} />{" "}
                {startDate
                  ? startDate.toLocaleDateString()
                  : "Select Date"}
              </button>
            }
          />


          
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 border rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-100 transition"
          >
            <SlidersHorizontal size={16} /> Filter
          </button>

          {/* Dropdown Menu */}
          {filterOpen && (
            <div className="absolute right-0 top-12 bg-white border rounded-lg shadow-md w-48 z-10">
              <ul className="text-sm">
                <li
                  onClick={() => sortTours("price-low")}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Price: Low to High
                </li>
                <li
                  onClick={() => sortTours("price-high")}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Price: High to Low
                </li>
                <li
                  onClick={() => sortTours("distance")}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Distance
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => (
          <TourCard key={tour.id} tour={tour} onBook={() => setSelectedTour(tour)} />
        ))}
      </div>


      <BookingModal
        isOpen={!!selectedTour}
        onClose={() => setSelectedTour(null)}
        tour={selectedTour}
      />
    </section>
  );
}
