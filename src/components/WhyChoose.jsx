"use client";
import { useState } from "react";

export default function WhyChooseUs() {
  const [active, setActive] = useState(1); 

  const features = [
    {
      id: 1,
      title: "Unparalleled Privacy & Comfort",
      desc: "Enjoy a private flight for relaxation, privacy, and elegance.",
      icon: "/privacy.svg",
      image: "/choose 1.png", 
    },
    {
      id: 2,
      title: "World-Class Safety and Service",
      desc: "Fly with peace of mind, knowing every journey is backed by elite pilots.",
      icon: "/saftey.svg",
      image: "/choose 2.png",
    },
    {
      id: 3,
      title: "100% Customer Satisfaction",
      desc: "We measure success by your smile and commit to memorable journeys.",
      icon: "/smile.svg",
      image: "/choose 3.png", 
    },
  ];

 
  const activeFeature = features.find((f) => f.id === active);

  return (
    <section className="relative max-w-7xl mx-auto px-6 py-16">
      
      <h2 className="text-center mb-12 text-[56px] md:text-[72px] font-impact font-extrabold tracking-[0.03em] uppercase text-gray-300">
        Why Choose Us.
      </h2>

      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">

        <div className="w-full lg:w-[560px] h-[320px] lg:h-[420px] rounded-2xl overflow-hidden shadow-lg transition-all duration-500">
          <img
            src={activeFeature.image}
            alt={activeFeature.title}
            className="w-full h-full object-cover"
          />
        </div>


        <div className="w-full lg:w-[560px]">
          {features.map((feature, index) => (
            <div key={feature.id}>
              <div
                onClick={() => setActive(feature.id)}
                className={`flex items-start gap-4 mb-10 cursor-pointer transition-all ${
                  active === feature.id
                    ? "text-black opacity-100"
                    : "text-[#bfbfbf] opacity-50"
                }`}
              >
                <span className="text-[20px] font-bold">{`0${feature.id}`}</span>
                <div>
                  <h3 className="font-bold text-[20px]">{feature.title}</h3>
                  <p className="text-[16px] mt-1 leading-snug">
                    {feature.desc}
                  </p>
                </div>
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="ml-auto w-6 h-6"
                />
              </div>
              {index !== features.length - 1 && (
                <hr className="border-gray-200 mb-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
