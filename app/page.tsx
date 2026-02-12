import Hero from "@/components/section/hero";
import About from "@/components/section/about";
import Services from "@/components/section/services";
import Pricing from "@/components/section/paket";
import Testimonial from "@/components/section/testimonial";
import Support from "@/components/section/support";

export default function Home() {
  return (
    <>
      {/* Section Hero sebagai pembuka */}
      <Hero />

      {/* Anda bisa menambahkan section lain di sini nanti */}
      <About />
      <Services />
      <Pricing />
      <Testimonial />
      <Support />
    </>
  );
}
