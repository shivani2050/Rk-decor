
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Customer Review",
    work: "False Ceiling Work",
    message:
      "The team was professional and the ceiling design was completed according to our requirements.",
  },
  {
    name: "Customer Review",
    work: "Interior Work",
    message:
      "Good communication and careful attention to the design details.",
  },
  {
    name: "Customer Review",
    work: "Gypsum Ceiling",
    message:
      "The work was completed with care. We are happy with the overall result.",
  },
];

function Testimonials() {
  return (
    <section className="bg-[#EDE5D8] px-6 py-24 md:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm uppercase tracking-[4px] text-[#9A7545]">
          Client Feedback
        </p>

        <h2 className="mb-14 text-3xl font-semibold text-[#171715] md:text-5xl">
          What People <span className="text-[#9A7545]">Say</span>
        </h2>

        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="rounded-xl bg-white p-8 shadow-sm"
            >
              <Quote className="mb-5 h-9 w-9 text-[#C6A36A]" />

              <div className="mb-5 flex gap-1 text-[#C6A36A]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={17} fill="currentColor" />
                ))}
              </div>

              <p className="mb-7 leading-7 text-gray-600">
                "{item.message}"
              </p>

              <h3 className="font-semibold text-[#171715]">
                {item.name}
              </h3>

              <p className="mt-1 text-sm text-gray-500">{item.work}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
