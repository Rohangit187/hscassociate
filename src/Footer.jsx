
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaGlobe,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#102F59] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company Logo & Description */}
          <div>
            <div className="mb-6 w-full max-w-[220px]">
              <img
                src="/Logo1.jpg"
                alt="CSC & Associates Chartered Accountants"
                className="w-full h-auto object-contain"
              />
            </div>

            <p className="text-sm leading-7 text-gray-300">
              CSC & Associates is a professional Chartered Accountancy
              firm providing comprehensive Audit & Assurance, Tax Advisory,
              Risk Advisory and Global Business Management services.
              With over 40 years of professional experience, we are
              committed to delivering expertise, efficiency and
              dependable financial solutions.
            </p>

            <p className="mt-5 text-sm font-semibold text-[#28B6B4]">
              Success Through Efficiency – Efficiency Through Expertise.
            </p>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">
              Our Services
            </h4>

            <ul className="space-y-4 text-sm text-gray-300">

              <li>
                <a href="/services" className="flex items-center gap-2 hover:text-[#28B6B4] transition">
                  <FaArrowRight className="text-xs text-[#28B6B4]" />
                  Audit & Assurance
                </a>
              </li>

              <li>
                <a href="/services" className="flex items-center gap-2 hover:text-[#28B6B4] transition">
                  <FaArrowRight className="text-xs text-[#28B6B4]" />
                  Tax Advisory
                </a>
              </li>

              <li>
                <a href="/services" className="flex items-center gap-2 hover:text-[#28B6B4] transition">
                  <FaArrowRight className="text-xs text-[#28B6B4]" />
                  Risk Advisory
                </a>
              </li>

              <li>
                <a href="/services" className="flex items-center gap-2 hover:text-[#28B6B4] transition">
                  <FaArrowRight className="text-xs text-[#28B6B4]" />
                  Global Business Management
                </a>
              </li>

              <li>
                <a href="/about" className="flex items-center gap-2 hover:text-[#28B6B4] transition">
                  <FaArrowRight className="text-xs text-[#28B6B4]" />
                  About Our Firm
                </a>
              </li>

              <li>
                <a href="/contact" className="flex items-center gap-2 hover:text-[#28B6B4] transition">
                  <FaArrowRight className="text-xs text-[#28B6B4]" />
                  Contact Us
                </a>
              </li>

            </ul>
          </div>

          {/* Head Office */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">
              Head Office
            </h4>

            <ul className="space-y-5 text-sm text-gray-300">

              <li className="flex gap-3 items-start">
                <FaMapMarkerAlt className="text-[#28B6B4] mt-1 shrink-0" />

                <span className="leading-6">
                  P. No. 46, 1-10-68/8, 102, Alamelu Heights,
                  Chikoti Gardens, St. No. 3, Begumpet,
                  Hyderabad, Telangana, India.
                </span>
              </li>

              <li className="flex gap-3 items-start">
                <FaPhoneAlt className="text-[#28B6B4] mt-1 shrink-0" />

                <div className="flex flex-col gap-2">
                  <a href="tel:04040064798" className="hover:text-[#28B6B4] transition">
                    040-4006 4798
                  </a>

                  <a href="tel:04040116755" className="hover:text-[#28B6B4] transition">
                    040-40116755
                  </a>

                  <a href="tel:+919849641567" className="hover:text-[#28B6B4] transition">
                    +91 9849641567
                  </a>
                </div>
              </li>

              <li className="flex gap-3 items-start">
                <FaEnvelope className="text-[#28B6B4] mt-1 shrink-0" />

                <a
                  href="mailto:kishore.c@cscassociates.in"
                  className="hover:text-[#28B6B4] transition break-all"
                >
                  kishore.c@cscassociates.in
                </a>
              </li>

            </ul>
          </div>

          {/* Branch Office */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">
              Branch Office
            </h4>

            <ul className="space-y-5 text-sm text-gray-300">

              <li className="flex gap-3 items-start">
                <FaMapMarkerAlt className="text-[#28B6B4] mt-1 shrink-0" />

                <span className="leading-6">
                  D. No. 14-310, Edepalli,
                  Machilipatnam,
                  Andhra Pradesh, India.
                </span>
              </li>

              <li className="flex gap-3 items-center">
                <FaPhoneAlt className="text-[#28B6B4] shrink-0" />

                <a
                  href="tel:08672228741"
                  className="hover:text-[#28B6B4] transition"
                >
                  08672-228741
                </a>
              </li>

              <li className="flex gap-3 items-center">
                <FaGlobe className="text-[#28B6B4] shrink-0" />

                <a
                  href="https://www.cscassociates.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#28B6B4] transition break-all"
                >
                  www.cscassociates.in
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-400 text-center">
            © {new Date().getFullYear()} CSC & Associates. 
            All Rights Reserved. 
          </p>

          <p className="text-sm text-gray-400 text-center">
            Chartered Accountants | Professional Excellence Since 1978
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
