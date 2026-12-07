
import { ClipboardList, Ruler, PencilRuler, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description: "We understand your space, needs, and design preferences.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Site Measurement",
    description: "We measure the space and plan the project requirements.",
    icon: Ruler,
  },
  {
    number: "03",
    title: "Design & Planning",
    description: "We prepare a suitable ceiling and interior design plan.",
    icon: PencilRuler,
  },
  {
    number: "04",
    title: "Final Execution",
    description: "Our team completes the work with attention to detail.",
    icon: CheckCircle,
  },
];

function Process() {
  return (
    <section id="process" className="bg-[#171715] px-6 py-24 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm uppercase tracking-[4px] text-[#C6A36A]">
          How We Work
        </p>

        <h2 className="mb-14 text-3xl font-semibold text-white md:text-5xl">
          Our Working <span className="text-[#C6A36A]">Process</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="border-t border-[#C6A36A]/40 pt-7"
              >
                <span className="text-4xl font-light text-[#C6A36A]">
                  {step.number}
                </span>

                <Icon className="my-6 h-8 w-8 text-[#C6A36A]" />

                <h3 className="mb-3 text-xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="leading-7 text-[#A7A39C]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Process;
