"use client";
import { useState } from "react";
import BookingModal from "./BookingModal";

export default function Header() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="container mx-auto flex items-center justify-between py-6 ">
        
        <img src="/logo.png" alt="RentNDrive" className="h-12 " />

        
        <nav className="hidden md:flex gap-8 items-center text-white font-medium">
          <a href="#/" className="hover:text-yellow-400 transition">Home</a>
          <a href="#about" className="hover:text-yellow-400 transition">About us</a>
          <a href="#packages" className="hover:text-yellow-400 transition">Packages</a>
          <a href="#destination" className="hover:text-yellow-400 transition">Destination</a>
          <a href="#contact" className="hover:text-yellow-400 transition">Contact</a>
        </nav>

        
        <button
        onClick={() => setIsBookingOpen(true)} 
        className="ml-6 px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded-md font-semibold">
          Book Now
        </button>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        tour={null} 
      />
    </header>
  );
}
