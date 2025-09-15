import React, { useRef, useEffect, useState, Suspense } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import {
    gal01,
    gal02,
    gal03,
    gal04,
    gal05,
    gal06,
    gal07,
    gal08,
    gal09,
    gallery_left,
    gallery_right,
    G1,
    G2,
    G3,
    G4,
    G5,
    G6,
    G7,
    G8,
    G9,
    G10,
    G11,
} from '../../assets/images/images';

const Gallery = () => {
    useEffect(() => {
        AOS.init();
    }, []);
    return (
        <div className="bg-white">
            {/* Hero Banner Section with Enhanced Design */}
            <div className="relative pt-20 pb-32 lg:py-40 bg-gradient-to-br from-[#58B9D0]/8 via-white to-[#ff59d8]/8 overflow-hidden">
                {/* Enhanced Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-r from-[#58B9D0]/15 to-[#ff59d8]/15 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-r from-[#FD912F]/15 to-[#58B9D0]/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-[#ff59d8]/10 rounded-full blur-xl animate-bounce"></div>
                    <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-[#FD912F]/10 rounded-full blur-lg animate-pulse delay-500"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
                    <div className="text-center">
                        <div
                            data-aos="fade-up"
                            data-aos-duration="1000"
                            className="inline-block px-8 py-4 bg-gradient-to-r from-[#ff59d8]/15 to-[#FD912F]/15 rounded-full mb-8 border border-[#ff59d8]/20 backdrop-blur-sm"
                        >
                            <p className="text-[#ff59d8] font-bold text-lg lg:text-xl flex items-center gap-2">
                    
                                OUR GALLERY
                            </p>
                        </div>
                        <h1
                            data-aos="fade-up"
                            data-aos-duration="1200"
                            data-aos-delay="200"
                            className="text-[#003041] text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight max-w-5xl mx-auto mb-8"
                        >
                            Capturing{' '}
                            <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                Precious
                            </span>{' '}
                            Pet Moments
                        </h1>
                        <p
                            data-aos="fade-up"
                            data-aos-duration="1400"
                            data-aos-delay="400"
                            className="text-[#636363] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                        >
                            Explore our beautiful collection of pet photos showcasing the joy, love, and amazing moments we share with our furry friends.
                        </p>
                    </div>
                </div>
            </div>

            {/* Gallery section with enhanced design */}
            <div className="relative py-20 lg:py-32 bg-gradient-to-br from-white via-[#58B9D0]/3 to-[#ff59d8]/3 overflow-hidden">
                {/* Enhanced Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-10 right-20 w-24 h-24 bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 rounded-full blur-xl"></div>
                    <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full blur-2xl"></div>
                </div>

                <div className="gallery_section_box_left opacity-70">
                    <img src={gallery_left} alt="gallery_left" className="transform hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="gallery_section_box_right opacity-70">
                    <img src={gallery_right} alt="gallery_right" className="transform hover:scale-110 transition-transform duration-700" />
                </div>

                <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
                    <div className="gallery_section">
                        <Tabs className="enhanced-tabs">
                            <TabList className="flex flex-wrap justify-center gap-4 mb-12 lg:mb-20">
                                <Tab className="px-6 py-3 bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 text-[#003041] rounded-full font-semibold border-2 border-[#58B9D0]/30 hover:border-[#58B9D0] hover:bg-gradient-to-r hover:from-[#58B9D0] hover:to-[#ff59d8] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105">
                                    All
                                </Tab>
                                <Tab className="px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 text-[#003041] rounded-full font-semibold border-2 border-[#FD912F]/30 hover:border-[#FD912F] hover:bg-gradient-to-r hover:from-[#FD912F] hover:to-[#ff59d8] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105">
                                    Grooming
                                </Tab>
                                <Tab className="px-6 py-3 bg-gradient-to-r from-[#3F892E]/10 to-[#58B9D0]/10 text-[#003041] rounded-full font-semibold border-2 border-[#3F892E]/30 hover:border-[#3F892E] hover:bg-gradient-to-r hover:from-[#3F892E] hover:to-[#58B9D0] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105">
                                    Walking
                                </Tab>
                                <Tab className="px-6 py-3 bg-gradient-to-r from-[#DF09A7]/10 to-[#ff59d8]/10 text-[#003041] rounded-full font-semibold border-2 border-[#DF09A7]/30 hover:border-[#DF09A7] hover:bg-gradient-to-r hover:from-[#DF09A7] hover:to-[#ff59d8] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105">
                                    Sitting
                                </Tab>
                                <Tab className="px-6 py-3 bg-gradient-to-r from-[#8B5CF6]/10 to-[#ff59d8]/10 text-[#003041] rounded-full font-semibold border-2 border-[#8B5CF6]/30 hover:border-[#8B5CF6] hover:bg-gradient-to-r hover:from-[#8B5CF6] hover:to-[#ff59d8] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105">
                                    Training
                                </Tab>
                                <Tab className="px-6 py-3 bg-gradient-to-r from-[#EF4444]/10 to-[#FD912F]/10 text-[#003041] rounded-full font-semibold border-2 border-[#EF4444]/30 hover:border-[#EF4444] hover:bg-gradient-to-r hover:from-[#EF4444] hover:to-[#FD912F] hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105">
                                    Veterinary
                                </Tab>
                            </TabList>

                            <TabPanel>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="py-8"
                                >
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                                        {[G1, G2, G3, G4, G6, G7, G9, G10, G11, gal01, gal02, gal03, gal04, gal05, gal06, gal07, gal08, gal09].map((image, index) => (
                                            <div
                                                key={index}
                                                data-aos="fade-up"
                                                data-aos-duration="800"
                                                data-aos-delay={index * 50}
                                                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white border-2 border-white hover:border-[#58B9D0]/30"
                                            >
                                                <img 
                                                    src={image} 
                                                    alt={`Gallery image ${index + 1}`} 
                                                    className="w-full h-48 lg:h-56 object-cover rounded-xl transform group-hover:scale-110 transition-transform duration-700" 
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <div className="bg-white/95 backdrop-blur-sm rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                                                        <svg className="w-8 h-8 text-[#58B9D0]" fill="currentColor" viewBox="0 0 20 20">
                                                            <path d="M4 3a2 2 0 00-2 2v1.816a.5.5 0 00.106.334l2.942 3.924a.5.5 0 01.106.334V15a2 2 0 002 2h6a2 2 0 002-2v-3.592a.5.5 0 01.106-.334l2.942-3.924A.5.5 0 0018 6.816V5a2 2 0 00-2-2H4zm2 4a1 1 0 100-2 1 1 0 000 2z"/>
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img src={G1} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G2} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G3} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G4} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G6} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G7} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G9} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G10} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G11} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal01} alt="gal01" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal02} alt="gal02" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal03} alt="gal03" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal04} alt="gal04" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal05} alt="gal05" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal06} alt="gal06" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal07} alt="gal07" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal08} alt="gal08" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal09} alt="gal09" className="rounded-2xl" />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img src={G1} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G2} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G3} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G4} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G6} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G7} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G9} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G10} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G11} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal01} alt="gal01" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal02} alt="gal02" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal03} alt="gal03" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal04} alt="gal04" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal05} alt="gal05" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal06} alt="gal06" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal07} alt="gal07" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal08} alt="gal08" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal09} alt="gal09" className="rounded-2xl" />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img src={G1} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G2} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G3} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G4} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G6} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G7} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G9} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G10} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G11} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal01} alt="gal01" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal02} alt="gal02" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal03} alt="gal03" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal04} alt="gal04" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal05} alt="gal05" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal06} alt="gal06" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal07} alt="gal07" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal08} alt="gal08" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal09} alt="gal09" className="rounded-2xl" />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img src={G1} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G2} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G3} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G4} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G6} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G7} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G9} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G10} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G11} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal01} alt="gal01" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal02} alt="gal02" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal03} alt="gal03" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal04} alt="gal04" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal05} alt="gal05" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal06} alt="gal06" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal07} alt="gal07" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal08} alt="gal08" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal09} alt="gal09" className="rounded-2xl" />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img src={G1} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G2} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G3} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G4} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G6} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G7} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img src={G9} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G10} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={G11} alt="gal09" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal01} alt="gal01" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal02} alt="gal02" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal03} alt="gal03" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal04} alt="gal04" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal05} alt="gal05" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal06} alt="gal06" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal07} alt="gal07" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal08} alt="gal08" className="rounded-2xl" />
                                        </div>
                                        <div>
                                            <img src={gal09} alt="gal09" className="rounded-2xl" />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Gallery;
