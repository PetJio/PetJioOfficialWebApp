import React, { useState, useEffect } from 'react';
import { Modal } from 'flowbite-react';
import { news, news2, news3, news4 } from '../../assets/images/images';
import { IoChevronBack, IoChevronForward, IoClose } from 'react-icons/io5';

const NewsModal = ({ isOpen, onClose }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const newsData = [
        {
            image: news,
            link: 'https://www.msn.com/en-in/money/news/pet-care-startup-petjio-world-in-talks-to-raise-1-5-million-seed-funding/ar-AA1DOhM7'
        },
        {
            image: news2,
            link: 'https://startupnews.fyi/2025/04/29/pet-care-startup-petjio-world-in-talks-to-raise-1-5-million-seed-funding/'
        },
        {
            image: news3,
            link: 'https://businessreviewlive.com/petjio-world-eyes-1-5m-seed-round-to-expand-pet-care-platform/'
        },
        {
            image: news4,
            link: 'https://economictimes.indiatimes.com/tech/startups/pet-care-startup-petjio-world-in-talks-to-raise-1-5-million-seed-funding/articleshow/120717971.cms'
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % newsData.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + newsData.length) % newsData.length);
    };

    const handleReadMore = () => {
        window.open(newsData[currentSlide].link, '_blank');
    };

    // Auto slide every 5 seconds
    useEffect(() => {
        if (!isOpen) return;
        
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(interval);
    }, [isOpen, currentSlide]);

    // Keyboard navigation and body scroll prevention
    useEffect(() => {
        if (!isOpen) return;

        // Prevent body scroll
        document.body.style.overflow = 'hidden';

        const handleKeyPress = (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            } else if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
            // Restore body scroll
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <>
            {/* Custom Modal Backdrop with proper spacing */}
            <div 
                className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />
            
            {/* Modal Container with viewport spacing */}
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-5">
                <div 
                    className="relative w-full max-w-7xl bg-gradient-to-br from-[#f1d9ff] via-[#ffeef9] to-[#ffe6f7] 
                               rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] shadow-2xl overflow-hidden
                               max-h-[calc(100vh-16px)] sm:max-h-[calc(100vh-32px)] md:max-h-[calc(100vh-40px)]
                               flex flex-col animate-fadeIn"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button - More prominent */}
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 sm:top-4 sm:right-4 z-[9999] 
                                 bg-white/95 hover:bg-white rounded-full p-2 sm:p-2.5 
                                 shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-90
                                 border-2 border-[#ff59d8]/20 hover:border-[#ff59d8]/40"
                    >
                        <IoClose className="text-xl sm:text-2xl text-[#ff59d8]" />
                    </button>

                    {/* Navigation Buttons - Enhanced design */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-20 
                                 bg-white/95 hover:bg-white rounded-full p-2 sm:p-3 
                                 shadow-xl transition-all duration-300 hover:scale-110 group
                                 border-2 border-[#58b9d0]/20 hover:border-[#ff59d8]/40"
                    >
                        <IoChevronBack className="text-lg sm:text-xl md:text-2xl text-[#58b9d0] group-hover:text-[#ff59d8] transition-colors" />
                    </button>

                    <button
                        onClick={nextSlide}
                        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-[9999] 
                                 bg-white/95 hover:bg-white rounded-full p-2 sm:p-3 
                                 shadow-xl transition-all duration-300 hover:scale-110 group
                                 border-2 border-[#58b9d0]/20 hover:border-[#ff59d8]/40"
                    >
                        <IoChevronForward className="text-lg sm:text-xl md:text-2xl text-[#58b9d0] group-hover:text-[#ff59d8] transition-colors" />
                    </button>

                    {/* Main Content Area */}
                    <div className="flex-1 flex flex-col overflow-hidden">
                        {/* Image Container - Optimized for height */}
                        <div className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 min-h-0">
                            <div className="relative w-full h-full flex items-center justify-center">
                                <img
                                    src={newsData[currentSlide].image}
                                    alt={`News ${currentSlide + 1}`}
                                    className="max-w-full max-h-full w-auto h-auto object-contain 
                                             transition-all duration-500 rounded-lg sm:rounded-xl md:rounded-2xl
                                             shadow-2xl hover:shadow-3xl transform hover:scale-[1.02]"
                                    style={{ maxHeight: 'calc(100vh - 200px)' }}
                                />
                                
                                {/* Subtle gradient overlay for depth */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none rounded-lg sm:rounded-xl md:rounded-2xl" />
                            </div>
                        </div>

                        {/* Bottom Section - More compact and elegant */}
                        <div className="bg-white/95 backdrop-blur-md p-3 sm:p-4 md:p-5 
                                      border-t border-white/50 shadow-lg">
                            {/* Slide Indicators - Enhanced design */}
                            <div className="flex justify-center items-center mb-2 sm:mb-3 space-x-1.5 sm:space-x-2">
                                {newsData.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        className={`h-2 sm:h-2.5 rounded-full transition-all duration-500 
                                                  ${index === currentSlide
                                                      ? 'bg-gradient-to-r from-[#ff59d8] to-[#ff7de8] w-6 sm:w-8 shadow-lg'
                                                      : 'bg-gray-300 hover:bg-[#58b9d0] w-2 sm:w-2.5'
                                                  }`}
                                    />
                                ))}
                            </div>

                            {/* Action Buttons - Enhanced styling */}
                            <div className="flex justify-center items-center gap-2 sm:gap-3 md:gap-4">
                                <button
                                    onClick={handleReadMore}
                                    className="bg-gradient-to-r from-[#58b9d0] to-[#4a9db5] hover:from-[#4a9db5] hover:to-[#3d8399]
                                             text-white font-semibold py-2 px-5 sm:py-2.5 sm:px-6 md:py-3 md:px-8 
                                             rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl
                                             text-sm sm:text-base flex items-center gap-2 group"
                                >
                                    <span>Read More</span>
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                                <button
                                    onClick={onClose}
                                    className="bg-gray-100 hover:bg-gradient-to-r hover:from-[#ff59d8] hover:to-[#ff7de8]
                                             text-gray-700 hover:text-white font-semibold py-2 px-5 sm:py-2.5 sm:px-6 md:py-3 md:px-8 
                                             rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl
                                             text-sm sm:text-base"
                                >
                                    Close
                                </button>
                            </div>

                            {/* Current Slide Counter - More subtle */}
                            <div className="text-center mt-2 text-xs text-gray-500 font-medium">
                                <span className="inline-flex items-center gap-1">
                                    <span className="text-[#58b9d0]">{currentSlide + 1}</span>
                                    <span>/</span>
                                    <span>{newsData.length}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add CSS animation */}
            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </>
    );
};

export default NewsModal;