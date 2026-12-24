
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Contact Us", path: "/contact" },
  ];

  const linkClass = ({ isActive }) =>
    `relative font-semibold text-sm transition-all duration-300 hover:text-[#07969A]
    ${
      isActive
        ? "text-[#07969A] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[2px] after:bg-[#07969A]"
        : "text-[#173B68]"
    }`;

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50 border-b border-gray-100">

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex h-20 items-center justify-between">

          {/* Company Logo & Name */}
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 shrink-0"
          >

            <div className="w-14 h-14 flex items-center justify-center overflow-hidden rounded-lg">
              <img
                src="/Logo1.jpg"
                alt="CSC & Associates Logo"
                className="w-auto h-auto object-contain"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-[#123B70] leading-tight">
                CSC & ASSOCIATES
              </span>

              <span className="text-[10px] sm:text-xs tracking-[2px] uppercase text-[#07969A] font-semibold mt-1">
                Chartered Accountants
              </span>
            </div>

          </NavLink>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">

            {navLinks.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={linkClass}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}

          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:block">

            <NavLink
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#123B70] hover:bg-[#07969A] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-sm"
            >
              Connect With Us
              <FaArrowRight className="text-xs" />
            </NavLink>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-lg bg-[#E8F5F5] text-[#123B70] text-2xl hover:bg-[#123B70] hover:text-white transition-all duration-300"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close Menu" : "Open Menu"}
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open
            ? "max-h-96 opacity-100 border-t border-gray-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div className="bg-white px-5 py-5 shadow-lg">

          <ul className="space-y-5">

            {navLinks.map((item) => (
              <li key={item.name}>

                <NavLink
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#07969A]"
                        : "text-[#173B68] hover:text-[#07969A]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>

              </li>
            ))}

          </ul>

          {/* Mobile CTA */}
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-center gap-3 w-full bg-[#123B70] hover:bg-[#07969A] text-white font-semibold text-sm py-3 rounded-lg transition-all duration-300"
          >
            Connect With Us
            <FaArrowRight className="text-xs" />
          </NavLink>

        </div>

      </div>

    </header>
  );
};

export default Navbar;
