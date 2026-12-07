
import { CheckCircle2, ArrowUpRight } from "lucide-react";

function About() {
  const features = [
    "Modern Gypsum Ceiling Designs",
    "Professional Grid & POP Work",
    "Creative Interior Solutions",
    "Quality Workmanship",
  ];

  return (
    <section
      id="about"
      className="bg-[#EDE5D8] text-[#171715] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
            alt="Modern RK Decor Interior Design"
            className="w-full h-[450px] object-cover"
          />

          <div className="absolute -bottom-6 -right-4 bg-[#C6A36A] p-6  "   >
            <h3 className="text-3xl font-bold">RK Decor</h3>
            <p className="text-sm">Interior Design Studio</p>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <p className="text-[#A17D48] uppercase tracking-[4px] text-sm font-semibold">
            About Our Company
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5 leading-tight">
            Creating Beautiful Spaces
            <span className="text-[#A17D48]">
              {" "}With Modern Designs
            </span>
          </h2>

          <p className="text-gray-700 mt-6 leading-8">
            RK Decor is an interior design and false ceiling
            company based in Faridabad, Haryana. We specialize
            in gypsum ceilings, grid ceilings, POP designs
            and modern interior solutions.
          </p>

          <div className="mt-8 space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="text-[#A17D48]" size={21} />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 mt-9 bg-[#171715] text-white px-7 py-4 hover:bg-[#A17D48] transition"
          >
            Contact Us
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
