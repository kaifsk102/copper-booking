"use client";
import Image from "next/image";
import { useRef, useState } from "react";

const people = [
  { name: "Crystal Maiden", role: "UIUX Designer", text: "The quality of the design is top-notch, and I love how organized the files are. It’s easy to find what I need.", img: "/avatar2.png" },
  { name: "Roshan Pro Max", role: "UIUX Designer", text: "Perfect for quick prototyping! The designs are professional and work seamlessly with my workflow.", img: "/avatar2.png" },
  { name: "Mirana Marci", role: "3D Designer", text: "I was blown away by how complete this UI Kit is. It has everything I need, from assets to components.", img: "/avatar2.png" },
  { name: "Hearts of Taras", role: "Logo Designer", text: "Amazing work! The color schemes are vibrant, and the icons fit perfectly with all my projects.", img: "/avatar2.png" },
  { name: "Dazzle Healer", role: "Front End Developer", text: "This kit exceeded my expectations! The components are versatile and make implementation much easier.", img: "/avatar2.png" },
  { name: "Phantom Assassin", role: "Illustrator", text: "Everything looks modern and clean. I love using these assets in my creative projects!", img: "/avatar2.png" },
];

function TestimonialCard({ person }) {
  return (
    <div className="bg-white border border-[#EEE] rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
          <Image src={person.img} alt={person.name} width={48} height={48} className="w-full h-full object-cover" />
        </div>
        <div>
          <h4 className="font-semibold text-[#0F1125]">{person.name}</h4>
          <p className="text-sm text-[#717276]">{person.role}</p>
        </div>
      </div>
      <p className="text-[#353535] text-sm mb-4">{person.text}</p>
      <div className="flex gap-1 text-[#FFCB22]">
        {Array(5).fill(0).map((_, i) => (<span key={i}>★</span>))}
      </div>
    </div>
  );
}

function BlurColumn({ items }) {
  const scrollRef = useRef();
  const [scrollTop, setScrollTop] = useState(0);
  const [scrollHeight, setScrollHeight] = useState(1); 
  const [clientHeight, setClientHeight] = useState(1);

  const handleScroll = () => {
    const el = scrollRef.current;
    setScrollTop(el.scrollTop);
    setScrollHeight(el.scrollHeight);
    setClientHeight(el.clientHeight);
  };

  const topOpacity = Math.min(scrollTop / 40, 1); 
  const bottomOpacity = Math.min((scrollHeight - clientHeight - scrollTop) / 40, 1); // stronger blur at bottom

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="flex-1 relative max-h-[520px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300"
    >
      {items.map((p, idx) => (
        <TestimonialCard key={idx} person={p} />
      ))}

      
      <div
        className="pointer-events-none absolute top-0 left-0 w-full h-12 bg-white backdrop-blur-md"
        style={{ opacity: topOpacity }}
      ></div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 w-full h-12 bg-white backdrop-blur-md"
        style={{ opacity: bottomOpacity }}
      ></div>
    </div>
  );
}

export default function Testimonials() {
  const mid = Math.ceil(people.length / 2);
  const firstColumn = people.slice(0, mid);
  const secondColumn = people.slice(mid);

  return (
    <section className="relative max-w-[1300px] mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-12">

        <div className="flex-1">
          <h2 className="font-[Impact] text-[50px] leading-[59px] tracking-[0.03em] uppercase text-[#2D2D2D]">
            Trusted by Many,<br /> Loved by All
          </h2>
          <p className="font-[Inter] text-[#353535] mt-8 max-w-[420px] text-base">
            Our passengers' experiences reflect our dedication to exceptional
            helicopter travel. From luxury getaways to quick city transfers, see
            how we’ve taken their journeys to new heights.
          </p>
        </div>


        <div className="flex-1 flex gap-6 relative">
          <BlurColumn items={firstColumn} />
          <BlurColumn items={secondColumn} />
        </div>
      </div>
    </section>
  );
}
