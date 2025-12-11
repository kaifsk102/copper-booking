"use client";
import { useState } from "react";

export default function BookingModal({ isOpen, onClose, tour }) {
  const [formData, setFormData] = useState({
    name: "",
    passengers: 1,
    date: "",
  });

  if (!isOpen) return null; 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        passengers: formData.passengers,
        date: formData.date,
        destination: tour?.title || "Unknown", 
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("✅ Booking saved successfully!");
      onClose();
    } else {
      alert("❌ Failed to save booking.");
    }
  } catch (error) {
    console.error("Booking error:", error);
    alert("⚠️ Something went wrong while booking.");
  }
};


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-black text-center">
          Book {tour?.title}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
         
          <div>
            <label className="text-sm font-medium text-gray-600">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-3 mt-1 border-3 text-black border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:outline-none"
              required
            />
          </div>

          
          <div>
            <label className="text-sm font-medium text-gray-600">Passengers</label>
            <input
              type="number"
              name="passengers"
              min="1"
              max="6"
              value={formData.passengers}
              onChange={handleChange}
              className="w-full p-3 mt-1 border-3 text-black border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:outline-none"
              required
            />
          </div>

         
          <div>
            <label className="text-sm font-medium text-gray-600">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-3 mt-1 border-3 text-black border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:outline-none"
              required
            />
          </div>

          
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-black text-white font-semibold py-3 rounded-md hover:bg-gray-800 transition"
            >
              Confirm Booking
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-black border-3 border-gray-300 py-3 rounded-md hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
