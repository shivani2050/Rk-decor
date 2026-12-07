
import {
  Layers,
  Grid3X3,
  Paintbrush,
  Home,
  Lightbulb,
  Building2,
  PanelsTopLeft,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

function Services() {
  const services = [
    {
      icon: Layers,
      title: "Gypsum False Ceiling",
      description:
        "Modern gypsum, designer, single-layer, multi-layer and cove ceiling designs.",
    },
    {
      icon: Grid3X3,
      title: "Grid Ceiling Work",
      description:
        "Aluminium grid, T-grid, modular and commercial office ceiling solutions.",
    },
    {
      icon: Paintbrush,
      title: "POP Ceiling Work",
      description:
        "Beautiful POP false ceilings, decorative ceiling and POP border designs.",
    },
    {
      icon: Home,
      title: "Designer False Ceiling",
      description:
        "Luxury ceiling designs for living rooms, bedrooms and halls.",
    },
    {
      icon: Lightbulb,
      title: "Lighting Work",
      description:
        "LED strip lighting, cove lighting, panel lights and spotlights installation.",
    },
    {
      icon: Building2,
      title: "Interior Design",
      description:
        "Creative home, office and commercial interior design solutions.",
    },
    {
      icon: PanelsTopLeft,
      title: "Partition Work",
      description:
        "Gypsum partitions, office partitions and room partition solutions.",
    },
    {
      icon: Wrench,
      title: "Repair & Maintenance",
      description:
        "False ceiling repair, gypsum board replacement and ceiling renovation.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#171715] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">

          <p className="text-[#C6A36A] uppercase tracking-[4px] text-sm">
            What We Offer
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Our Premium <span className="text-[#C6A36A]">Services</span>
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            We provide modern ceiling and interior solutions
            to transform your home and workspace.
          </p>

        </div>

        {/* Services Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group border border-white/10 p-7 bg-[#22221F] hover:bg-[#C6A36A] hover:text-black transition duration-300"
              >

                <div className="w-14 h-14 flex items-center justify-center bg-[#C6A36A]/15 text-[#C6A36A] group-hover:bg-black/10 group-hover:text-black transition">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-semibold mt-7">
                  {service.title}
                </h3>

                <p className="text-gray-400 group-hover:text-black/70 mt-4 leading-7 text-sm">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#C6A36A] group-hover:text-black mt-7 font-semibold text-sm"
                >
                  Learn More
                  <ArrowUpRight size={17} />
                </a>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Services;
