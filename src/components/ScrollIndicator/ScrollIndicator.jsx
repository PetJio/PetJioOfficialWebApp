import React, { useState, useEffect } from 'react';

const ScrollIndicator = () => {
    const [scrollPercentage, setScrollPercentage] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [isScrollingUp, setIsScrollingUp] = useState(true);
    const [lastScrollTop, setLastScrollTop] = useState(0);

    useEffect(() => {
        const calculateScrollPercentage = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (scrollTop / scrollHeight) * 100;

            setScrollPercentage(scrolled);
            setIsVisible(scrollTop > 100); // Show indicator after scrolling 100px

            // Detect scroll direction
            setIsScrollingUp(scrollTop < lastScrollTop);
            setLastScrollTop(scrollTop);
        };

        const throttle = (func, delay) => {
            let timeoutId;
            let lastExecTime = 0;
            return function (...args) {
                const currentTime = Date.now();
                if (currentTime - lastExecTime > delay) {
                    func.apply(this, args);
                    lastExecTime = currentTime;
                } else {
                    clearTimeout(timeoutId);
                    timeoutId = setTimeout(() => {
                        func.apply(this, args);
                        lastExecTime = Date.now();
                    }, delay - (currentTime - lastExecTime));
                }
            };
        };

        const handleScroll = throttle(calculateScrollPercentage, 10);

        window.addEventListener('scroll', handleScroll);
        calculateScrollPercentage(); // Initial calculation

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollTop]);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            {/* Fixed Scroll Progress Bar */}
            <div className="fixed top-0 left-0 w-full h-1 bg-gray-200/30 backdrop-blur-sm z-50">
                <div
                    className="h-full bg-gradient-to-r from-[#58b9d0] via-[#ff59d8] to-[#58b9d0] transition-all duration-300 ease-out shadow-lg"
                    style={{ width: `${scrollPercentage}%` }}
                >
                    <div className="h-full bg-white/20 animate-pulse"></div>
                </div>
            </div>

            {/* Enhanced Floating Scroll to Top Button */}
           

            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.5s ease-out;
                }
                .shadow-3xl {
                    box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
                }
                @keyframes bounce {
                    0%, 20%, 53%, 80%, 100% {
                        transform: translate3d(0,0,0);
                    }
                    40%, 43% {
                        transform: translate3d(0,-15px,0);
                    }
                    70% {
                        transform: translate3d(0,-7px,0);
                    }
                    90% {
                        transform: translate3d(0,-3px,0);
                    }
                }
            `}</style>
        </>
    );
};

export default ScrollIndicator;