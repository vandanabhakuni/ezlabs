import React from "react";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#fff7ed] py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-20 scroll-mt-20"
    >
      {/* --- Heading Section --- */}
      <div className="max-w-6xl mx-auto text-center mb-10 sm:mb-12 md:mb-16">
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#F97316] mb-4 sm:mb-6"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          The storyboard reveals the breadth of our craft.
        </h2>
        <p
          className="text-gray-700 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed"
          style={{ fontFamily: "Prata, serif" }}
        >
          Every frame tells a story. From concept to completion, our work spans
          film production, branding, and art curation — weaving together visual
          narratives that move and inspire.
        </p>
      </div>

      {/* --- Service Cards --- */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 px-4">
        {/* Film Production */}
        <div className="shadow-lg rounded-lg overflow-hidden w-full sm:w-[45%] md:w-[280px] lg:w-[350px] hover:scale-105 transition-transform duration-300">
          <img
            src="/assets/fileproduction.png"
            alt="Film Production"
            className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[420px] object-cover"
          />
        </div>

        {/* Branding */}
        <div className="shadow-lg rounded-lg overflow-hidden w-full sm:w-[45%] md:w-[280px] lg:w-[350px] hover:scale-105 transition-transform duration-300">
          <img
            src="/assets/branding.png"
            alt="Branding"
            className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[420px] object-cover"
          />
        </div>

        {/* Art Curation */}
        <div className="shadow-lg rounded-lg overflow-hidden w-full sm:w-[45%] md:w-[280px] lg:w-[350px] hover:scale-105 transition-transform duration-300">
          <img
            src="/assets/artculture.png"
            alt="Art Curation"
            className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[420px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
