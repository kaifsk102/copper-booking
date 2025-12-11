"use client";
import Image from "next/image";

const highlights = [
  { src: "/Highlights_card1.png", alt: "Red helicopter on grass" },
  { src: "/Highlighs_card2.png", alt: "Person in front of red helicopter" },
  { src: "/Highlights_card3.png", alt: "Pilot standing near aircrafts" },
  { src: "/Highlights_card4.png", alt: "Person posing with yellow helicopter" },
  { src: "/Highlights_card5.jpg", alt: "Cockpit inside helicopter" },
];

export default function Highlights() {
  return (
    <section className="mb-28" >
      
      <h2 className="text-center font-impact font-extrabold text-[70px] leading-[100%] tracking-[0.03em] uppercase text-gray-300 mb-20">
      OUR HIGHLIGHTS
      </h2>


      <div className="flex justify-center gap-10  overflow-x-auto scrollbar-hide ">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[317px] h-[365px] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={317}
              height={365}
              className="object-cover w-full h-full"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
