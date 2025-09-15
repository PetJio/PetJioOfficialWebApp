import { useState } from 'react';
import { X, Send, User, Mail, Phone, MessageSquare, Briefcase } from 'lucide-react';
import PetParentToast from '../components/PetParentToast/PetParentToast';
import { usePetParentToast } from '../hooks/usePetParentToast';

const ContactModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        position: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const { toast, showSuccessToast, showErrorToast, hideToast } = usePetParentToast();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = 'Full name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = 'Email address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        // Phone validation
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
            newErrors.phone = 'Please enter a valid phone number';
        }

        // Position validation
        if (!formData.position.trim()) {
            newErrors.position = 'Position of interest is required';
        } else if (formData.position.trim().length < 2) {
            newErrors.position = 'Position must be at least 2 characters';
        }

        // Message validation
        if (!formData.message.trim()) {
            newErrors.message = 'Please tell us about yourself';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('https://formspree.io/f/mjkedelp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                showSuccessToast(
                    'Your application has been submitted successfully! We\'ll get back to you within 48 hours.',
                    'Application Submitted!'
                );
                setTimeout(() => {
                    handleClose();
                }, 2000);
            } else {
                showErrorToast(
                    'Failed to submit your application. Please try again.',
                    'Submission Failed'
                );
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            showErrorToast(
                'Network error occurred. Please check your connection and try again.',
                'Connection Error'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        onClose();
        setFormData({
            name: '',
            email: '',
            phone: '',
            position: '',
            message: ''
        });
        setErrors({});
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <div className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden">
                    {/* Modal Container */}
                    <div className="relative bg-white rounded-3xl shadow-2xl border border-white/20 overflow-hidden max-h-[90vh] flex flex-col">
                    {/* Animated Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#58B9D0]/5 via-transparent to-[#ff59d8]/5"></div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] rounded-full opacity-20 animate-pulse"></div>
                    <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-[#ff59d8] to-[#FD912F] rounded-full opacity-30 animate-pulse delay-1000"></div>

                    {/* Close Button */}
                    <button
                        onClick={handleClose}
                        className="absolute top-6 right-6 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
                    >
                        <X className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors" />
                    </button>

                    <div className="relative z-10 p-6 lg:p-8 overflow-y-auto flex-1">
                        {/* Form State */}
                                {/* Header */}
                                <div className="text-center mb-8">
                                    <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#58B9D0]/15 to-[#ff59d8]/15 rounded-full mb-4">
                                        <span className="text-[#58B9D0] font-bold text-sm">JOIN OUR TEAM</span>
                                    </div>
                                    <h2 className="text-3xl lg:text-4xl font-bold text-[#003041] mb-4">
                                        Ready to Make a{' '}
                                        <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                            Pawsome
                                        </span>{' '}
                                        Impact?
                                    </h2>
                                    <p className="text-gray-600 text-lg">
                                        Tell us about yourself and let's create something amazing together!
                                    </p>
                                </div>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name Input */}
                                    <div>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                                                <User size={20} />
                                            </div>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Your Full Name"
                                                className={`w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500 ${
                                                    errors.name
                                                        ? 'border-red-300 focus:ring-red-500'
                                                        : 'border-gray-200 focus:ring-[#58B9D0]'
                                                }`}
                                            />
                                        </div>
                                        {errors.name && (
                                            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                <span className="text-red-500">⚠</span>
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Email Input */}
                                    <div>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                                                <Mail size={20} />
                                            </div>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Your Email Address"
                                                className={`w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500 ${
                                                    errors.email
                                                        ? 'border-red-300 focus:ring-red-500'
                                                        : 'border-gray-200 focus:ring-[#58B9D0]'
                                                }`}
                                            />
                                        </div>
                                        {errors.email && (
                                            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                <span className="text-red-500">⚠</span>
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone Input */}
                                    <div>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                                                <Phone size={20} />
                                            </div>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Your Phone Number"
                                                className={`w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500 ${
                                                    errors.phone
                                                        ? 'border-red-300 focus:ring-red-500'
                                                        : 'border-gray-200 focus:ring-[#58B9D0]'
                                                }`}
                                            />
                                        </div>
                                        {errors.phone && (
                                            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                <span className="text-red-500">⚠</span>
                                                {errors.phone}
                                            </p>
                                        )}
                                    </div>

                                    {/* Position Input */}
                                    <div>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
                                                <Briefcase size={20} />
                                            </div>
                                            <input
                                                type="text"
                                                name="position"
                                                value={formData.position}
                                                onChange={handleChange}
                                                placeholder="Position of Interest"
                                                className={`w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500 ${
                                                    errors.position
                                                        ? 'border-red-300 focus:ring-red-500'
                                                        : 'border-gray-200 focus:ring-[#58B9D0]'
                                                }`}
                                            />
                                        </div>
                                        {errors.position && (
                                            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                <span className="text-red-500">⚠</span>
                                                {errors.position}
                                            </p>
                                        )}
                                    </div>

                                    {/* Message Input */}
                                    <div>
                                        <div className="relative">
                                            <div className="absolute left-4 top-6 text-gray-400 z-10">
                                                <MessageSquare size={20} />
                                            </div>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Tell us about yourself, your experience, and why you'd love to join our team..."
                                                rows={4}
                                                className={`w-full pl-12 pr-4 py-4 bg-gray-50 border rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500 resize-none ${
                                                    errors.message
                                                        ? 'border-red-300 focus:ring-red-500'
                                                        : 'border-gray-200 focus:ring-[#58B9D0]'
                                                }`}
                                            />
                                        </div>
                                        {errors.message && (
                                            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                <span className="text-red-500">⚠</span>
                                                {errors.message}
                                            </p>
                                        )}
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] text-white font-bold rounded-xl hover:shadow-xl hover:shadow-[#58B9D0]/30 transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden"
                                    >
                                        {/* Button shine effect */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                <span>Sending...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send size={20} />
                                                <span>Send Application</span>
                                            </>
                                        )}
                                    </button>
                                    {/* Footer Note */}
                                    <div className="mt-6 p-4 bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 rounded-xl border border-[#58B9D0]/20">
                                        <p className="text-sm text-gray-600 text-center">
                                            🐾 We review all applications carefully and will get back to you within 48 hours!
                                        </p>
                                    </div>
                                </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Component */}
            <PetParentToast
                isVisible={toast.isVisible}
                message={toast.message}
                type={toast.type}
                title={toast.title}
                onClose={hideToast}
            />
        </>
    );
};

export default ContactModal;