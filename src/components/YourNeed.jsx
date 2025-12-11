"use client";
import { useState } from "react";
import BookingModal from "./BookingModal";

export default function YourNeed() {
    const [isBookingOpen, setIsBookingOpen] = useState(false); 

  return (
    <section className="relative h-[834px] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/sky bg.jpg"
          alt="Clouds Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative max-w-3xl text-white z-10 -translate-y-42">
        <h1
          className="uppercase text-center"
          style={{
            fontFamily: "Impact, sans-serif",
            fontWeight: 400,
            fontSize: "46px",
            lineHeight: "100%",
            letterSpacing: "3%",
          }}
        >
          Wherever You Need To Be, Whenever You <br /> Need To Be There.
        </h1>

        <p
          className="mt-4 text-center text-white/90"
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "28px",
          }}
        >
          Airvoir is a cutting edge jet charter company offering flexible and
          personalized travel solutions across the globe. Our dedication to
          world-class service and unmatched convenience ensures that every
          flight is tailored to your needs.
        </p>

        <button
        onClick={() => setIsBookingOpen(true)} 
        className="mt-6 bg-white text-black font-semibold px-8 py-4 rounded-md shadow-lg hover:bg-yellow-400 ">
          Book Now
        </button>
      </div>


<div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-20 animate-float pointer-events-none">
  <img
    src="/helicopter7.png"
    alt="Helicopter"
    className="max-w-[600px] md:max-w-[800px] drop-shadow-2xl"
  />
</div>
<div className="absolute bottom-[-200px]  z-10 pointer-events-none">
        <img
          src="/cloud.png"
          alt="Cloud Layer"
          className="w-full object-cover"
        />
      </div>


      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        tour={null} 
          />
    </section>
  );
}
