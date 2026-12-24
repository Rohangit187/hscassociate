
import React from "react";
import {
  FaCheckCircle,
  FaAward,
  FaUsers,
  FaChartLine,
  FaArrowRight,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Aboutus = () => {
  const expertise = [
    "Audit & Assurance",
    "Tax Advisory",
    "Risk Advisory",
    "Global Business Management",
    "Corporate Financial Advisory",
    "Accounting & Compliance",
  ];

  const highlights = [
    {
      icon: FaAward,
      number: "40+",
      title: "Years of Experience",
    },
    {
      icon: FaUsers,
      number: "40",
      title: "Team Members",
    },
    {
      icon: FaChartLine,
      number: "1978",
      title: "Professional Journey Since",
    },
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Side - Company Image */}
          <div className="w-full relative">

            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/Burgos-Office.png"
                alt="CSC & Associates Chartered Accountants"
                className="w-full h-[300px] sm:h-[400px] lg:h-[520px] object-cover"
              />
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-5 right-4 sm:right-8 bg-[#123B70] text-white rounded-xl px-6 py-5 shadow-xl">
              <div className="text-3xl sm:text-4xl font-bold text-[#28B6B4]">
                40+
              </div>

              <p className="text-sm font-medium mt-1">
                Years of Excellence
              </p>
            </div>

          </div>

          {/* Right Side - Company Overview */}
          <div className="w-full">

            <p className="text-sm sm:text-base font-bold text-[#07969A] uppercase tracking-widest mb-3">
              About CSC & Associates
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B70] leading-tight mb-6">
              Building Trust Through
              <span className="block text-[#07969A] mt-2">
                Professional Excellence
              </span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-8 mb-5">
              CSC & Associates is a professional Chartered Accountancy
              firm established by CA C. Seshacharyulu, who has been
              in professional practice since 1978. With decades of
              experience in auditing, taxation and financial advisory,
              the firm has built a strong foundation of professional
              expertise and client relationships.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-8 mb-7">
              Under second-generation leadership led by Kishore C.,
              the firm combines its extensive professional experience
              with modern accounting practices, international financial
              reporting standards and technological developments to
              provide comprehensive business and financial solutions.
            </p>

            {/* Expertise */}
            <div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#123B70] mb-5">
                Our Professional Expertise
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {expertise.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 bg-[#F5F8FC] border border-gray-100 rounded-lg px-4 py-3 hover:border-[#07969A] transition-all duration-300"
                  >
                    <FaCheckCircle className="text-[#07969A] shrink-0" />

                    <span className="text-sm sm:text-base font-medium text-[#123B70]">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* CTA */}
            <NavLink
              to="/about"
              className="inline-flex items-center gap-3 mt-8 bg-[#123B70] hover:bg-[#07969A] text-white font-semibold px-7 py-3.5 rounded-lg transition-all duration-300"
            >
              Discover Our Firm
              <FaArrowRight className="text-sm" />
            </NavLink>

          </div>

        </div>

        {/* Company Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 lg:mt-24">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#F5F8FC] rounded-2xl p-7 text-center border border-gray-100 hover:shadow-lg transition-all duration-300"
              >

                <div className="w-14 h-14 mx-auto flex items-center justify-center bg-[#E5F4F4] text-[#07969A] rounded-xl text-2xl mb-4">
                  <Icon />
                </div>

                <h3 className="text-3xl font-bold text-[#123B70]">
                  {item.number}
                </h3>

                <p className="text-gray-600 font-medium mt-2">
                  {item.title}
                </p>

              </div>
            );
          })}

        </div>

        {/* Bottom Tagline */}
        <div className="mt-16 text-center max-w-3xl mx-auto">

          <h3 className="text-2xl sm:text-3xl font-bold text-[#123B70]">
            Success Through Efficiency
          </h3>

          <p className="text-lg text-[#07969A] font-semibold mt-2">
            Efficiency Through Expertise.
          </p>

          <p className="text-gray-500 mt-4 leading-7">
            Delivering professional excellence through experience,
            integrity and a commitment to client success.
          </p>

        </div>

      </div>

    </section>
  );
};

export default Aboutus;
