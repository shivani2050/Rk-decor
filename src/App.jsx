 import Contact from "./sections/Contact";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Hero from "./sections/Hero";
import Process from "./sections/Process";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Testimonials from "./sections/Testimonials";
import WhyChooseUs from "./sections/WhyChooseUs";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
       <Hero/>
       <About/>
       <Services/>
       <WhyChooseUs/>
       <Projects/>
       <Process/>
       <Testimonials/>
       <Contact/>
       <Footer/>
    </>
  );
}

export default App;
