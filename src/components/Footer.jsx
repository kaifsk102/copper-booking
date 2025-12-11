"use client";
import Image from "next/image";
import { useState } from "react";
import BookingModal from "./BookingModal";

export default function Footer() {
  const [isBookingOpen, setIsBookingOpen] = useState(false); 

  return (
    <div className="bg-black text-white">
      
      <section
        className="text-center py-20 bg-black relative overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      >
        
        <Image
          src="/flylogo.png" 
          alt="Flying Helicopter"
          width={110}
          height={110}
          className="absolute left-[144px] top-[98px] opacity-80"
        />

       
        <p className="text-gray-300 font-inter text-sm mb-4 relative z-10">
          Experience private jet charters like never before
        </p>

       
        <h2 className="font-impact font-extrabold text-[46px] leading-[100%] tracking-[0.03em] uppercase text-center mb-6">
        SIT BACK, WE’LL COORDINATE THE <br /> REST.
        </h2>


        <button
        onClick={() => setIsBookingOpen(true)} 
         className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-md shadow-md hover:bg-yellow-500 transition relative z-10">
          Book Now
        </button>
      </section>

      {/* Footer Section */}
      <footer className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
       
          <div>
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png" 
                alt="RentnDrive Logo"
                width={80}
                height={40}
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              At Rentndrive, we redefine air travel with on-demand helicopter
              services. For business, leisure, or a unique experience, we
              provide seamless journeys.
            </p>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Service</a></li>
              <li><a href="#" className="hover:text-white">Resources</a></li>
              <li><a href="#" className="hover:text-white">About us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Help</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Customer Support</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold mb-4">Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Testimonial</a></li>
              <li><a href="#" className="hover:text-white">Solutions</a></li>
              <li><a href="#" className="hover:text-white">Insight</a></li>
            </ul>
          </div>
        </div>

        
        <div className="mt-12 border-t border-gray-800 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>
            © All rights reserved by{" "}
            <span className="font-medium text-white"> kaif</span>
          </p>
          <p>
            Developed by{" "}
            <span className="font-medium text-yellow-400">md kaif sk</span>
          </p>
        </div>

        <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                tour={null} 
                  />
      </footer>
    </div>
  );
}
