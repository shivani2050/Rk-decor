import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `Hello RK Decor!
Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/917827926261?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section id="contact" className="bg-[#171715] px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm uppercase tracking-[4px] text-[#C6A36A]">
            Get In Touch
          </p>

          <h2 className="mb-6 text-4xl font-semibold text-white md:text-5xl">
            Let's Discuss Your <span className="text-[#C6A36A]">Project</span>
          </h2>

          <p className="mb-10 leading-7 text-[#A7A39C]">
            Have a ceiling or interior design project in mind? Contact RK Decor
            to discuss your requirements.
          </p>

          <div className="space-y-6 text-white">
            <div className="flex items-center gap-4">
              <Phone className="text-[#C6A36A]" />
              <a href="tel:+917827926261">+91 7827926261</a>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-[#C6A36A]" />
              <a href="mailto:krishnadecor840@gmail.com">
                krishnadecor840@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-[#C6A36A]" />
              <span>Mansha Vega Street, Bathola, Bhataula Village, Sector 82, Faridabad, Haryana 121007</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl bg-[#24231F] p-8"
        >
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full rounded-lg border border-gray-600 bg-transparent p-4 text-white outline-none focus:border-[#C6A36A]"
          />

          <input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className="w-full rounded-lg border border-gray-600 bg-transparent p-4 text-white outline-none focus:border-[#C6A36A]"
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-600 bg-[#24231F] p-4 text-white outline-none focus:border-[#C6A36A]"
          >
            <option value="">Select a Service</option>
            <option>Gypsum False Ceiling</option>
            <option>POP Ceiling</option>
            <option>Grid Ceiling</option>
            <option>Interior Design</option>
            <option>Lighting</option>
            <option>Repair & Maintenance</option>
          </select>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your project..."
            rows="4"
            required
            className="w-full rounded-lg border border-gray-600 bg-transparent p-4 text-white outline-none focus:border-[#C6A36A]"
          />

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C6A36A] px-6 py-4 font-semibold text-[#171715] transition hover:bg-white"
          >
            Send Enquiry <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
