
import React from "react";
import {
  FaFileInvoiceDollar,
  FaBalanceScale,
  FaShieldAlt,
  FaGlobe,
  FaCheckCircle,
  FaArrowRight,
  FaBuilding,
  FaClipboardCheck,
  FaSearch,
  FaCalculator,
  FaFileAlt,
  FaChartLine,
  FaHandshake,
  FaUsers,
  FaBriefcase,
  FaLandmark,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const services = [
  {
    number: "01",
    title: "Audit & Assurance",
    subtitle: "Accuracy. Transparency. Confidence.",
    description:
      "We provide comprehensive audit and assurance services through a team of qualified Chartered Accountants, helping businesses maintain financial transparency, compliance and effective decision-making.",
    icon: FaFileInvoiceDollar,
    color: "from-[#173B65] to-[#245783]",
    services: [
      "Statutory audits of public listed and private limited companies",
      "Tax audits under the Income Tax Act",
      "Bank audits – Statutory and Concurrent Audits",
      "Reviews, certifications and agreed-upon procedures",
      "Insurance company audits",
      "Due diligence services",
      "System and management audits",
      "Certifications required under various statutes and contractual obligations",
    ],
  },
  {
    number: "02",
    title: "Tax Advisory",
    subtitle: "Strategic Tax Planning & Compliance.",
    description:
      "We specialize in providing effective Income Tax and Indirect Tax services to individuals, small-scale and medium-scale businesses, covering tax compliance, assessments, advisory and appeals.",
    icon: FaBalanceScale,
    color: "from-[#087E83] to-[#25B6AD]",
    groups: [
      {
        heading: "Income Tax & Wealth Tax",
        items: [
          "Filing of Income Tax Returns",
          "Filing of TDS / TCS forms",
          "Certifications under Income Tax",
          "Filing and attending appeals",
          "Assessments and surveys",
          "Transfer Pricing",
          "Society / Trust formation and compliance",
        ],
      },
      {
        heading: "Indirect Taxes",
        items: [
          "GST compliances",
          "Excise, Customs and Service Tax",
          "VAT, CST and Professional Tax",
          "Tax registration services",
          "Filing of returns and monthly compliances",
          "Assessments and appeals",
        ],
      },
    ],
  },
  {
    number: "03",
    title: "Risk Advisory",
    subtitle: "Strengthening Controls. Managing Risks.",
    description:
      "Our risk advisory services focus on evaluating business processes, internal controls and compliance systems to help organizations identify risks and improve operational effectiveness.",
    icon: FaShieldAlt,
    color: "from-[#173B65] to-[#245783]",
    services: [
      "Internal audit",
      "Evaluation of business processes",
      "Evaluation of compliance with internal policies, procedures and external regulations",
      "Assessment of the effectiveness and efficiency of business processes and related internal controls",
      "Evaluation of the accuracy of accounting information systems",
      "Risk evaluation covering information technology and general business processes",
      "Project audit",
      "Risk assessment and review",
      "Standard Operating Procedure (SOP) manuals",
      "Development of Risk Control Matrices",
      "Sarbanes-Oxley (SOX) compliance",
    ],
  },
  {
    number: "04",
    title: "Global Business Management",
    subtitle: "Business Support Beyond Boundaries.",
    description:
      "We assist businesses with corporate matters, business restructuring, outsourcing and financial management, along with financial reporting under various international accounting frameworks.",
    icon: FaGlobe,
    color: "from-[#087E83] to-[#25B6AD]",
    services: [
      "Company formation",
      "Matters related to Registrar of Companies (ROC) and Company Law Board",
      "Corporate restructuring",
      "Mergers and acquisitions",
      "Process outsourcing",
      "Preparation and maintenance of books of accounts",
      "Payroll processing",
      "Expense and claims processing",
      "Project report preparation and financing arrangements",
      "Financial planning advisory services",
      "Translation of financial statements in accordance with Ind AS, IFRS and US GAAP",
    ],
  },
];

const additionalExpertise = [
  {
    icon: FaBuilding,
    title: "Corporate Compliance",
    desc: "Support for statutory and regulatory requirements.",
  },
  {
    icon: FaCalculator,
    title: "Accounting Services",
    desc: "Accounting, financial records and reporting support.",
  },
  {
    icon: FaChartLine,
    title: "Financial Advisory",
    desc: "Financial planning and business advisory services.",
  },
  {
    icon: FaHandshake,
    title: "Business Advisory",
    desc: "Professional guidance for business decisions and management.",
  },
];

const Services = () => {
  return (
    <main className="bg-white pt-20">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#102F59] py-20 md:py-28">
        <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#25B6AD]/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[#39C3B8] text-sm font-semibold uppercase tracking-[0.2em]">
              <span className="w-8 h-[2px] bg-[#39C3B8]" />
              What We Do
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Professional Services
              <span className="block text-[#39C3B8]">
                Built on Expertise
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-gray-200 text-base md:text-lg leading-8">
              At CSC & ASSOCIATES, we offer comprehensive professional
              services across Audit, Taxation, Risk Advisory and Global
              Business Management, backed by decades of experience and
              technical expertise.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <NavLink
                to="/contact"
                className="inline-flex items-center gap-3 rounded-md bg-[#25B6AD] px-7 py-4 font-semibold text-white hover:bg-[#1A9E97] transition"
              >
                Discuss Your Requirements
                <FaArrowRight />
              </NavLink>

              <a
                href="#our-services"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-7 py-4 font-semibold text-white hover:bg-white/10 transition"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-5 border-t border-white/20 pt-8">
            {[
              { value: "1978", label: "Practice Since" },
              { value: "40+", label: "Years of Experience" },
              { value: "4", label: "Core Service Areas" },
              { value: "2", label: "Office Locations" },
            ].map((item) => (
              <div key={item.label}>
                <h3 className="text-3xl md:text-4xl font-bold text-[#39C3B8]">
                  {item.value}
                </h3>
                <p className="mt-2 text-sm text-gray-200">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <span className="text-[#159D98] text-sm font-bold uppercase tracking-[0.18em]">
            Our Expertise
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#102F59]">
            Comprehensive Professional Solutions
          </h2>

          <p className="mt-6 text-gray-600 leading-8 text-base md:text-lg">
            Our professional practice combines extensive industry
            experience with technical and technological updates. We aim
            to deliver high-quality services, communicate facts clearly
            and assist our clients in making informed business decisions.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section id="our-services" className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-xl hover:border-[#25B6AD]/50 transition duration-300 overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="bg-[#F5F8FB] p-7 md:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white text-2xl shadow-lg`}
                      >
                        <Icon />
                      </div>

                      <span className="text-4xl font-bold text-gray-200">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-2xl md:text-3xl font-bold text-[#102F59]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[#159D98] font-semibold text-sm tracking-wide">
                      {item.subtitle}
                    </p>

                    <p className="mt-5 text-gray-600 leading-7">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Details */}
                  <div className="flex-1 p-7 md:p-9">
                    {item.groups ? (
                      <div className="space-y-7">
                        {item.groups.map((group) => (
                          <div key={group.heading}>
                            <h4 className="mb-4 text-lg font-bold text-[#102F59] flex items-center gap-2">
                              <span className="h-5 w-1 rounded-full bg-[#25B6AD]" />
                              {group.heading}
                            </h4>

                            <ul className="space-y-3">
                              {group.items.map((service) => (
                                <li
                                  key={service}
                                  className="flex items-start gap-3 text-gray-600 text-sm md:text-base leading-6"
                                >
                                  <FaCheckCircle className="mt-1 shrink-0 text-[#25B6AD]" />
                                  <span>{service}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="space-y-4">
                        {item.services.map((service) => (
                          <li
                            key={service}
                            className="flex items-start gap-3 text-gray-600 text-sm md:text-base leading-6"
                          >
                            <FaCheckCircle className="mt-1 shrink-0 text-[#25B6AD]" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="border-t border-gray-100 px-7 md:px-9 py-5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#102F59]">
                      CSC & ASSOCIATES
                    </span>

                    <NavLink
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#159D98] hover:text-[#102F59] transition"
                    >
                      Enquire Now
                      <FaArrowRight />
                    </NavLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Expertise */}
      <section className="bg-[#F4F7FA] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[#159D98] text-sm font-bold uppercase tracking-[0.18em]">
              Our Professional Approach
            </span>

            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#102F59]">
              Supporting Your Business at Every Step
            </h2>

            <p className="mt-5 text-gray-600 leading-7">
              Our range of professional services is designed to support
              businesses and individuals across accounting, compliance,
              taxation and management advisory requirements.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalExpertise.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white border border-gray-100 p-7 hover:shadow-lg transition"
                >
                  <div className="h-12 w-12 flex items-center justify-center rounded-lg bg-[#E6F6F4] text-[#159D98] text-xl">
                    <Icon />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#102F59]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-600 leading-6">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#102F59] px-7 py-12 md:px-14 md:py-16">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />

            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-[#39C3B8] text-sm font-bold uppercase tracking-[0.18em]">
                  Experience Since 1978
                </span>

                <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white leading-tight">
                  Professional Expertise.
                  <span className="block text-[#39C3B8]">
                    Trusted Relationships.
                  </span>
                </h2>

                <p className="mt-5 text-gray-200 leading-8">
                  Established by CA C. Seshacharyulu, CSC & ASSOCIATES
                  brings together more than four decades of professional
                  experience and the next generation of leadership led
                  by Kishore C.
                </p>

                <p className="mt-4 text-gray-200 leading-8">
                  Our expertise includes Audit, Accounting, Direct and
                  Indirect Taxation, International GAAPs and Business
                  Management Advisory services.
                </p>

                <NavLink
                  to="/about"
                  className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#25B6AD] px-7 py-4 text-white font-semibold hover:bg-[#1A9E97] transition"
                >
                  Know More About Us
                  <FaArrowRight />
                </NavLink>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "40+", label: "Years of Experience" },
                  { value: "5", label: "Partners / Directors" },
                  { value: "40", label: "People Strength" },
                  { value: "2", label: "Office Locations" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/15 bg-white/5 p-6 text-center"
                  >
                    <h3 className="text-3xl md:text-4xl font-bold text-[#39C3B8]">
                      {item.value}
                    </h3>
                    <p className="mt-2 text-sm text-gray-200">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#F4F7FA] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-full bg-[#DDF4F1] text-[#159D98] text-2xl">
            <FaHandshake />
          </div>

          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-[#102F59]">
            Let’s Discuss Your Professional Requirements
          </h2>

          <p className="mt-5 text-gray-600 leading-7">
            Connect with CSC & ASSOCIATES for professional assistance
            across audit, taxation, risk advisory and global business
            management.
          </p>

          <NavLink
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#102F59] px-8 py-4 font-semibold text-white hover:bg-[#087E83] transition"
          >
            Contact Our Team
            <FaArrowRight />
          </NavLink>
        </div>
      </section>

      {/* Brand Tagline */}
      <section className="bg-white py-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <p className="text-sm md:text-base font-semibold tracking-wide text-[#102F59]">
            Success Through Efficiency – Efficiency Through Expertise.
          </p>
        </div>
      </section>

    </main>
  );
};

export default Services;
