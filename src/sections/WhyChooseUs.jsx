
import {
  Award,
  Lightbulb,
  Palette,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

function WhyChooseUs() {

  const reasons = [
    {
      icon: Award,
      title: "Quality Work",
      description:
        "We focus on quality materials and careful finishing in every project.",
    },
    {
      icon: Lightbulb,
      title: "Modern Designs",
      description:
        "Discover modern gypsum, POP and designer ceiling solutions.",
    },
    {
      icon: Palette,
      title: "Creative Solutions",
      description:
        "Design ideas for beautiful homes, offices and commercial spaces.",
    },
    {
      icon: ShieldCheck,
      title: "Complete Solutions",
      description:
        "From ceiling installation to interior and partition work, we offer multiple solutions.",
    },
  ];

  return (
    <section className="bg-[#EDE5D8] py-24 px-6 text-[#171715]">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}

        <div>

          <p className="text-[#A17D48] uppercase tracking-[4px] text-sm font-semibold">
            Why Choose RK Decor
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5 leading-tight">
            We Create Spaces
            <span className="text-[#A17D48]">
              {" "}That Inspire.
            </span>
          </h2>

          <p className="text-gray-700 mt-6 leading-8">
            At RK Decor, we bring together modern ceiling
            designs, creative interior ideas and practical
            solutions to transform your spaces.
          </p>

          <div className="mt-8 space-y-4">

            {[
              "Modern Ceiling Designs",
              "Home & Office Interior Solutions",
              "Gypsum, Grid & POP Work",
              "Repair & Maintenance Services",
            ].map((item, index) => (
              <div key={index} className="flex gap-3 items-center">
                <CheckCircle2 className="text-[#A17D48]" size={21} />
                <span className="font-medium">{item}</span>
              </div>
            ))}

          </div>

        </div>

        {/* Right Cards */}

        <div className="grid sm:grid-cols-2 gap-5">

          {reasons.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white p-7 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >

                <div className="w-14 h-14 bg-[#171715] text-[#C6A36A] flex items-center justify-center">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold mt-6">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm mt-4 leading-7">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;
