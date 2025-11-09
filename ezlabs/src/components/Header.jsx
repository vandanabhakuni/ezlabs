import { useState } from "react";
import { Menu, X } from "lucide-react"; // If you don't have lucide-react, run: npm i lucide-react

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#FFF7ED] py-4 px-6 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Name */}
        <h1 className="text-2xl md:text-3xl font-bold text-[#F97316] tracking-wide">
          EZ Labs
        </h1>

        {/* Desktop Navigation */}
        <nav className="hidden sm:flex space-x-6 text-gray-700 font-medium">
          <a href="#about" className="hover:text-[#F97316]">About</a>
          <a href="#services" className="hover:text-[#F97316]">Services</a>
          <a href="#portfolio" className="hover:text-[#F97316]">Portfolio</a>
          <a href="#contact" className="text-[#F97316] font-semibold">Contact</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="sm:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <nav className="sm:hidden mt-4 flex flex-col space-y-3 bg-[#FFF7ED] pb-4 text-gray-700 font-medium border-t pt-4">
          <a href="#about" className="hover:text-[#F97316]" onClick={() => setIsOpen(false)}>About</a>
          <a href="#services" className="hover:text-[#F97316]" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#portfolio" className="hover:text-[#F97316]" onClick={() => setIsOpen(false)}>Portfolio</a>
          <a href="#contact" className="text-[#F97316] font-semibold" onClick={() => setIsOpen(false)}>Contact</a>
        </nav>
      )}
    </header>
  );
}
