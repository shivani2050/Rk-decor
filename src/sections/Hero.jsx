
import { ArrowRight, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[650px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0')",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-24 w-full">

        <p className="text-[#C6A36A] uppercase tracking-[4px] text-sm mb-6">
          Interior Design & False Ceiling Experts
        </p>

        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-3xl">
          Transform Your Space
          <span className="text-[#C6A36A]">
            {" "}Into Something Beautiful.
          </span>
        </h1>

        <p className="text-gray-300 text-lg mt-6 max-w-2xl leading-8">
          Discover modern gypsum ceilings, designer POP ceilings
          and premium interior solutions with RK Decor.
        </p>

        <div className="flex flex-wrap gap-4 mt-9">

          <a
            href="#contact"
            className="bg-[#C6A36A] text-black px-7 py-4 font-semibold flex items-center gap-2 hover:bg-white transition"
          >
            Get Free Consultation
            <ArrowUpRight size={18} />
          </a>

          <a
            href="#services"
            className="border border-white text-white px-7 py-4 flex items-center gap-2 hover:bg-white hover:text-black transition"
          >
            Explore Services
            <ArrowRight size={18} />
          </a>

        </div>
      </div>
    </section>
  );
}

export default Hero;
