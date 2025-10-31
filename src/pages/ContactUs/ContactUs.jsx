import React, { useState, useEffect } from 'react';
import { BsTelephone } from 'react-icons/bs';
import { MdEmail, MdLocationOn } from 'react-icons/md';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { BiLogoTwitter } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import CustomToast from '../../components/CustomToast/CustomToast.jsx';
import { useCustomToast } from '../../hooks/useCustomToast.js';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const customToast = useCustomToast();

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
        });
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone) => {
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phone);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.name.trim()) {
            customToast.showErrorToast('Please enter your name.', 'Name Required');
            return;
        }

        if (!formData.email.trim()) {
            customToast.showErrorToast('Please enter your email address.', 'Email Required');
            return;
        }

        if (!validateEmail(formData.email)) {
            customToast.showErrorToast('Please enter a valid email address.', 'Invalid Email');
            return;
        }

        if (formData.phone && !validatePhone(formData.phone)) {
            customToast.showErrorToast('Please enter a valid 10-digit phone number.', 'Invalid Phone');
            return;
        }

        if (!formData.message.trim()) {
            customToast.showErrorToast('Please enter your message.', 'Message Required');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('https://formspree.io/f/xovnzqpl', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    subject: formData.subject,
                    message: formData.message,
                    _replyto: formData.email,
                    _subject: `Contact Form: ${formData.subject || 'New Message'} - PetJio`,
                }),
            });

            if (response.ok) {
                customToast.showSuccessToast('Thank you for contacting us! We will get back to you soon.', 'Message Sent');
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: ''
                });
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Contact form submission error:', error);
            customToast.showErrorToast('Failed to send message. Please try again later.', 'Submission Error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white">
            {/* Custom Toast Component */}
            <CustomToast
                isVisible={customToast.toast.isVisible}
                message={customToast.toast.message}
                type={customToast.toast.type}
                title={customToast.toast.title}
                onClose={customToast.hideToast}
            />

            {/* Contact Information Section */}
            <div className="relative py-20 lg:py-32 bg-gradient-to-br from-[#58B9D0]/3 via-white to-[#ff59d8]/3 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 left-20 w-28 h-28 bg-[#58B9D0]/8 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-36 h-36 bg-[#ff59d8]/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-[#FD912F]/8 rounded-full blur-xl animate-bounce"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
                    {/* Section Header */}
                    <div className="text-center mb-16" data-aos="fade-up">
                        <div className="inline-block px-8 py-4 bg-gradient-to-r from-[#58B9D0]/15 to-[#ff59d8]/15 rounded-full mb-8 border border-[#58B9D0]/20 backdrop-blur-sm">
                            <p className="text-[#58B9D0] font-bold text-lg lg:text-xl">
                                CONTACT US
                            </p>
                        </div>
                        <h1 className="text-[#003041] text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight max-w-4xl mx-auto mb-8">
                            Get In{' '}
                            <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                Touch
                            </span>
                        </h1>
                        <p className="text-[#636363] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                            We'd love to hear from you! Whether you have questions, feedback, or need assistance, we're here to help.
                        </p>
                    </div>

                    {/* Contact Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        {/* Phone Card */}
                        <div
                            className="group bg-white/95 backdrop-blur-lg p-8 shadow-2xl rounded-3xl text-center border border-white/20 hover:shadow-3xl hover:-translate-y-2 transition-all duration-500"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#58B9D0]/5 via-transparent to-[#ff59d8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                            <div className="relative z-10">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#FD912F] to-[#e67e22] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <BsTelephone className="text-white text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-[#003041] mb-3 group-hover:bg-gradient-to-r group-hover:from-[#58B9D0] group-hover:to-[#ff59d8] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                                    Phone
                                </h3>
                                <p className="text-gray-600 mb-4">Got Questions? Call us 24/7</p>
                                <a href="tel:+918892088888" className="text-[#FD912F] font-bold text-xl hover:text-[#e67e22] transition-colors">
                                    +91 8892088888
                                </a>
                            </div>
                        </div>

                        {/* Email Card */}
                        <div
                            className="group bg-white/95 backdrop-blur-lg p-8 shadow-2xl rounded-3xl text-center border border-white/20 hover:shadow-3xl hover:-translate-y-2 transition-all duration-500"
                            data-aos="fade-up"
                            data-aos-delay="200"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#58B9D0]/5 via-transparent to-[#ff59d8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                            <div className="relative z-10">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#58B9D0] to-[#4a9eb0] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <MdEmail className="text-white text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-[#003041] mb-3 group-hover:bg-gradient-to-r group-hover:from-[#58B9D0] group-hover:to-[#ff59d8] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                                    Email
                                </h3>
                                <p className="text-gray-600 mb-4">Send us an email anytime</p>
                                <a href="mailto:register@petjio.in" className="text-[#58B9D0] font-bold text-lg hover:text-[#4a9eb0] transition-colors break-all">
                                    register@petjio.in
                                </a>
                            </div>
                        </div>

                        {/* Address Card */}
                        <div
                            className="group bg-white/95 backdrop-blur-lg p-8 shadow-2xl rounded-3xl text-center border border-white/20 hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 md:col-span-2 lg:col-span-1"
                            data-aos="fade-up"
                            data-aos-delay="300"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#58B9D0]/5 via-transparent to-[#ff59d8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                            <div className="relative z-10">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#ff59d8] to-[#e042c2] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <MdLocationOn className="text-white text-3xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-[#003041] mb-3 group-hover:bg-gradient-to-r group-hover:from-[#58B9D0] group-hover:to-[#ff59d8] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                                    Address
                                </h3>
                                <p className="text-gray-600 mb-4">Visit our office</p>
                                <p className="text-[#003041] font-semibold text-base leading-relaxed">
                                    307 Arch Square, EP Block, EP-Y1 Salt lake Sector- V, Bidhan Nagar, Kolkata - 700 091.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Social Media Section */}
                    <div className="text-center" data-aos="fade-up" data-aos-delay="400">
                        <h3 className="text-2xl font-bold text-[#003041] mb-6">Follow Us</h3>
                        <div className="flex justify-center gap-6">
                            <Link
                                to="https://www.facebook.com/people/PetJio/61571599003210/?mibextid=qi2Omg&rdid=7yQjbxSDvQIfZthJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BfTeaPQLB%2F%3Fmibextid%3Dqi2Omg"
                                target="_blank"
                                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 flex justify-center items-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                            >
                                <FaFacebookF className="text-white text-xl" />
                            </Link>
                            <Link
                                to="https://x.com/i/flow/login?redirect_after_login=%2FPet_Jio"
                                target="_blank"
                                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 flex justify-center items-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                            >
                                <BiLogoTwitter className="text-white text-xl" />
                            </Link>
                            <Link
                                to="https://www.instagram.com/petjio?igsh=MWZjZjFkMTAzN2NpZw%3D%3D"
                                target="_blank"
                                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 via-red-500 to-purple-600 hover:from-pink-400 hover:via-red-400 hover:to-purple-500 flex justify-center items-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                            >
                                <FaInstagram className="text-white text-xl" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Form Section */}
            <div className="relative py-20 lg:py-32 bg-gradient-to-br from-white via-[#58B9D0]/3 to-[#ff59d8]/3 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 right-20 w-32 h-32 bg-[#ff59d8]/10 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 left-20 w-40 h-40 bg-[#58B9D0]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="max-w-6xl mx-auto px-4 lg:px-8 relative z-10">
                    <div className="bg-white/95 backdrop-blur-lg p-8 lg:p-12 shadow-2xl rounded-3xl border border-white/20" data-aos="fade-up">
                        <div className="text-center mb-10">
                            <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/15 to-[#58B9D0]/15 rounded-full mb-6 border border-[#FD912F]/30">
                                <p className="text-[#FD912F] font-bold text-base">
                                    📧 SEND US A MESSAGE
                                </p>
                            </div>
                            <h2 className="text-[#003041] text-3xl lg:text-5xl font-bold mb-4">
                                We're Here to{' '}
                                <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                    Help
                                </span>
                            </h2>
                            <p className="text-gray-600 text-lg">
                                Fill out the form below and we'll get back to you as soon as possible.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-[#003041] mb-2">
                                        Your Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58B9D0] focus:border-[#58B9D0] transition-all duration-300 disabled:opacity-50 disabled:bg-gray-50"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-[#003041] mb-2">
                                        Your Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58B9D0] focus:border-[#58B9D0] transition-all duration-300 disabled:opacity-50 disabled:bg-gray-50"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-[#003041] mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58B9D0] focus:border-[#58B9D0] transition-all duration-300 disabled:opacity-50 disabled:bg-gray-50"
                                        placeholder="9876543210"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-bold text-[#003041] mb-2">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58B9D0] focus:border-[#58B9D0] transition-all duration-300 disabled:opacity-50 disabled:bg-gray-50"
                                        placeholder="How can we help?"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-[#003041] mb-2">
                                    Your Message <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                    rows="6"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58B9D0] focus:border-[#58B9D0] transition-all duration-300 resize-none disabled:opacity-50 disabled:bg-gray-50"
                                    placeholder="Tell us what you need help with..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] hover:from-[#4a9eb0] hover:to-[#e042c2] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#58B9D0]/30 disabled:opacity-50 disabled:transform-none disabled:hover:scale-100"
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Sending Message...
                                    </span>
                                ) : (
                                    'Send Message'
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Map Section */}
            <div className="relative py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 left-20 w-24 h-24 bg-[#58B9D0]/8 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-32 h-32 bg-[#ff59d8]/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="max-w-6xl mx-auto px-4 lg:px-8 relative z-10">
                    <div className="text-center mb-12" data-aos="fade-up">
                        <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#ff59d8]/15 to-[#FD912F]/15 rounded-full mb-6 border border-[#ff59d8]/30">
                            <p className="text-[#ff59d8] font-bold text-base">
                                📍 FIND US
                            </p>
                        </div>
                        <h2 className="text-[#003041] text-3xl lg:text-5xl font-bold mb-4">
                            Our{' '}
                            <span className="bg-gradient-to-r from-[#ff59d8] to-[#FD912F] bg-clip-text text-transparent">
                                Location
                            </span>
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Visit our office or reach out to us anytime
                        </p>
                    </div>
                    <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white" data-aos="zoom-in">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.197!2d88.4365968!3d22.5726349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275a93d245447%3A0xdc70bb0953ee7b92!2sARCH%20SQUARE%20X2!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin"
                            width="100%"
                            height="500"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full"
                            title="PetJio Office Location - 307 Arch Square X2, EP Block, Sector V, Salt Lake"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
