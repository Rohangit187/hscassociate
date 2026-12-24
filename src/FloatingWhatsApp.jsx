
import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => {
  const phoneNumber = "918672228741";

  const message =
    "Hello CSC & Associates, I would like to know more about your Chartered Accountancy services. Please share the details.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CSC & Associates on WhatsApp"
      className="
        fixed bottom-6 right-6 z-50
        flex items-center justify-center
        w-12 h-12
        sm:w-15 sm:h-15
        rounded-full
        bg-[#102F59]
        border border-[#28B6B4]
        shadow-lg
        hover:bg-[#28B6B4]
        hover:scale-110
        transition-all
        duration-300
      "
    >
      <FaWhatsapp className="text-3xl sm:text-4xl text-white" />
    </a>
  );
};

export default FloatingWhatsApp;
