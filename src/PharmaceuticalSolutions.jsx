
import React from "react";
import {
  FaFileInvoiceDollar,
  FaBalanceScale,
  FaShieldAlt,
  FaGlobe,
  FaClipboardCheck,
  FaChartLine,
  FaBuilding,
  FaCalculator,
  FaUsers,
  FaFileAlt,
  FaSearch,
  FaHandshake,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    number: "01",
    title: "Audit & Assurance",
    description:
      "Comprehensive audit and assurance services designed to strengthen financial transparency, accuracy and regulatory compliance.",
    icon: FaClipboardCheck,
    features: [
      "Statutory & Internal Audits",
      "Tax Audits",
      "Bank & Insurance Audits",
      "Due Diligence",
      "System & Management Audit",
      "Reviews & Certifications",
    ],
  },
  {
    number: "02",
    title: "Tax Advisory",
    description:
      "Professional tax advisory and compliance solutions to help businesses and individuals navigate complex taxation requirements.",
    icon: FaFileInvoiceDollar,
    features: [
      "Income Tax & Wealth Tax",
      "GST Compliance & Returns",
      "TDS / TCS Filing",
      "Tax Assessments & Appeals",
      "Transfer Pricing",
      "Tax Registration & Advisory",
    ],
  },
  {
    number: "03",
    title: "Risk Advisory",
    description:
      "Strategic risk management and internal control solutions that help organizations improve business processes and operational efficiency.",
    icon: FaShieldAlt,
    features: [
      "Internal Audit",
      "Business Process Evaluation",
      "Internal Control Assessment",
      "Risk Assessment & Review",
      "SOP Documentation",
      "SOX Compliance",
    ],
  },
  {
    number: "04",
    title: "Global Business Management",
    description:
      "Integrated business management and financial consulting services supporting organizations in their growth and operational journey.",
    icon: FaGlobe,
    features: [
      "Company Formation",
      "Corporate Restructuring",
      "Mergers & Acquisitions",
      "Accounting & Bookkeeping",
      "Payroll Management",
      "Financial Planning & Advisory",
    ],
  },
];

const highlights = [
  {
    icon: FaCalculator,
    title: "Financial Expertise",
    description: "Professional accounting and financial advisory.",
  },
  {
    icon: FaBalanceScale,
    title: "Regulatory Compliance",
    description: "Guidance for statutory and regulatory requirements.",
  },
  {
    icon: FaChartLine,
    title: "Business Insights",
    description: "Strategic insights for informed business decisions.",
  },
  {
    icon: FaHandshake,
    title: "Client Commitment",
    description: "Personalized professional service and support.",
  },
];

const Services = () => {
  return (
    <section className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">

          <div className="inline-flex items-center gap-2 bg-[#E7F5F5] text-[#078C91] px-5 py-2 rounded-full mb-5">
            <FaFileAlt className="text-sm" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest">
              What We Do
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123B70] leading-tight">
            Professional Services
            <span className="block text-[#07969A] mt-2">
              Designed Around Your Needs
            </span>
          </h2>

          <p className="mt-5 text-gray-600 text-base sm:text-lg leading-8">
            At CSC & Associates, we provide comprehensive financial,
            taxation, audit and business advisory services backed by
            professional expertise and a commitment to excellence.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group relative bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >

                {/* Background Number */}
                <span className="absolute top-5 right-6 text-6xl font-extrabold text-[#123B70]/[0.04]">
                  {service.number}
                </span>

                {/* Icon and Title */}
                <div className="relative flex items-center gap-4 mb-5">

                  <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-xl bg-[#E8F5F5] text-[#078F94] text-2xl group-hover:bg-[#123B70] group-hover:text-white transition-all duration-300">
                    <Icon />
                  </div>

                  <div>
                    <span className="text-xs font-bold tracking-widest text-[#07969A]">
                      SERVICE {service.number}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#123B70] mt-1">
                      {service.title}
                    </h3>
                  </div>

                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm sm:text-base leading-7 mb-6">
                  {service.description}
                </p>

                {/* Service Features */}
                <div className="border-t border-gray-100 pt-5">

                  <h4 className="text-sm font-bold text-[#123B70] mb-4">
                    Our Expertise Includes
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">

                    {service.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <FaArrowRight className="text-[#07969A] text-xs mt-1 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}

                  </div>

                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#07969A] group-hover:w-full transition-all duration-500" />

              </div>
            );
          })}

        </div>

        {/* Why Choose Us */}
        <div className="mt-20 lg:mt-24">

          <div className="text-center mb-10">

            <p className="text-sm font-bold uppercase tracking-widest text-[#07969A] mb-3">
              Our Approach
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#123B70]">
              Excellence Beyond Numbers
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-7">
              We combine professional knowledge, practical experience
              and a client-focused approach to deliver dependable
              financial and business solutions.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all duration-300"
                >

                  <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-full bg-[#E8F5F5] text-[#078F94] text-xl mb-4">
                    <Icon />
                  </div>

                  <h3 className="text-base font-bold text-[#123B70] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-6">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-[#123B70] rounded-2xl p-8 sm:p-10 lg:p-12 text-center relative overflow-hidden">

          <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -left-16 -bottom-20 w-64 h-64 rounded-full border-[35px] border-[#07969A]/20" />

          <div className="relative z-10">

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              Looking for Professional Financial Guidance?
            </h2>

            <p className="text-blue-100 mt-4 max-w-2xl mx-auto leading-7">
              Connect with CSC & Associates for professional audit,
              taxation, risk advisory and business management services.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 mt-8 bg-[#07969A] hover:bg-white hover:text-[#123B70] text-white font-semibold px-7 py-4 rounded-lg transition-all duration-300"
            >
              Get in Touch
              <FaArrowRight />
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Services;
