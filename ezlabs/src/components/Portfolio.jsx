export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#FFF7ED] px-4 sm:px-6 lg:px-16 py-16 sm:py-20 overflow-hidden"
    >
      {/* ---- Decorative Elements ---- */}
      <img
        src="/assets/cameralong.png"
        alt="Camera Illustration"
        className="absolute left-2 sm:left-6 lg:left-10 top-1/2 transform -translate-y-1/2 w-16 sm:w-32 lg:w-56 opacity-60"
      />

      <img
        src="/assets/halfmandala.png"
        alt="Mandala Decoration"
        className="absolute bottom-0 right-0 w-24 sm:w-48 lg:w-64 opacity-40"
      />

      {/* ---- Content ---- */}
      <div className="max-w-4xl text-center relative z-10 px-2 sm:px-6 scale-95 sm:scale-100">
        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-800 mb-2 font-serif">
          The Highlight Reel
        </h2>

        <img
          src="/assets/line.png"
          alt="Underline"
          className="mx-auto w-16 sm:w-24 lg:w-28 mb-4 opacity-80"
        />

        <p className="text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base lg:text-lg">
          Watch the magic we’ve captured.
        </p>

        {/* ---- YouTube Thumbnail + Play Button ---- */}
        <div className="relative w-full max-w-[850px] mx-auto flex items-center justify-center">
          {/* Play Button (no alt text) */}
          <button
            onClick={() => window.open("https://www.youtube.com", "_blank")}
            className="absolute z-10 flex items-center justify-center focus:outline-none"
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
            }}
          ></button>

          {/* YouTube Thumbnail (smaller size) */}
          <img
            src="/assets/youtube.png"
            alt="Portfolio Video Thumbnail"
            className="w-full sm:w-[350px] md:w-[500px] lg:w-[600px] h-auto rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
