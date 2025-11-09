import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import About from "./components/About";
import HeroSection from "./components/Herosection";

export default function App() {
  return (
    <div className="font-[Poppins,sans-serif]">
      <Header />
      <HeroSection/>
      <About/>
      <Services/>
      <Portfolio />
      <ContactForm />
      <Footer />
    </div>
  );
}
