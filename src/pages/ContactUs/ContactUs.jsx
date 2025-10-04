import React, { useEffect } from "react";
import {
  inner_about_right_bottom,
  IoPawShar01,
  IoPawSharp02,
  groupIcon,
} from "../../assets/images/images";
import AOS from "aos";
import "aos/dist/aos.css";

const ContactUs = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div>
      {/* Contact Section Start */}
      <div className="relative pt-28 pb-16 lg:py-28">
        <div className="about_section_right_box">
          <img src={inner_about_right_bottom} alt="inner_about_right_bottom" />
        </div>

        <div className="max-w-4xl mx-auto relative px-4 lg:px-0">
          {/* Decorative icons (keeping your paw graphics style) */}
          <div className="IoPawShar01_box_about_top">
            <img src={IoPawShar01} alt="IoPawShar01" />
          </div>
          <div className="IoPawShar01_box_about_bottom">
            <img src={IoPawSharp02} alt="IoPawSharp02" />
          </div>

          {/* Section Header */}
          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            className="section_title_area pb-6 text-center"
          >
            <p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-3">
              Contact Us
            </p>
            <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold">
              We’d Love To Hear From You!
            </h2>
            <p className="text-[#636363] text-sm lg:text-[18px] lg:leading-[26px] font-medium mt-3">
              Have a question, feedback, or partnership idea? Fill out the form
              below and our team will get back to you shortly.
            </p>
          </div>

          {/* Contact Form */}
          <div
            data-aos="fade-up"
            data-aos-duration="2000"
            className="bg-white p-8 shadow-2xl rounded-2xl"
          >
            <form className="grid grid-cols-1 gap-6">
              {/* Dropdown */}
              <div>
                <label className="block text-[#003041] font-semibold mb-2">
                  How can we help you?
                </label>
                <select
                  className="w-full border border-gray-300 rounded-lg p-3 text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#FD912F]"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option>General Inquiry</option>
                  <option>Product Support</option>
                  <option>Partnership / Collaboration</option>
                  <option>Feedback or Suggestions</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-[#003041] font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg p-3 text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#FD912F]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[#003041] font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full border border-gray-300 rounded-lg p-3 text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#FD912F]"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-[#003041] font-semibold mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  className="w-full border border-gray-300 rounded-lg p-3 text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#FD912F]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-[#003041] font-semibold mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Type your message here..."
                  className="w-full border border-gray-300 rounded-lg p-3 text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#FD912F]"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-[#FD912F] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#f77b15] transition-all duration-300"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Contact Section End */}
    </div>
  );
};

export default ContactUs;
