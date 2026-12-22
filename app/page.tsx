import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Packages from "@/components/Packages";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import StickyCta from "@/components/StickyCta";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main className="relative z-10 bg-bg">
        <Hero />
        <Work />
        <Packages />
        <Process />
      </main>
      <Footer />
      <StickyCta />
      <BackToTop />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
