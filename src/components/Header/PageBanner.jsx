import React, { useState, useEffect } from 'react';
import {
    banner_content_top_shape01,
    IoPawSharp_iner_banner01,
    IoPawSharp_inner_banner02,
} from '../../assets/images/images';

const PageBanner = ({ title, description, rightImage }) => {
    const [isLoaded, setIsLoaded] = useState(true);
    const [imageLoaded, setImageLoaded] = useState(true);

    useEffect(() => {
        // Trigger entrance animation after component mounts
        const timer = setTimeout(() => {
            setIsLoaded(true);
        }, 100);

        return () => {
            clearTimeout(timer);
        };
    }, []);

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    return null

    return (
        <div
            className={`relative banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28  overflow-hidden transition-all duration-1000 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
        >
            <img
                src={rightImage}
                alt="banner_right_image"
                className={`absolute bottom-0 right-0 w-[800px] h-auto max-w-md lg:max-w-full object-contain filter drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-500 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={handleImageLoad}
                loading="lazy"
            />
            <div className="max-w-6xl mx-auto relative h-full lg:min-h-screen">
                <div className="lg:flex items-end justify-between gap-8 lg:relative">
                    <div
                        data-aos="fade-right"
                        data-aos-duration="2000"
                        className={`w-full lg:w-5/12 lg:py-28 relative z-20 transform transition-all duration-1000 ${
                            isLoaded ? 'translate-y-0' : 'translate-y-8'
                        }`}
                    >
                        {/* Background decorative shape with improved animation */}
                        <div className="banner_content_top_shape01_box_inner z-0 opacity-70 hover:opacity-90 transition-all duration-700">
                            <img
                                src={banner_content_top_shape01}
                                alt="banner_content_top_shape01"
                                className="w-full h-auto transform hover:scale-105 transition-transform duration-700 ease-out"
                                loading="lazy"
                            />
                        </div>

                        <div className="relative">
                            {/* Floating paw elements with enhanced flutter animations */}
                            <div
                                className={`IoPawSharp_iner_banner01 opacity-80 hover:opacity-100 transition-all duration-500 ${
                                    isLoaded ? 'animate-fadeInUp' : ''
                                }`}
                            >
                                <img
                                    src={IoPawSharp_iner_banner01}
                                    alt="IoPawSharp_iner_banner01"
                                    className="transform hover:rotate-12 hover:scale-125 transition-all duration-700 ease-out filter drop-shadow-lg hover:drop-shadow-2xl cursor-pointer"
                                    loading="lazy"
                                    onMouseEnter={(e) => {
                                        e.target.style.animationPlayState = 'paused';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.animationPlayState = 'running';
                                    }}
                                />
                            </div>
                            <div
                                className={`IoPawSharp_inner_banner02 opacity-80 hover:opacity-100 transition-all duration-500 ${
                                    isLoaded ? 'animate-fadeInUp' : ''
                                }`}
                                style={{ animationDelay: '200ms' }}
                            >
                                <img
                                    src={IoPawSharp_inner_banner02}
                                    alt="IoPawSharp_inner_banner02"
                                    className="transform hover:-rotate-12 hover:scale-125 transition-all duration-700 ease-out filter drop-shadow-lg hover:drop-shadow-2xl cursor-pointer"
                                    loading="lazy"
                                    onMouseEnter={(e) => {
                                        e.target.style.animationPlayState = 'paused';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.animationPlayState = 'running';
                                    }}
                                />
                            </div>

                            {/* Floating particles for ambient effect */}
                            <div className="absolute inset-0 pointer-events-none">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-2 h-2 bg-gradient-to-r from-[#4494a8] to-[#ff59d8] rounded-full opacity-30"
                                        style={{
                                            left: `${20 + i * 15}%`,
                                            top: `${30 + i * 10}%`,
                                            animation: `floatingParticle ${
                                                4 + i
                                            }s ease-in-out infinite`,
                                            animationDelay: `${i * 0.8}s`,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Title with improved typography and spacing */}
                            <h2
                                className={`  text-[68px] leading-[74px] font-bold   text-[#003041] pb-4 lg:pb-6 relative z-10 transform transition-all duration-700 hover:scale-105 hover:text-[#4494a8] ${
                                    isLoaded
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-4 opacity-0'
                                }`}
                                style={{ animationDelay: '400ms' }}
                            >
                                {title}
                            </h2>
                        </div>

                        {/* Description with improved readability */}
                        <p
                            className={`text-lg text-[#767676] font-normal leading-relaxed pb-4 lg:pb-8 max-w-lg transition-all duration-700 hover:text-[#555555] ${
                                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                            }`}
                            style={{ animationDelay: '600ms' }}
                        >
                            {description}
                        </p>
                    </div>

                    {/* Right image with enhanced presentation - positioned bottom right for large, center bottom for small */}
                    <div
                        className={`w-full lg:w-7/12 flex justify-center lg:justify-end items-end lg:items-end mt-8 lg:mt-0 transform transition-all duration-1000 ${
                            isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                        } lg:absolute lg:bottom-0 lg:right-0`}
                        style={{ animationDelay: '300ms' }}
                    >
                        <div className="relative transform transition-all duration-700 hover:scale-105 group">
                            {/* Enhanced loading placeholder with skeleton animation */}
                            {!imageLoaded && (
                                <div className="w-full h-64 lg:h-96 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 animate-pulse rounded-2xl flex items-center justify-center relative overflow-hidden">
                                    {/* Shimmer effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-shimmer"></div>

                                    <div className="text-gray-400 text-center z-10">
                                        <div className="w-16 h-16 border-4 border-gray-300 border-t-[#4494a8] border-r-[#ff59d8] rounded-full animate-spin mx-auto mb-4 shadow-lg"></div>
                                        <p className="text-sm font-medium">
                                            Loading amazing content...
                                        </p>
                                        <div className="flex justify-center mt-2 space-x-1">
                                            {[...Array(3)].map((_, i) => (
                                                <div
                                                    key={i}
                                                    className="w-2 h-2 bg-[#4494a8] rounded-full animate-bounce"
                                                    style={{ animationDelay: `${i * 0.2}s` }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Subtle glow effect on hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageBanner;
