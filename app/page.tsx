import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
