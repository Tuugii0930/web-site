import { Navbar } from "@/components/navigation/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Dining } from "@/components/sections/Dining";
import { Events } from "@/components/sections/Events";
import { Facilities } from "@/components/sections/Facilities";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { HotelExperience } from "@/components/sections/HotelExperience";
import { Rooms } from "@/components/sections/Rooms";
import { SkipLink } from "@/components/ui/SkipLink";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <HotelExperience />
        <Rooms />
        <Dining />
        <Facilities />
        <Events />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
