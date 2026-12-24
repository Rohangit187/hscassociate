
import React from "react";
import {
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
} from "react-icons/fa";

const CompanyContactInfo = () => {
  const contactCards = [
    {
      icon: FaBuilding,
      title: "Firm Name",
      content: (
        <>
          <p className="font-bold text-[#102F59]">
            CSC & ASSOCIATES
          </p>
          <p className="mt-1 text-sm">
            Chartered Accountants
          </p>
          <p className="mt-3 text-sm font-medium text-[#159D98]">
            Practice Since 1978
          </p>
        </>
      ),
    },
    {
      icon: FaMapMarkerAlt,
      title: "Head Office – Hyderabad",
      content: (
        <>
          <p>
            P. No. 46, 1-10-68/8, 102,
            Alamelu Heights, Chikoti Gardens,
            St. No. 3, Begumpet,
            Hyderabad, Telangana.
          </p>
        </>
      ),
    },
    {
      icon: FaMapMarkerAlt,
      title: "Branch Office – Machilipatnam",
      content: (
        <>
          <p>
            D. No. 14-310, Edepalli,
            Machilipatnam,
            Andhra Pradesh.
          </p>
        </>
      ),
    },
    {
      icon: FaPhone,
      title: "Contact Numbers",
      content: (
        <>
          <div className="space-y-2">
            <a
              href="tel:+914040064798"
              className="block hover:text-[#159D98] transition"
            >
              040-4006 4798
            </a>

            <a
              href="tel:+914040116755"
              className="block hover:text-[#159D98] transition"
            >
              040-40116755
            </a>

            <a
              href="tel:+919849641567"
              className="block hover:text-[#159D98] transition"
            >
              +91 9849641567
            </a>

            <p className="pt-2 text-xs text-gray-500">
              Hyderabad Head Office
            </p>

            <a
              href="tel:+918672228741"
              className="block hover:text-[#159D98] transition"
            >
              08672-228741
            </a>

            <p className="text-xs text-gray-500">
              Machilipatnam Branch
            </p>
          </div>
        </>
      ),
    },
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">

          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#159D98] mb-3">
            Contact Information
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F59]">
            Get In Touch With Us
          </h2>

          <p className="mt-5 text-gray-600 text-base sm:text-lg leading-8">
            Connect with CSC & ASSOCIATES for professional
            assistance in Audit, Taxation, Risk Advisory,
            Accounting and Global Business Management.
          </p>

        </div>

        {/* Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {contactCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#25B6AD]/50 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center text-xl transition-all duration-300 ${
                    index % 2 === 0
                      ? "bg-[#102F59]/10 text-[#102F59] group-hover:bg-[#102F59] group-hover:text-white"
                      : "bg-[#159D98]/10 text-[#159D98] group-hover:bg-[#159D98] group-hover:text-white"
                  }`}
                >
                  <Icon />
                </div>

                <h3 className="text-lg font-bold text-[#102F59] mb-4">
                  {card.title}
                </h3>

                <div className="text-gray-600 text-sm leading-7">
                  {card.content}
                </div>
              </div>
            );
          })}

        </div>

        {/* Additional Contact Details */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Email */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 bg-[#F4F7FA] rounded-2xl p-7 border border-gray-100">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#159D98]/10 flex items-center justify-center text-[#159D98] text-xl">
              <FaEnvelope />
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#102F59]">
                Partner Contact
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Kishore C. – Partner / Audit Head
              </p>

              <a
                href="mailto:kishore.c@cscassociates.in"
                className="mt-2 inline-block text-[#159D98] font-medium hover:text-[#102F59] transition break-all"
              >
                kishore.c@cscassociates.in
              </a>
            </div>
          </div>

          {/* Website */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 bg-[#F4F7FA] rounded-2xl p-7 border border-gray-100">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#102F59]/10 flex items-center justify-center text-[#102F59] text-xl">
              <FaGlobe />
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#102F59]">
                Official Website
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Visit our website to learn more about
                our professional services.
              </p>

              <a
                href="https://www.cscassociates.in"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[#159D98] font-semibold hover:text-[#102F59] transition"
              >
                www.cscassociates.in
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Tagline */}
        <div className="mt-14 text-center border-t border-gray-100 pt-9">
          <p className="text-[#102F59] text-base sm:text-lg font-semibold">
            Success Through Efficiency – Efficiency Through Expertise.
          </p>
        </div>

      </div>
    </section>
  );
};

export default CompanyContactInfo;
