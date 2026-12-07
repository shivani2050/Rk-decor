
import { ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-[#C6A36A]/30 bg-[#171715] px-6 py-10 md:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row">
        <div>
          <h2 className="text-2xl font-bold text-white">
            RK <span className="text-[#C6A36A]">DECOR</span>
          </h2>
          <p className="mt-2 text-sm text-[#A7A39C]">
            Transforming Spaces with Modern Ceiling & Interior Designs.
          </p>
        </div>

        <p className="text-sm text-[#A7A39C]">
          © {new Date().getFullYear()} RK Decor. All Rights Reserved.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-[#C6A36A] hover:text-white"
        >
          Back to Top <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
