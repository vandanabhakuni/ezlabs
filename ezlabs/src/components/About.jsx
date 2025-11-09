export default function About() {
  return (
    <section
      id="about"
      className="bg-[#FFF7ED] py-16 sm:py-20 px-4 sm:px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto text-center relative z-10 scale-95 sm:scale-100">
        {/* Title */}
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#F97316] mb-10 sm:mb-14"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          About Us
        </h2>

        {/* Main Row - stays row always */}
        <div className="flex flex-row justify-center items-center gap-10 sm:gap-16">
          {/* Left Side */}
          <div className="w-1/2 flex flex-col items-center">
            {/* Sticky Note */}
            <div className="bg-[#FFF1D6] rotate-[-4deg] shadow-md border border-yellow-300 p-4 sm:p-6 md:p-8 max-w-sm text-left">
              <p
                className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed"
                style={{ fontFamily: "Prata, serif" }}
              >
                Some craft films. Some build brands. Some curate art. We bring
                it all together — a collective of storytellers driven by one
                belief:
                <br />
                <br />
                Every project deserves to be more than just a message; it should
                become a masterpiece.
                <br />
                <br />
                From first spark to final frame — we shape stories that stay
                with you.
              </p>
            </div>

            {/* India Gate */}
            <div className="flex flex-col items-center mt-6 sm:mt-8">
              <img
                src="/assets/gate.png"
                alt="India Gate"
                className="w-20 sm:w-28 md:w-40"
              />
              <p
                className="italic text-gray-600 mt-2 text-[10px] sm:text-xs md:text-sm"
                style={{ fontFamily: "Allura, cursive" }}
              >
                Branding Experts
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="w-1/2 flex flex-col items-center">
            <img
              src="/assets/aboutteam.png"
              alt="Team Silhouettes"
              className="w-[180px] sm:w-[260px] md:w-[340px] lg:w-[420px] mb-4 sm:mb-6"
            />

            <div
              className="flex justify-between w-full max-w-[180px] sm:max-w-xs text-gray-700 italic text-[10px] sm:text-xs md:text-sm"
              style={{ fontFamily: "Marcellus, serif" }}
            >
              <span>Film Makers</span>
              <span>Art Curators</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 sm:mt-16">
          <p
            className="text-gray-700 mb-4 sm:mb-6 text-sm sm:text-base md:text-lg"
            style={{ fontFamily: "Prata, serif" }}
          >
            Take a closer look at the stories V bring to life.
          </p>

          <button className="bg-[#F97316] hover:bg-[#ea580c] text-white px-6 sm:px-7 py-2.5 rounded-full transition text-xs sm:text-sm md:text-base">
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
