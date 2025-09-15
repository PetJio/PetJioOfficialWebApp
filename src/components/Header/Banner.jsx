import React from "react";
import PropTypes from "prop-types";

const Banner = ({
    bannerShapes,
    onGetStarted,
    images = {},
    title,
    description,
    rightImage,
}) => {
    const isHome = !rightImage;

    return (
        <div className="banner_content px-5 lg:px-0 pb-8 lg:pb-20 pt-24 lg:pt-32 relative overflow-hidden" style={{ minHeight: 'calc(100vh - 80px)' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#58B9D0]/8 via-white to-[#ff59d8]/8 pointer-events-none"></div>

            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-32 h-32 bg-[#58B9D0]/15 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#ff59d8]/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-[#FD912F]/15 rounded-full blur-2xl animate-bounce"></div>
                <div className="absolute top-10 right-1/3 w-20 h-20 bg-[#58B9D0]/10 rounded-full blur-xl animate-pulse delay-500"></div>
                <div className="absolute bottom-10 left-1/3 w-16 h-16 bg-[#ff59d8]/10 rounded-full blur-xl animate-pulse delay-1500"></div>
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="banner_content_top_shape01_box">
                    {bannerShapes?.topShape && <img src={bannerShapes.topShape} alt="banner_content_top_shape01" className="opacity-80" />}
                </div>

                {isHome ? (
                    <>
                        <div data-aos="fade-right" data-aos-duration="2000" className="lg:w-5/12 lg:py-16 relative z-20">
                            <div className="inline-block mb-8">
                                <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#58B9D0]/15 to-[#ff59d8]/15 text-[#58B9D0] rounded-full text-sm lg:text-base font-semibold border border-[#58B9D0]/30 shadow-lg backdrop-blur-sm">
                                    🐾 Welcome to PetJio
                                </span>
                            </div>
 
                            <h2 className=" text-[75px]  lg:text-[80px] leading-[75px] font-bold  text-[#003041] pb-6 lg:pb-8 relative">
                                {title ? title : (
                                    <>
                                        We Care for Your Pets Like{" "}
                                        <span className="bg-gradient-to-r from-[#58B9D0] via-[#ff59d8] to-[#FD912F] bg-clip-text text-transparent animate-pulse">
                                            Family
                                        </span>
                                    </>
                                )}
                            </h2>

                            <p className="text-xl lg:text-lg text-[#767676] font-normal pb-8 lg:pb-10 leading-relaxed max-w-xl">
                                {description || (
                                    <>At <strong className="text-[#58B9D0]">Petjio!</strong>, we understand that pets are more than just animals—they are family. That is why we offer top-notch pet care services to ensure your furry, feathered, or scaly friends receive the love and attention they deserve.</>
                                )}
                            </p>

                            {/* <div className="flex flex-col sm:flex-row gap-6 mb-12">
                                {onGetStarted && (
                                    <button
                                        onClick={onGetStarted}
                                        className="group relative px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] text-white font-bold text-base sm:text-lg rounded-full hover:shadow-2xl hover:shadow-[#58B9D0]/40 transform hover:scale-105 transition-all duration-300 shadow-xl"
                                    >
                                        <span className="relative z-10">Get Started</span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-[#ff59d8] to-[#58B9D0] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-col gap-4 sm:gap-6 text-sm sm:text-base max-w-md">
                                <div className="flex items-center gap-3 px-0 py-0">
                                    <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-green-600 rounded-full animate-pulse"></div>
                                    <span className="text-[#003041] font-semibold">2000+ Happy Customers</span>
                                </div>
                                <div className="flex items-center gap-3 px-0 py-0">
                                    <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-pulse"></div>
                                    <span className="text-[#003041] font-semibold">24/7 Pet Care</span>
                                </div>
                                <div className="flex items-center gap-3 px-0 py-0">
                                    <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full animate-pulse"></div>
                                    <span className="text-[#003041] font-semibold">Expert Veterinarians</span>
                                </div>
                            </div> */}
                        </div>

                        {/* <div className="lg:w-7/12 relative flex items-center justify-center max-h-[400px] lg:max-h-[500px]">
                            <div className="relative w-full h-full flex items-center justify-center scale-75 lg:scale-90">
                                <div className="birdsmall_banner01 opacity-95 hover:opacity-100 transition-all duration-500">
                                    <img src={images.bird} alt="bird02" className="transform hover:scale-110 transition-transform duration-700 drop-shadow-2xl max-h-[200px] lg:max-h-[250px] object-contain" />
                                </div>
                                <div className="catsmall_banner01 opacity-95 hover:opacity-100 transition-all duration-500">
                                    <img src={images.cat} alt="cat02" className="transform hover:scale-110 transition-transform duration-700 drop-shadow-2xl max-h-[300px] lg:max-h-[350px] object-contain" />
                                </div>
                                <div className="IoPawSharp_banner01 opacity-90 hover:opacity-100 transition-all duration-500">
                                    <img src={images.paw1} alt="IoPawSharp_banner01" className="transform hover:rotate-12 hover:scale-110 transition-transform duration-500 max-h-[60px] lg:max-h-[80px] object-contain" />
                                </div>
                                <div className="IoPawSharp_banner02 opacity-90 hover:opacity-100 transition-all duration-500">
                                    <img src={images.paw2} alt="IoPawSharp_banner02" className="transform hover:rotate-12 hover:scale-110 transition-transform duration-500 max-h-[60px] lg:max-h-[80px] object-contain" />
                                </div>
                                <div className="IoPawSharp_banner03 opacity-90 hover:opacity-100 transition-all duration-500">
                                    <img src={images.paw3} alt="IoPawSharp_banner03" className="transform hover:rotate-12 hover:scale-110 transition-transform duration-500 max-h-[60px] lg:max-h-[80px] object-contain" />
                                </div>
                            </div>
                        </div> */}
                    </>
                ) : (
                    <div className="lg:flex">
                        <div data-aos="fade-right" data-aos-duration="2000" className="w-full lg:w-5/12 lg:py-28 relative z-20">
                            <div className="banner_content_top_shape01_box_inner z-0">
                                {bannerShapes?.topShape && <img src={bannerShapes.topShape} alt="banner_content_top_shape01" className="opacity-70" />}
                            </div>
                            <div className="relative">
                                <div className="IoPawSharp_iner_banner01">
                                    {images?.inner1 && <img src={images.inner1} alt="IoPawSharp_iner_banner01" className="opacity-80" />}
                                </div>
                                <div className="IoPawSharp_inner_banner02">
                                    {images?.inner2 && <img src={images.inner2} alt="IoPawSharp_inner_banner02" className="opacity-80" />}
                                </div>
                                
                                <div className="inline-block mb-4">
                                    <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 text-[#58B9D0] rounded-full text-sm font-semibold border border-[#58B9D0]/20">
                                        🐾 PetJio Services
                                    </span>
                                </div>
                                
                                <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold   text-[#003041] pb-2 lg:pb-6 relative z-10">
                                    <span className="bg-gradient-to-r from-[#003041] via-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                        {title}
                                    </span>
                                </h2>
                            </div>
                            <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8 leading-relaxed">
                                {description}
                            </p>
                        </div>
                        <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                            <div className="relative">
                                <img 
                                    src={rightImage} 
                                    alt="banner_right" 
                                    className="transform hover:scale-105 transition-transform duration-500 rounded-2xl shadow-2xl"
                                />
                                
                                <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#58B9D0]/20 rounded-full animate-pulse"></div>
                                <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-[#ff59d8]/20 rounded-full animate-pulse delay-1000"></div>
                                <div className="absolute top-1/2 -right-8 w-4 h-4 bg-[#FD912F]/30 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

Banner.propTypes = {
    bannerShapes: PropTypes.object,
    onGetStarted: PropTypes.func,
    images: PropTypes.object,
    title: PropTypes.string,
    description: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
    rightImage: PropTypes.string,
};

export default Banner;