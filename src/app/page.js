import Hero from "../components/Hero";
import WhyChoose from "../components/WhyChoose";
import ToursGrid from "../components/ToursGrid";
import Testimonials from "../components/Testimonials";
import YourNeed from "@/components/YourNeed";
import Highlights from "@/components/Highlights";

export default function Page() {
  return (
    <>
      
       <Hero id="/" />

      <section id="about" className=" container mx-auto  py-12">
        <WhyChoose />
      </section>

      <section id="packages" className=" container mx-auto  py-20">
        <ToursGrid />
      </section>
      
        <YourNeed id=""/>

      <section id="" className="container mx-auto  py-12">
        <Testimonials />
      </section>
        <Highlights id=""/>
      
    </>
  );
}
