import SequenceScroll from "@/components/SequenceScroll";
import AboutReveal from "@/components/AboutReveal";
import Bento from "@/components/Bento";
import Stats from "@/components/Stats";
import Testimonial from "@/components/Testimonial";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black relative">
      <SequenceScroll />

      {/* 
        This z-10 relative container closes out the sticky 100vh canvas section
        and rolls up the rest of the Awwwards-style components over it.
      */}
      <div className="-mt-[100vh] relative z-10 bg-black">
        <AboutReveal />
        <Bento />
        <Stats />
        <Testimonial />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
