// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-[#FFF7ED] py-6 text-center text-gray-600 text-sm border-t border-orange-100">
      <p>
        © {new Date().getFullYear()} <span className="text-[#F97316] font-semibold">EZ Labs</span> | Designed for Internship Test
      </p>
    </footer>
  );
}
