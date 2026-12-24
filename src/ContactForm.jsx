
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCommentAlt,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaBuilding,
} from "react-icons/fa";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);

    try {
      await emailjs.send(
        "service_hslzqr8",
        "template_265e5rw",
        {
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email,
          message: formData.message,
        },
        "yzK-daaglfFUzMHFj"
      );

      alert(
        "Thank you for contacting CSC & ASSOCIATES. Your enquiry has been submitted successfully."
      );

      setFormData({
        name: "",
        mobile: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      alert(
        "Sorry, we could not submit your enquiry. Please try again later."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="w-full bg-[#F4F7FA] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#159D98] mb-3">
            Get In Touch
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F59]">
            Contact CSC & ASSOCIATES
          </h1>

          <p className="mt-5 text-gray-600 text-base sm:text-lg leading-8">
            Looking for professional assistance in Audit, Taxation,
            Accounting, Risk Advisory or Business Management?
            Connect with our team to discuss your requirements.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-stretch">

          {/* Contact Information */}
          <div className="lg:col-span-2 bg-[#102F59] rounded-2xl p-7 sm:p-9 text-white relative overflow-hidden">

            <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border-[30px] border-white/5" />

            <div className="relative z-10">
              <span className="text-[#39C3B8] text-sm font-semibold uppercase tracking-widest">
                Contact Information
              </span>

              <h2 className="mt-4 text-2xl sm:text-3xl font-bold leading-snug">
                Let's Start a Professional Conversation
              </h2>

              <p className="mt-5 text-gray-300 leading-7">
                Our team is committed to providing professional
                assistance and helping clients make informed
                financial and business decisions.
              </p>

              {/* Head Office */}
              <div className="mt-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#25B6AD] flex items-center justify-center">
                    <FaBuilding className="text-white" />
                  </div>

                  <h3 className="text-lg font-bold">
                    Head Office – Hyderabad
                  </h3>
                </div>

                <div className="flex items-start gap-3 text-gray-300">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-[#39C3B8]" />

                  <p className="text-sm leading-7">
                    P. No. 46, 1-10-68/8, 102, Alamelu Heights,
                    Chikoti Gardens, St. No. 3, Begumpet,
                    Hyderabad, Telangana.
                  </p>
                </div>

                <div className="mt-4 flex items-start gap-3 text-gray-300">
                  <FaPhone className="mt-1 shrink-0 text-[#39C3B8]" />

                  <div className="text-sm leading-7">
                    <p>040-4006 4798</p>
                    <p>040-40116755</p>
                    <p>+91-9849641567</p>
                  </div>
                </div>
              </div>

              {/* Branch Office */}
              <div className="mt-9 pt-8 border-t border-white/15">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#25B6AD] flex items-center justify-center">
                    <FaBuilding className="text-white" />
                  </div>

                  <h3 className="text-lg font-bold">
                    Branch Office – Machilipatnam
                  </h3>
                </div>

                <div className="flex items-start gap-3 text-gray-300">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-[#39C3B8]" />

                  <p className="text-sm leading-7">
                    D. No. 14-310, Edepalli,
                    Machilipatnam, Andhra Pradesh.
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 text-gray-300">
                  <FaPhone className="shrink-0 text-[#39C3B8]" />

                  <p className="text-sm">08672-228741</p>
                </div>
              </div>

              {/* Website */}
              <div className="mt-9 pt-7 border-t border-white/15">
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-[#39C3B8]" />

                  <a
                    href="https://www.cscassociates.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-200 hover:text-[#39C3B8] transition"
                  >
                    www.cscassociates.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-9 lg:p-11">

            <div className="mb-8">
              <span className="text-[#159D98] text-sm font-bold uppercase tracking-widest">
                Send Us An Enquiry
              </span>

              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#102F59]">
                How Can We Assist You?
              </h2>

              <p className="mt-3 text-gray-500 leading-7">
                Please share your details and requirements.
                Our team will get in touch with you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-[#102F59] mb-2"
                >
                  Full Name
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#159D98]" />

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    autoComplete="name"
                    className="w-full pl-11 pr-4 py-3.5 rounded-lg border border-gray-300 outline-none text-gray-800 placeholder-gray-400 focus:border-[#159D98] focus:ring-2 focus:ring-[#159D98]/10 transition"
                  />
                </div>
              </div>

              {/* Mobile and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-sm font-semibold text-[#102F59] mb-2"
                  >
                    Mobile Number
                  </label>

                  <div className="relative">
                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#159D98]" />

                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      inputMode="numeric"
                      autoComplete="tel"
                      className="w-full pl-11 pr-3 py-3.5 rounded-lg border border-gray-300 outline-none text-gray-800 placeholder-gray-400 focus:border-[#159D98] focus:ring-2 focus:ring-[#159D98]/10 transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#102F59] mb-2"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#159D98]" />

                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      autoComplete="email"
                      className="w-full pl-11 pr-3 py-3.5 rounded-lg border border-gray-300 outline-none text-gray-800 placeholder-gray-400 focus:border-[#159D98] focus:ring-2 focus:ring-[#159D98]/10 transition"
                    />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#102F59] mb-2"
                >
                  Your Requirements / Message
                </label>

                <div className="relative">
                  <FaCommentAlt className="absolute left-4 top-4 text-[#159D98]" />

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your requirements related to audit, taxation, accounting or other professional services..."
                    required
                    rows={6}
                    className="w-full pl-11 pr-4 py-3.5 rounded-lg border border-gray-300 outline-none text-gray-800 placeholder-gray-400 resize-none focus:border-[#159D98] focus:ring-2 focus:ring-[#159D98]/10 transition"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSending}
                className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg text-white font-semibold transition-all duration-300 shadow-md ${
                  isSending
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#102F59] hover:bg-[#087E83] hover:shadow-lg"
                }`}
              >
                <FaPaperPlane />

                {isSending ? "Submitting Enquiry..." : "Submit Enquiry"}
              </button>

              <p className="text-xs text-center text-gray-500">
                Thank you for considering CSC & ASSOCIATES.
                We look forward to hearing from you.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
