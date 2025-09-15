import React from 'react';
import { FaShieldAlt, FaDatabase, FaUsers, FaCookie, FaUserCheck, FaStore, FaEnvelope } from 'react-icons/fa';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#58B9D0]/5 via-white to-[#ff59d8]/5 py-20 lg:py-32">
            {/* Hero Section */}
            <div className="max-w-6xl mx-auto px-4 lg:px-8 mb-16">
                <div className="text-center mb-12">
                    <div className="mt-6 inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full mb-6 border border-[#FD912F]/20">
                        <p className="text-[#FD912F] font-bold text-lg lg:text-xl">
                            LEGAL & PRIVACY
                        </p>
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-bold text-[#003041] leading-tight mb-6">
                        Privacy <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">Policy</span>
                    </h1>
                    <p className="text-[#636363] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                        At <span className="font-bold text-[#58B9D0]">Petjio</span>, we value your trust and are committed to protecting your
                        privacy. This Privacy Policy outlines how we collect, use, and safeguard
                        your information when you interact with our website, services, and
                        community.
                    </p>
                    <div className="mt-8 text-sm text-[#636363] bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-[#58B9D0]/20">
                        <p><strong>Last Updated:</strong> September 14, 2025</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 lg:px-8">
                <div className="bg-white rounded-3xl shadow-2xl border border-[#58B9D0]/10 overflow-hidden">
                    <div className="p-8 lg:p-12">
                        {/* Section 1: Information We Collect */}
                        <div className="group bg-gradient-to-br from-[#58B9D0]/5 to-[#ff59d8]/5 rounded-2xl p-8 border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300 hover:shadow-xl mb-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#58B9D0] to-[#ff59d8] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaDatabase className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-[#003041] group-hover:text-[#58B9D0] transition-colors duration-300">
                                    1. Information We Collect
                                </h3>
                            </div>
                            <p className="text-[#636363] text-lg leading-relaxed mb-6">
                                We may collect personal and non-personal information, including but not
                                limited to:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white/80 rounded-xl p-6 border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300">
                                    <h4 className="font-bold text-[#003041] mb-3 text-lg">Personal Details</h4>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        Name, email address, phone number, and billing
                                        information when you sign up for services.
                                    </p>
                                </div>
                                <div className="bg-white/80 rounded-xl p-6 border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300">
                                    <h4 className="font-bold text-[#003041] mb-3 text-lg">Pet Information</h4>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        Your pet's name, breed, age, medical history, and
                                        preferences for personalized care.
                                    </p>
                                </div>
                                <div className="bg-white/80 rounded-xl p-6 border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300">
                                    <h4 className="font-bold text-[#003041] mb-3 text-lg">Usage Data</h4>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        Information about how you navigate our website, including
                                        cookies and analytics.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Section 2: How We Use Your Information */}
                        <div className="group bg-gradient-to-br from-[#FD912F]/5 to-[#58B9D0]/5 rounded-2xl p-8 border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300 hover:shadow-xl mb-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#FD912F] to-[#58B9D0] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaUsers className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-[#003041] group-hover:text-[#FD912F] transition-colors duration-300">
                                    2. How We Use Your Information
                                </h3>
                            </div>
                            <p className="text-[#636363] text-lg leading-relaxed mb-6">
                                We use your information to:
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#FD912F] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Provide and improve our veterinary, grooming, training, and walking services.
                                    </p>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#58B9D0] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Personalize your experience and recommend relevant services.
                                    </p>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#ff59d8] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Process payments securely.
                                    </p>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#3F892E]/20 hover:border-[#3F892E] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#3F892E] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Communicate updates, offers, and important service-related information.
                                    </p>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#9747FF]/20 hover:border-[#9747FF] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#9747FF] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Enhance website functionality and user experience.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Sharing Your Information */}
                        <div className="group bg-gradient-to-br from-[#ff59d8]/5 to-[#FD912F]/5 rounded-2xl p-8 border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300 hover:shadow-xl mb-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#ff59d8] to-[#FD912F] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaShieldAlt className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-[#003041] group-hover:text-[#ff59d8] transition-colors duration-300">
                                    3. Sharing Your Information
                                </h3>
                            </div>
                            <div className="bg-gradient-to-r from-[#ff59d8]/10 to-[#FD912F]/10 rounded-xl p-6 border border-[#ff59d8]/30 mb-6">
                                <p className="text-[#003041] font-bold text-lg leading-relaxed">
                                    <FaShieldAlt className="inline mr-2 text-[#ff59d8]" />
                                    We never sell your information.
                                </p>
                            </div>
                            <p className="text-[#636363] text-lg leading-relaxed mb-6">
                                However, we may share it with:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white/80 rounded-xl p-6 border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300">
                                    <h4 className="font-bold text-[#003041] mb-3 text-lg">Trusted Third-Party Service Providers</h4>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        For payment processing, customer support, and marketing (under strict confidentiality agreements).
                                    </p>
                                </div>
                                <div className="bg-white/80 rounded-xl p-6 border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300">
                                    <h4 className="font-bold text-[#003041] mb-3 text-lg">Legal Authorities</h4>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        If required by law to comply with legal processes or protect our rights and safety.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Section 4: Cookies & Tracking */}
                        <div className="group bg-gradient-to-br from-[#3F892E]/5 to-[#58B9D0]/5 rounded-2xl p-8 border border-[#3F892E]/20 hover:border-[#3F892E] transition-all duration-300 hover:shadow-xl mb-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#3F892E] to-[#58B9D0] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaCookie className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-[#003041] group-hover:text-[#3F892E] transition-colors duration-300">
                                    4. Cookies & Tracking Technologies
                                </h3>
                            </div>
                            <p className="text-[#636363] text-lg leading-relaxed mb-6">We use cookies to:</p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="flex items-start gap-3 p-4 bg-white/80 rounded-xl border border-[#3F892E]/20 hover:border-[#3F892E] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#3F892E] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        Improve website performance and security.
                                    </p>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-white/80 rounded-xl border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#58B9D0] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        Understand user behavior and enhance services.
                                    </p>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-white/80 rounded-xl border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#ff59d8] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] text-sm leading-relaxed">
                                        Offer personalized recommendations. You can manage your cookie preferences through your browser settings.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Section 5: Your Rights */}
                        <div className="group bg-gradient-to-br from-[#9747FF]/5 to-[#ff59d8]/5 rounded-2xl p-8 border border-[#9747FF]/20 hover:border-[#9747FF] transition-all duration-300 hover:shadow-xl mb-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#9747FF] to-[#ff59d8] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaUserCheck className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-[#003041] group-hover:text-[#9747FF] transition-colors duration-300">
                                    5. Your Choices & Rights
                                </h3>
                            </div>
                            <p className="text-[#636363] text-lg leading-relaxed mb-6">You have the right to:</p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#9747FF]/20 hover:border-[#9747FF] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#9747FF] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Access, update, or delete your personal information.
                                    </p>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#ff59d8] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Opt out of marketing emails at any time.
                                    </p>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300">
                                    <div className="w-3 h-3 bg-[#58B9D0] rounded-full mt-2 flex-shrink-0"></div>
                                    <p className="text-[#636363] leading-relaxed">
                                        Request a copy of the data we have about you.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Section 6: Third-Party Vendors */}
                        <div className="group bg-gradient-to-br from-[#F8B930]/5 to-[#FD912F]/5 rounded-2xl p-8 border border-[#F8B930]/20 hover:border-[#F8B930] transition-all duration-300 hover:shadow-xl mb-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#F8B930] to-[#FD912F] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaStore className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-[#003041] group-hover:text-[#F8B930] transition-colors duration-300">
                                    6. Third-Party Vendors and Refund Policy
                                </h3>
                            </div>
                            <div className="bg-gradient-to-r from-[#F8B930]/10 to-[#FD912F]/10 rounded-xl p-6 border border-[#F8B930]/30 mb-6">
                                <p className="text-[#003041] font-bold text-lg leading-relaxed">
                                    <FaStore className="inline mr-2 text-[#F8B930]" />
                                    Important Notice: All products and services sold through our app will be serviced and sold through third-party registered vendors and their respective return policy will be followed. The refund from Petjio will be based on individual selection but within a period of 7 working days from the date of refund acceptance by vendors and Petjio.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#F8B930]/20 hover:border-[#F8B930] transition-all duration-300">
                                        <div className="w-3 h-3 bg-[#F8B930] rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-[#636363] leading-relaxed">
                                            Each vendor has their own specific return and refund policies
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300">
                                        <div className="w-3 h-3 bg-[#FD912F] rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-[#636363] leading-relaxed">
                                            Petjio acts as a platform connecting customers with registered service providers
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300">
                                        <div className="w-3 h-3 bg-[#58B9D0] rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-[#636363] leading-relaxed">
                                            Refund processing time: Maximum 7 working days from vendor and Petjio approval
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300">
                                        <div className="w-3 h-3 bg-[#ff59d8] rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-[#636363] leading-relaxed">
                                            Individual case assessment applies to all refund requests
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section 7: Contact Information */}
                        <div className="group bg-gradient-to-br from-[#58B9D0]/5 to-[#ff59d8]/5 rounded-2xl p-8 border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300 hover:shadow-xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#58B9D0] to-[#ff59d8] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaEnvelope className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-bold text-[#003041] group-hover:text-[#58B9D0] transition-colors duration-300">
                                    7. Contact Information
                                </h3>
                            </div>
                            <p className="text-[#636363] text-lg leading-relaxed mb-6">
                                For any questions regarding this Privacy Policy or your data, please contact us at:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white/80 rounded-xl p-6 border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300 text-center">
                                    <div className="w-12 h-12 bg-[#58B9D0]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <FaEnvelope className="text-[#58B9D0] text-xl" />
                                    </div>
                                    <h4 className="font-bold text-[#003041] mb-2">Email</h4>
                                    <p className="text-[#636363] text-sm">register@petjio.in</p>
                                </div>
                                <div className="bg-white/80 rounded-xl p-6 border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300 text-center">
                                    <div className="w-12 h-12 bg-[#ff59d8]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-[#ff59d8] text-xl font-bold">📞</span>
                                    </div>
                                    <h4 className="font-bold text-[#003041] mb-2">Phone</h4>
                                    <p className="text-[#636363] text-sm">+91 8892088888</p>
                                </div>
                                <div className="bg-white/80 rounded-xl p-6 border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300 text-center">
                                    <div className="w-12 h-12 bg-[#FD912F]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-[#FD912F] text-xl font-bold">📍</span>
                                    </div>
                                    <h4 className="font-bold text-[#003041] mb-2">Address</h4>
                                    <p className="text-[#636363] text-sm">Arch Square, EP Block, EP-Y1 Salt lake Sector- V, Bidhan Nagar, Kolkata - 700 091</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom CTA Section */}
            <div className="max-w-6xl mx-auto px-4 lg:px-8 mt-16">
                <div className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] rounded-3xl p-8 lg:p-12 text-center text-white shadow-2xl">
                    <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                        Have Questions About Our Privacy Policy?
                    </h3>
                    <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                        We're here to help! Reach out to us anytime for clarifications about how we protect and use your data.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a 
                            href="mailto:register@petjio.in"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#58B9D0] font-bold text-lg rounded-full hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 shadow-xl"
                        >
                            <FaEnvelope />
                            Contact Us
                        </a>
                        <a 
                            href="tel:+918892088888"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold text-lg rounded-full border-2 border-white/30 hover:bg-white/30 transform hover:scale-105 transition-all duration-300"
                        >
                            📞 Call Us
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;