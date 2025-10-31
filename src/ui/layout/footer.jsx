import { Link } from 'react-router-dom';

import {
    AiOutlineDiscord,
    BiLogoTwitter,
    BsInstagram,
    BsTelephone,
    BsTwitterX,
    FaFacebookF,
    FaYoutube,
} from '../../assets/icons';
import { useEffect, useState } from 'react';
import {
    footerLogo,
    IoPawShar03,
    IoPawShar04,
    newsLady,
    phoneIcon,
} from '../../assets/images/images';
import { TextInput } from 'flowbite-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import CustomToast from '../../components/CustomToast/CustomToast.jsx';
import { useCustomToast } from '../../hooks/useCustomToast.js';
import { initializeGA, trackPageView, trackNewsletterSubscription, VisitorCounter } from '../../utils/analytics.js';

const Footer = () => {
    const [userLanguage, setUserLanguage] = useState(
        localStorage.getItem('userLanguage') || 'english'
    );
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [visitorCount, setVisitorCount] = useState(VisitorCounter.BASE_COUNT);
    
    // Initialize custom toast
    const customToast = useCustomToast();

    useEffect(() => {
        // Initialize AOS
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
        });

        // Initialize visitor count and Google Analytics
        const initializeVisitorTracking = async () => {
            try {
                // Initialize Google Analytics first
                initializeGA();

                // Initialize visitor count (fetch from server and increment if needed)
                const count = await VisitorCounter.initializeCount();
                setVisitorCount(count);

                // Track page view after initialization
                setTimeout(() => {
                    trackPageView('/footer', 'PetJio Footer - Contact & Newsletter');
                }, 1000);

                // Expose debug functions to window for testing
                if (typeof window !== 'undefined') {
                    window.PetjioVisitorDebug = {
                        // Get current count from Google Analytics
                        getCurrentCount: async () => {
                            const count = await VisitorCounter.getCurrentCount();
                            console.log('Current GA count:', count);
                            return count;
                        },
                        // Get detailed debug information
                        getDebugInfo: async () => {
                            const info = await VisitorCounter.getDebugInfo();
                            console.table(info);
                            return info;
                        },
                        // Reset localStorage tracking data
                        resetData: () => {
                            VisitorCounter.resetVisitorData();
                            console.log('✅ Reset complete. Close and reopen browser to be counted again.');
                        },
                        // Refresh the displayed count from GA
                        refreshCount: async () => {
                            console.log('🔄 Refreshing count from Google Analytics...');
                            const newCount = await VisitorCounter.refreshCount();
                            setVisitorCount(newCount);
                            console.log('✅ Count refreshed:', newCount);
                            return newCount;
                        }
                    };
                    console.log('🛠️ PetJio Visitor Debug tools available:');
                    console.log('  • window.PetjioVisitorDebug.getCurrentCount() - Get current GA count');
                    console.log('  • window.PetjioVisitorDebug.getDebugInfo() - Show debug information');
                    console.log('  • window.PetjioVisitorDebug.resetData() - Reset tracking data');
                    console.log('  • window.PetjioVisitorDebug.refreshCount() - Refresh count from GA');
                    console.log('📊 Current visitor count:', count);

                    // Show debug info on load
                    VisitorCounter.getDebugInfo().then(info => {
                        console.log('📈 Debug Info:', info);
                    });
                }
            } catch (error) {
                console.error('Error initializing visitor tracking:', error);
                // Set fallback count if initialization fails
                setVisitorCount(VisitorCounter.BASE_COUNT);
            }
        };

        initializeVisitorTracking();

        const handleStorageChange = (e) => {
            if (e.key === 'userLanguage') {
                setUserLanguage(e.newValue || 'english');
            }
        };

        // Listen for storage changes
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            if (typeof window !== 'undefined') {
                delete window.PetjioVisitorDebug;
            }
        };
    }, []);

    // Email validation function
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleSubscription = async () => {
        if (!email.trim()) {
            customToast.showErrorToast('Please enter your email address.', 'Email Required');
            return;
        }

        if (!validateEmail(email)) {
            customToast.showErrorToast('Please enter a valid email address.', 'Invalid Email');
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
                    email: email,
                    _replyto: email,
                    _subject: 'Newsletter Subscription - PetJio',
                    message: `New newsletter subscription from ${email}`
                }),
            });

            if (response.ok) {
                customToast.showSuccessToast('Thank you for subscribing to our newsletter!', 'Subscription Successful');
                setEmail('');
                
                // Track successful newsletter subscription
                trackNewsletterSubscription(true, email);
            } else {
                throw new Error('Subscription failed');
            }
        } catch (error) {
            console.error('Newsletter subscription error:', error);
            customToast.showErrorToast('Failed to subscribe. Please try again later.', 'Subscription Error');
            
            // Track newsletter subscription error
            trackNewsletterSubscription(false, email);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Format visitor count for display
    const formatVisitorCount = (count) => {
        return VisitorCounter.formatCount(count);
    };

    console.log('userLanguagefooter', userLanguage);

    return (
        <div className="footer_area relative overflow-hidden">
            {/* Custom Toast Component */}
            <CustomToast
                isVisible={customToast.toast.isVisible}
                message={customToast.toast.message}
                type={customToast.toast.type}
                title={customToast.toast.title}
                onClose={customToast.hideToast}
            />

            {/* Enhanced Newsletter Section */}
            <div className="newsletter_section relative py-16 bg-gradient-to-br from-gray-50 via-white to-gray-100">
                <div className="max-w-6xl mx-auto px-4 relative">
                    <div className="IoPawShar03_box absolute top-10 left-10 opacity-30 animate-pulse">
                        <img src={IoPawShar03} alt="IoPawShar03" />
                    </div>
                    <div className="IoPawShar04_box absolute bottom-10 right-10 opacity-30 animate-pulse">
                        <img src={IoPawShar04} alt="IoPawShar04" />
                    </div>
                    
                    <div className="OUR GALLERY_card bg-gradient-to-r from-[#003041] via-[#004b67] to-[#005a7a] rounded-3xl p-8 shadow-2xl relative overflow-hidden" data-aos="fade-up">
                        {/* Subtle floating orbs */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400/20 to-orange-500/15 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-teal-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                        
                        <div className="lg:flex justify-between items-center gap-8 relative z-10">
                            <div className="lg:w-5/12 mb-8 lg:mb-0" data-aos="zoom-in" data-aos-delay="200">
                                <img src={newsLady} alt="newsLady" className="w-full h-auto filter drop-shadow-2xl" />
                            </div>
                            <div className="lg:w-7/12" data-aos="fade-left" data-aos-delay="300">
                                <div className="inline-flex items-center gap-2 bg-orange-400/20 border-2 border-orange-400/50 rounded-full px-4 py-2 mb-4">
                                    <span className="text-orange-300 text-sm font-bold tracking-wider"> NEWSLETTER</span>
                                </div>
                                <h3 className="text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                                    Subscribe To Our <span className="bg-gradient-to-r from-orange-300 to-orange-400 bg-clip-text text-transparent">Newsletter</span>
                                </h3>
                                <p className="text-white/80 text-lg mb-6 leading-relaxed">
                                    Stay updated with the latest pet care tips, health advice, and exclusive offers from PetJio!
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 bg-white/95 backdrop-blur-sm rounded-2xl p-2">
                                    <input
                                        type="email"
                                        placeholder="Enter Your Email Address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSubscription()}
                                        disabled={isSubmitting}
                                        className="flex-1 px-4 py-3 bg-transparent border-none outline-none text-gray-800 placeholder-gray-500 text-lg disabled:opacity-50"
                                    />
                                    <button 
                                        onClick={handleSubscription}
                                        disabled={isSubmitting}
                                        className="bg-gradient-to-r from-[#FD912F] to-[#e67e22] hover:from-[#e67e22] hover:to-[#d68910] text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:transform-none disabled:hover:scale-100"
                                    >
                                        {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Footer Content */}
            <div className="footer_content bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-blue-900/10"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-teal-500"></div>
                
                <div className="max-w-6xl mx-auto px-4 py-16 relative z-10">
                    {/* Logo and Description Section */}
                    <div className="text-center mb-16" data-aos="fade-up">
                        <img 
                            src={footerLogo} 
                            alt="footerLogo" 
                            className="w-52 mx-auto mb-6 filter drop-shadow-lg hover:scale-105 transition-transform duration-300" 
                        />
                        <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed mb-8">
                            Petjio! is a Pet tech platform for pet parents bringing complete Pet care solution under one umbrella. 
                            Your one stop destination to transform yourself becoming a responsible Pet parent.
                        </p>
                        
                        {/* Enhanced Contact Card */}
                        <div className="inline-flex items-center gap-4 bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-6 hover:border-orange-500/60 transition-all duration-300 hover:scale-105" data-aos="zoom-in" data-aos-delay="200">
                            <img src={phoneIcon} alt="phoneIcon" className="w-12 h-12 filter drop-shadow-md" />
                            <div className="text-left">
                                <h3 className="text-2xl font-bold text-white mb-1">+91 8892088888</h3>
                                <p className="text-gray-300 text-sm">Got Questions? Call us 24/7</p>
                            </div>
                        </div>
                    </div>

                    {/* Links Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
                        {/* Navigation Links */}
                        <div className="text-center" data-aos="fade-up" data-aos-delay="100">
                            <h3 className="text-xl font-bold text-white mb-6 relative inline-block">
                                Navigation
                                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-orange-500 to-purple-500 rounded-full"></div>
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    { to: "/", label: "Home" },
                                    { to: "/about-us", label: "About Us" },
                                    { to: "/services", label: "Services" },
                                    { to: "/gallery", label: "Gallery" },
                                    { to: "/contact-us", label: "Contact Us" },
                                    { to: "/faq", label: "FAQs" },
                                    { to: "/privacy-policy", label: "Privacy Policy" }
                                ].map((link, index) => (
                                    <li key={index}>
                                        <Link
                                            to={link.to}
                                            className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-base font-medium hover:underline decoration-orange-400 underline-offset-4"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Information */}
                        <div className="text-center" data-aos="fade-up" data-aos-delay="200">
                            <h3 className="text-xl font-bold text-white mb-6 relative inline-block">
                                Contact Us
                                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-purple-500 to-teal-500 rounded-full"></div>
                            </h3>
                            <div className="space-y-6">
                                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border-l-4 border-orange-500">
                                    <h4 className="text-white font-semibold mb-2">Address:</h4>
                                    <p className="text-gray-300 text-sm leading-relaxed">
                                      307 Arch Square, EP Block, EP-Y1 Salt lake Sector- V, Bidhan Nagar, Kolkata - 700 091.
                                    </p>
                                </div>
                                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border-l-4 border-purple-500">
                                    <h4 className="text-white font-semibold mb-2">Email:</h4>
                                    <p className="text-gray-300 text-sm">register@petjio.in</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="text-center md:col-span-2 lg:col-span-1" data-aos="fade-up" data-aos-delay="300">
                            <h3 className="text-xl font-bold text-white mb-6 relative inline-block">
                                Follow Us
                                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"></div>
                            </h3>
                            <div className="flex justify-center gap-6">
                                <Link
                                    to="https://www.facebook.com/people/PetJio/61571599003210/?mibextid=qi2Omg&rdid=7yQjbxSDvQIfZthJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BfTeaPQLB%2F%3Fmibextid%3Dqi2Omg"
                                    target="_blank"
                                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 flex justify-center items-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                                    data-aos="zoom-in" data-aos-delay="400"
                                >
                                    <FaFacebookF className="text-white text-xl" />
                                </Link>
                                <Link
                                    to="https://x.com/i/flow/login?redirect_after_login=%2FPet_Jio"
                                    target="_blank"
                                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 flex justify-center items-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                                    data-aos="zoom-in" data-aos-delay="500"
                                >
                                    <BiLogoTwitter className="text-white text-xl" />
                                </Link>
                                <Link
                                    to="https://www.instagram.com/petjio?igsh=MWZjZjFkMTAzN2NpZw%3D%3D"
                                    target="_blank"
                                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 via-red-500 to-purple-600 hover:from-pink-400 hover:via-red-400 hover:to-purple-500 flex justify-center items-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                                    data-aos="zoom-in" data-aos-delay="600"
                                >
                                    <BsInstagram className="text-white text-xl" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Footer Bottom */}
            <div className="footer_bottom bg-black border-t border-gray-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-blue-900/20"></div>
                <div className="max-w-6xl mx-auto px-4 py-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-center md:text-left">
                            <p className="text-gray-300 text-sm">
                                Copyright © 2025 <span className="font-semibold text-orange-400">Petjio World Pvt Ltd</span>. All rights reserved.
                            </p>
                            <p className="text-gray-400 text-xs mt-1">
                                Petjio brand is licensed property of Petjio World Pvt Ltd.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2">
                                <p className="text-sm text-gray-300">
                                    Visitors Count: <strong className="text-orange-400 font-bold">{formatVisitorCount(visitorCount)}</strong>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
