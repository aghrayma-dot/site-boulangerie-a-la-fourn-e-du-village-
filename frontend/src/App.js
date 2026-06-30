import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { WhyUs } from "@/components/WhyUs";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { HoursLocation } from "@/components/HoursLocation";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className="App bg-white text-[#1E1A17] antialiased">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <WhyUs />
        <About />
        <Gallery />
        <Reviews />
        <HoursLocation />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
