import SmoothScroll from "@/components/SmoothScroll";
import Toolbar from "@/components/Toolbar";
import Hero from "@/components/Hero";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Toolbar />
      <Hero />
      <Footer />
      <Booking />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
