import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { MdWarning, MdEmail, MdVerifiedUser, MdCancel } from 'react-icons/md';
import { FaShieldAlt } from 'react-icons/fa';
import CustomToast from '../../components/CustomToast/CustomToast.jsx';
import { useCustomToast } from '../../hooks/useCustomToast.js';
import logo from '../../assets/imagesource/logo.png';

const BASE_URL = 'https://stage.petgeo.in';

const AccountDeactivation = () => {
    const navigate = useNavigate();
    const customToast = useCustomToast();
    const [step, setStep] = useState(1); // 1: Email Input, 2: OTP Verification, 3: Confirmation
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [verificationId, setVerificationId] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [countdown, setCountdown] = useState(0);

    // Reset form when component mounts
    useEffect(() => {
        setStep(1);
        setEmail('');
        setOtp('');
        setVerificationId('');
        setIsLoading(false);
        setCountdown(0);

        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
        });
        window.scrollTo(0, 0);
    }, []);

    // Countdown timer for resend OTP
    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Step 1: Request OTP
    const handleGetOTP = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            customToast.showErrorToast('Please enter your email address.', 'Email Required');
            return;
        }

        if (!validateEmail(email)) {
            customToast.showErrorToast('Please enter a valid email address.', 'Invalid Email');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch(`${BASE_URL}/api/user/get-otp`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (data.statusCode === 200) {
                customToast.showSuccessToast('OTP has been sent to your email.', 'OTP Sent');
                setStep(2);
                setCountdown(60); // 60 seconds countdown for resend
            } else {
                customToast.showErrorToast(data.message || 'Failed to send OTP. Please try again.', 'Error');
            }
        } catch (error) {
            console.error('Get OTP error:', error);
            customToast.showErrorToast('Failed to send OTP. Please check your connection.', 'Network Error');
        } finally {
            setIsLoading(false);
        }
    };

    // Step 2: Verify OTP
    const handleVerifyOTP = async (e) => {
        e.preventDefault();

        if (!otp.trim()) {
            customToast.showErrorToast('Please enter the OTP.', 'OTP Required');
            return;
        }

        if (otp.length !== 6) {
            customToast.showErrorToast('OTP must be 6 digits.', 'Invalid OTP');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch(`${BASE_URL}/api/user/verify`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, otp }),
            });

            const data = await response.json();

            if (data.statusCode === 200) {
                customToast.showSuccessToast('Email verified successfully!', 'Verification Success');
                setVerificationId(data.body.verificationId);
                setStep(3);
            } else {
                customToast.showErrorToast(data.message || 'Invalid OTP. Please try again.', 'Verification Failed');
            }
        } catch (error) {
            console.error('Verify OTP error:', error);
            customToast.showErrorToast('Failed to verify OTP. Please check your connection.', 'Network Error');
        } finally {
            setIsLoading(false);
        }
    };

    // Step 3: Delete Account Permanently
    const handleDeactivateAccount = async () => {
        setIsLoading(true);

        try {
            const response = await fetch(`${BASE_URL}/api/user/account-disable`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, verificationId }),
            });

            const data = await response.json();

            if (data.statusCode === 200 || response.ok) {
                customToast.showSuccessToast('Your account has been permanently deleted.', 'Account Deleted');
                setTimeout(() => {
                    navigate('/');
                }, 3000);
            } else {
                customToast.showErrorToast(data.message || 'Failed to delete account.', 'Deletion Failed');
            }
        } catch (error) {
            console.error('Delete account error:', error);
            customToast.showErrorToast('Failed to delete account. Please try again.', 'Network Error');
        } finally {
            setIsLoading(false);
        }
    };

    // Resend OTP
    const handleResendOTP = async () => {
        if (countdown > 0) return;
        await handleGetOTP({ preventDefault: () => {} });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-pink-50">
            {/* Custom Toast Component */}
            <CustomToast
                isVisible={customToast.toast.isVisible}
                message={customToast.toast.message}
                type={customToast.toast.type}
                title={customToast.toast.title}
                onClose={customToast.hideToast}
            />

            {/* Hero Section */}
            <div className="relative min-h-screen py-8 sm:py-12 lg:py-16 overflow-hidden flex items-center justify-center">
                {/* Animated background elements */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-32 sm:w-48 h-32 sm:h-48 bg-gradient-to-br from-red-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-40 sm:w-56 h-40 sm:h-56 bg-gradient-to-br from-pink-400/20 to-red-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-1/2 left-1/4 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-orange-400/15 to-yellow-400/15 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute top-1/3 right-1/4 w-28 sm:w-40 h-28 sm:h-40 bg-gradient-to-br from-red-300/15 to-pink-300/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Logo and Back Button */}
                    <div className="flex items-center justify-between mb-8 sm:mb-12" data-aos="fade-down">
                        <Link to="/" className="group">
                            <img src={logo} alt="PetJio Logo" className="h-10 sm:h-14 w-auto transition-transform group-hover:scale-105" />
                        </Link>
                        <Link
                            to="/"
                            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-white/80 hover:bg-white backdrop-blur-sm text-gray-700 hover:text-[#58B9D0] font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span className="hidden sm:inline">Back to Home</span>
                            <span className="sm:hidden">Back</span>
                        </Link>
                    </div>

                    {/* Section Header */}
                    <div className="text-center mb-8 sm:mb-12" data-aos="fade-up">
                        <div className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white/90 backdrop-blur-md rounded-full mb-6 sm:mb-8 border-2 border-red-200 shadow-xl">
                            <MdWarning className="text-2xl sm:text-3xl text-red-600 animate-pulse" />
                            <p className="text-red-600 font-bold text-base sm:text-lg lg:text-xl">
                                ACCOUNT DELETION
                            </p>
                        </div>
                        <h1 className="text-[#003041] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 px-4">
                            Delete Your{' '}
                            <span className="bg-gradient-to-r from-red-600 via-orange-600 to-pink-600 bg-clip-text text-transparent">
                                Account
                            </span>
                        </h1>
                        <p className="text-gray-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed px-4">
                            We're sorry to see you go. Before you permanently delete your account, please verify your identity.
                        </p>
                    </div>

                    {/* Warning Card */}
                    <div className="bg-gradient-to-br from-white via-red-50 to-orange-50 border-2 border-red-300 rounded-3xl p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 shadow-2xl" data-aos="fade-up" data-aos-delay="100">
                        <div className="flex flex-col sm:flex-row items-start gap-4">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                <MdWarning className="text-white text-2xl sm:text-3xl animate-pulse" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-red-900 font-bold text-lg sm:text-xl mb-3 flex items-center gap-2">
                                    ⚠️ Warning: This Action is Permanent
                                </h3>
                                <ul className="text-red-800 space-y-2 text-sm sm:text-base">
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500 font-bold mt-1">•</span>
                                        <span>Your account will be <strong className="font-extrabold">permanently deleted</strong></span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500 font-bold mt-1">•</span>
                                        <span>All your data, profile, and history will be <strong className="font-extrabold">permanently removed</strong></span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500 font-bold mt-1">•</span>
                                        <span>This action <strong className="font-extrabold">cannot be undone</strong></span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500 font-bold mt-1">•</span>
                                        <span>Active bookings and subscriptions will be cancelled immediately</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-500 font-bold mt-1">•</span>
                                        <span>You will need to create a new account if you want to use our services again</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Main Form Card */}
                    <div className="bg-white backdrop-blur-xl p-6 sm:p-8 lg:p-12 shadow-2xl rounded-3xl border-2 border-white/50" data-aos="fade-up" data-aos-delay="200">
                        {/* Step Indicator */}
                        <div className="flex justify-center mb-8 sm:mb-10 overflow-visible py-4">
                            <div className="flex items-center gap-2 sm:gap-4">
                                <div className={`flex items-center justify-center rounded-full font-bold text-sm sm:text-base transition-all duration-300 ${step >= 1 ? 'w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#58B9D0] to-[#4a9eb0] text-white shadow-xl' : 'w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 text-gray-500'}`}>
                                    {step > 1 ? '✓' : '1'}
                                </div>
                                <div className={`w-12 sm:w-16 h-1 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-gradient-to-r from-[#58B9D0] to-[#4a9eb0]' : 'bg-gray-200'}`}></div>
                                <div className={`flex items-center justify-center rounded-full font-bold text-sm sm:text-base transition-all duration-300 ${step >= 2 ? 'w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#58B9D0] to-[#4a9eb0] text-white shadow-xl' : 'w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 text-gray-500'}`}>
                                    {step > 2 ? '✓' : '2'}
                                </div>
                                <div className={`w-12 sm:w-16 h-1 rounded-full transition-all duration-500 ${step >= 3 ? 'bg-gradient-to-r from-red-500 to-orange-500' : 'bg-gray-200'}`}></div>
                                <div className={`flex items-center justify-center rounded-full font-bold text-sm sm:text-base transition-all duration-300 ${step >= 3 ? 'w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-red-600 to-orange-600 text-white shadow-xl' : 'w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 text-gray-500'}`}>
                                    3
                                </div>
                            </div>
                        </div>

                        {/* Step 1: Email Input */}
                        {step === 1 && (
                            <div>
                                <div className="text-center mb-6 sm:mb-8">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-2xl bg-gradient-to-br from-[#58B9D0] to-[#4a9eb0] flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform">
                                        <MdEmail className="text-white text-2xl sm:text-3xl" />
                                    </div>
                                    <h2 className="text-[#003041] text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3">
                                        Enter Your Email
                                    </h2>
                                    <p className="text-gray-600 text-sm sm:text-base px-4">
                                        We'll send a verification code to your email address
                                    </p>
                                </div>

                                <form onSubmit={handleGetOTP} className="space-y-4 sm:space-y-6">
                                    <div>
                                        <label htmlFor="email" className="block text-sm sm:text-base font-bold text-[#003041] mb-2">
                                            Email Address <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            disabled={isLoading}
                                            className="w-full px-4 py-3 sm:py-4 text-sm sm:text-base border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58B9D0] focus:border-[#58B9D0] transition-all duration-300 disabled:opacity-50 disabled:bg-gray-50 shadow-sm hover:shadow-md"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => navigate('/')}
                                            className="w-full sm:flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                                            disabled={isLoading}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full sm:flex-1 bg-gradient-to-r from-[#58B9D0] to-[#4a9eb0] hover:from-[#4a9eb0] hover:to-[#3d8a9a] text-white font-bold px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:transform-none disabled:hover:scale-100"
                                        >
                                            {isLoading ? (
                                                <span className="flex items-center justify-center gap-2">
                                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Sending...
                                                </span>
                                            ) : (
                                                'Send OTP'
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Step 2: OTP Verification */}
                        {step === 2 && (
                            <div>
                                <div className="text-center mb-6 sm:mb-8">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-2xl bg-gradient-to-br from-[#FD912F] to-[#e67e22] flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform">
                                        <MdVerifiedUser className="text-white text-2xl sm:text-3xl" />
                                    </div>
                                    <h2 className="text-[#003041] text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3">
                                        Verify OTP
                                    </h2>
                                    <p className="text-gray-600 text-sm sm:text-base px-4">
                                        Enter the 6-digit code sent to <span className="font-bold text-[#003041] break-all">{email}</span>
                                    </p>
                                </div>

                                <form onSubmit={handleVerifyOTP} className="space-y-4 sm:space-y-6">
                                    <div>
                                        <label htmlFor="otp" className="block text-sm sm:text-base font-bold text-[#003041] mb-2 text-center">
                                            OTP Code <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="otp"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                            disabled={isLoading}
                                            className="w-full px-4 py-4 sm:py-5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FD912F] focus:border-[#FD912F] transition-all duration-300 disabled:opacity-50 disabled:bg-gray-50 text-center text-xl sm:text-3xl tracking-widest font-bold shadow-lg hover:shadow-xl"
                                            placeholder="000000"
                                            maxLength="6"
                                            autoFocus
                                        />
                                    </div>

                                    <div className="text-center bg-gray-50 rounded-xl p-3 sm:p-4">
                                        {countdown > 0 ? (
                                            <p className="text-gray-600 text-sm sm:text-base">
                                                Resend OTP in <span className="font-bold text-[#FD912F] text-lg">{countdown}s</span>
                                            </p>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={handleResendOTP}
                                                className="text-[#58B9D0] hover:text-[#4a9eb0] font-bold text-sm sm:text-base underline transition-colors"
                                            >
                                                Didn't receive code? Resend OTP
                                            </button>
                                        )}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setStep(1);
                                                setOtp('');
                                            }}
                                            className="w-full sm:flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                                            disabled={isLoading}
                                        >
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full sm:flex-1 bg-gradient-to-r from-[#FD912F] to-[#e67e22] hover:from-[#e67e22] hover:to-[#d1691b] text-white font-bold px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:transform-none disabled:hover:scale-100"
                                        >
                                            {isLoading ? (
                                                <span className="flex items-center justify-center gap-2">
                                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Verifying...
                                                </span>
                                            ) : (
                                                'Verify OTP'
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Step 3: Final Confirmation */}
                        {step === 3 && (
                            <div>
                                <div className="text-center mb-6 sm:mb-8">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-2xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center shadow-xl transform hover:rotate-12 transition-transform">
                                        <MdCancel className="text-white text-2xl sm:text-3xl animate-pulse" />
                                    </div>
                                    <h2 className="text-[#003041] text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3">
                                        Final Confirmation
                                    </h2>
                                    <p className="text-gray-600 text-sm sm:text-base px-4 font-semibold">
                                        Are you absolutely sure you want to permanently delete your account?
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-red-50 via-orange-50 to-red-100 border-2 border-red-400 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 shadow-xl">
                                    <div className="flex flex-col sm:flex-row items-start gap-4">
                                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                            <MdWarning className="text-white text-2xl sm:text-3xl animate-pulse" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-red-900 font-bold text-base sm:text-lg lg:text-xl mb-2 sm:mb-3">
                                                ⚠️ Last Warning - Permanent Deletion
                                            </h3>
                                            <p className="text-red-800 text-sm sm:text-base mb-3 sm:mb-4 font-medium">
                                                Your account <span className="font-extrabold break-all">{email}</span> and all associated data will be <strong className="font-extrabold underline">permanently deleted</strong>.
                                            </p>
                                            <ul className="text-red-800 text-xs sm:text-sm lg:text-base space-y-2">
                                                <li className="flex items-start gap-2">
                                                    <span className="text-red-600 font-bold text-lg mt-0.5">✗</span>
                                                    <span className="font-semibold">All your data will be permanently removed</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="text-red-600 font-bold text-lg mt-0.5">✗</span>
                                                    <span className="font-semibold">This action cannot be reversed</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="text-red-600 font-bold text-lg mt-0.5">✗</span>
                                                    <span className="font-semibold">You will lose access to all services immediately</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="text-red-600 font-bold text-lg mt-0.5">✗</span>
                                                    <span className="font-semibold">You cannot recover your account after deletion</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/')}
                                        className="w-full sm:flex-1 bg-gradient-to-r from-[#58B9D0] to-[#4a9eb0] hover:from-[#4a9eb0] hover:to-[#3d8a9a] text-white font-bold px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base"
                                        disabled={isLoading}
                                    >
                                        Keep My Account
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleDeactivateAccount}
                                        disabled={isLoading}
                                        className="w-full sm:flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:transform-none disabled:hover:scale-100 text-sm sm:text-base"
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Deleting...
                                            </span>
                                        ) : (
                                            <span>Yes, Permanently Delete My Account</span>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Security Badge */}
                    <div className="text-center mt-6 sm:mt-8" data-aos="fade-up" data-aos-delay="300">
                        <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200">
                            <FaShieldAlt className="text-green-600 text-lg sm:text-xl" />
                            <span className="text-gray-700 text-xs sm:text-sm font-semibold">Secure verification process</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountDeactivation;
