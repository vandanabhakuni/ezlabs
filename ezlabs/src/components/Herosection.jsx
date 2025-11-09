export default function HeroSection() {
  return (
    <section
      id="hero"
      className="bg-[#FFF7ED] min-h-screen flex justify-center items-center px-6 py-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Section (Logo + Mandala) */}
        <div className="flex justify-center lg:justify-start relative">
          <div className="relative">
            <img
              src="/assets/mandala.png"
              alt="Mandala Design"
              className="opacity-70"
              style={{
                width: "565px",
                height: "565px",
                objectFit: "contain",
              }}
            />
            <h1
              className="absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl md:text-7xl text-gray-800"
              style={{ fontFamily: "Playfair Display, serif", fontWeight: 600 }}
            >
              <span
                className="text-[#F97316] mr-2 italic"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                V
              </span>
              Films
            </h1>
          </div>
        </div>

        {/* Right Section (Text Content) */}
        <div className="text-center flex flex-col items-center">
          {/* Main Tagline */}
          <p
            className="text-3xl sm:text-4xl md:text-5xl leading-relaxed mb-6 text-center"
            style={{
              fontFamily: "Allura, cursive",
              color: "#0F2B46",
              maxWidth: "820px",
              lineHeight: "1.4",
            }}
          >
            Varnan is where stories find <br /> their voice and form
          </p>

          {/* Films . Brands . Art */}
          <p
            className="text-[#F97316] text-lg md:text-xl mb-6 tracking-wide text-center"
            style={{ fontFamily: "Marcellus, serif" }}
          >
            Films . Brands . Art
          </p>

          {/* Description */}
          <p
            className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl text-center"
            style={{ fontFamily: "Prata, serif" }}
          >
            Since 2008, V’s been telling stories — stories of people, their
            journeys, and the places that shape them. Some begin in polished
            boardrooms, others in humble village squares. But every story starts
            the same way: by listening with intuition.
            <br />
            <br />V believes it takes trust, patience, and an eye for the unseen
            to capture what truly matters. V doesn’t just tell stories — V
            honors them.
          </p>
        </div>
      </div>
    </section>
  );
}
