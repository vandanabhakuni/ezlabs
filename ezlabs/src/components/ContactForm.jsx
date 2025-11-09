import { useState } from "react";
import axios from "axios";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    // Front-End Validations
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      setStatus("Please fill all fields.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus("Please enter a valid email.");
      return;
    }

    try {
      const response = await axios.post(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        formData
      );

      // ✅ 3rd Case: Form submitted successfully
      if (response.status === 200 || response.status === 201) {
        setStatus("✅ Form Submitted Successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" }); // clear fields
      } else {
        setStatus("❌ Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("❌ Failed to send message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center bg-[#FFF7ED] px-4 sm:px-6 py-16 sm:py-20 overflow-hidden"
    >
      {/* Decorative Elements */}
      <img
        src="/assets/halfmandala.png"
        alt="Mandala Decoration"
        className="absolute top-0 left-0 w-48 sm:w-72 opacity-40 rotate-180 pointer-events-none"
      />
      <img
        src="/assets/halfmandala.png"
        alt="Mandala Decoration"
        className="absolute bottom-0 right-0 w-48 sm:w-72 opacity-40 pointer-events-none"
      />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 relative z-10">
        {/* Left Section for Large Screens */}
        <div className="hidden lg:flex flex-col justify-center text-gray-700 px-2 sm:px-6 lg:pl-12">
          <h3 className="text-sm uppercase tracking-wider text-orange-600 font-semibold mb-3">
            V FILMS
          </h3>

          <p className="text-base leading-relaxed mb-6">
            Whether you have an idea, a question, or simply want to explore how
            V can work together, we’re just a message away. Let’s catch up over
            coffee. Great stories begin with a conversation.
          </p>

          <div className="text-gray-700 text-base space-y-2">
            <p>
              <a
                href="mailto:verna@vannafilms.co.in"
                className="text-orange-600 font-medium hover:underline"
              >
                verna@vannafilms.co.in
              </a>
            </p>
            <p>+91 98716 84597</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-transparent text-gray-800 px-2 sm:px-6 lg:px-8 mx-auto w-full">
          <h2 className="text-xl sm:text-2xl font-serif font-semibold mb-1 text-center lg:text-left">
            Join the Story
          </h2>
          <div className="w-12 sm:w-16 h-[2px] bg-orange-500 mb-6 mx-auto lg:mx-0"></div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {["name", "email", "phone"].map((field) => (
              <input
                key={field}
                type={
                  field === "email"
                    ? "email"
                    : field === "phone"
                    ? "tel"
                    : "text"
                }
                name={field}
                placeholder={`Your ${field}*`}
                value={formData[field]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-3 bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            ))}

            <textarea
              name="message"
              placeholder="Your message*"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              className="w-full border border-gray-300 rounded-md px-4 py-3 bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
            />

            <button
              type="submit"
              className="bg-orange-500 text-white font-medium px-6 py-3 rounded-full hover:bg-orange-600 transition-all w-full sm:w-auto mx-auto block sm:inline-block"
            >
              Submit
            </button>
          </form>

          {status && (
            <p className="text-center mt-4 text-sm font-medium text-gray-600">
              {status}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
