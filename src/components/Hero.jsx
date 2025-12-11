import BookingForm from "./BookingForm";

export default function Hero() {
  return (
    <section className="mx-auto  h-[950px] opacity-100 rounded-bl-[30px] rounded-br-[30px] bg-[#0E0E0E] overflow-hidden" id="home">
      
      <div className="absolute inset-0 bg-[url('/gride.svg')] opacity-20"></div>
 
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <p className="absolute top-32 text-[18px] font-thin mb-2">Feel the Experience</p>
        <h1 className="absolute top-40   font-[Impact] font-normal text-[104px] leading-[100%] 
        tracking-[0.03em] uppercase text-white">
          Fly Fast. Land in Style.
        </h1>
      </div>

      <img
        src="/helicopter.png"
        alt="Helicopter"
        className="absolute w-[1430px] h-[715px] top-[176px] left-[30px] opacity-100"
      />

            <div className="absolute top-[754px] left-[67px]  opacity-100 w-[80%] md:w-[90%] lg:w-[90%] z-20">
        <BookingForm />
      </div>
    </section>
  );
}
