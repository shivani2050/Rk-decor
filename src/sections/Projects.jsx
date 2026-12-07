
import { ArrowUpRight } from "lucide-react";

function Projects() {
  const projects = [
    {
      title: "Luxury Living Room",
      category: "Designer False Ceiling",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    },
    {
      title: "Modern Bedroom",
      category: "Gypsum Ceiling",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    },
    {
      title: "Elegant Interior",
      category: "Home Interior Design",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    },
    {
      title: "Modern Living Space",
      category: "Interior Decoration",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    },
    {
      title: "Luxury Interior",
      category: "Modern Ceiling Design",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
    },
    {
      title: "Premium Bedroom",
      category: "Interior Design",
      image:
        "https://images.unsplash.com/photo-1615874694520-474822394e73",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-[#EDE5D8] text-[#171715] py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-[#A17D48] uppercase tracking-[4px] text-sm">
            Our Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-5">
            Explore Our <span className="text-[#A17D48]">Projects</span>
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            Discover beautiful interior spaces and modern ceiling
            design inspirations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden bg-white"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[300px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="p-6 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-xl">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm mt-2">
                    {project.category}
                  </p>
                </div>

                <a
                  href="#contact"
                  aria-label={`Enquire about ${project.title}`}
                  className="w-11 h-11 bg-[#C6A36A] flex items-center justify-center"
                >
                  <ArrowUpRight size={20} />
                </a>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
