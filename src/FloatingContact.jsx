
import { FaPhoneAlt } from "react-icons/fa";

const FloatingCall = () => {
  return (
    <a
      href="tel:918672228741"
      aria-label="Call CSC & Associates"
      className="
        fixed bottom-23 right-6 z-50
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
      <FaPhoneAlt className="text-xl sm:text-2xl text-white" />
    </a>
  );
};

export default FloatingCall;
