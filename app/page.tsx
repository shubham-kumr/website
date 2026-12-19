import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { SKILLS } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <Nav />
      <main className="relative z-10 bg-bg">
        <Hero />
        <Manifesto />
        <div className="relative z-10 overflow-x-clip py-10">
          <Marquee items={SKILLS} tilt={-3} tone="ember" />
          <div className="-mt-4">
            <Marquee items={["Available for work", "Let's build something", "Design × Code"]} reverse tilt={2} />
          </div>
        </div>
        <Work />
        <Services />
        <Process />
        <About />
      </main>
      <Footer />
      <BackToTop />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
