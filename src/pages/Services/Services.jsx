import React, { useRef, useEffect, useState, Suspense } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';
import './ServicesEnhancement.css';
import { FaArrowRight } from '../../assets/icons';
import {
    Boarding_icon,
    groomingIcon,
    ParaVet_icon,
    Pet_Breeder_icon,
    PetMart_icon,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    setting_icon,
    trainingIcon,
    Transportation_icon,
    veterinaryIcon,
    walkingIcon,
} from '../../assets/images/images';
import { Link } from 'react-router-dom';

const Services = () => {
    useEffect(() => {
        AOS.init();
    }, []);
    return (
        <div>
            {/* Service section start here */}
            <div className="secvice_section">
                <div className="service_dog_box">
                    <img src={servicesDog} alt="servicesDog" className="" />
                </div>
                <div className="service_cat_box">
                    <img src={servicesCat} alt="servicesCat" />
                </div>
                <div className="max-w-6xl mx-auto">
                    <div className="py-12 lg:py-24 relative ">
                        <div
                            data-aos="fade-up"
                            data-aos-duration="1000"
                            className="section_title_area text-center mb-16"
                        >
                            <div className=" mt-16 inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full mb-6 border border-[#FD912F]/20">
                                <p className="text-[#FD912F] font-semibold text-lg lg:text-xl">
                                    OUR SERVICES
                                </p>
                            </div>
                            <h2 className="text-[#003041] text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold leading-tight max-w-4xl mx-auto">
                                Quality <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">Services</span> For Your Pets
                            </h2>
                            <p className="text-[#636363] text-base sm:text-lg lg:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
                                Discover our comprehensive range of pet care services designed with love and expertise
                            </p>
                        </div>
                        <div
                            data-aos="fade-up"
                            data-aos-duration="2000"
                            className="service_list_area relative"
                        >
                            <div className="services_box_left_shape01_box">
                                <img
                                    src={services_box_left_shape01}
                                    alt="services_box_left_shape01"
                                />
                            </div>
                            
                            {/* First row - Main Services */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mb-12">
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#fd983b] hover:shadow-2xl hover:shadow-[#fd983b]/30 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full group relative">
                                        {/* Subtle background gradient on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#FD912F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                        
                                        <div className="relative z-10 flex flex-col h-full">
                                            <div className="w-[120px] h-[120px] mx-auto bg-gradient-to-br from-[#FFF1E4] to-[#FD912F]/10 rounded-full flex justify-center items-center mb-6 flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                                <img src={veterinaryIcon} alt="veterinaryIcon" className="w-16 h-16" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 flex-shrink-0 group-hover:text-[#FD912F] transition-colors duration-300">
                                                Veterinary
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-[24px] font-normal pb-6 flex-grow">
                                                When they're unwell, you worry just like a parent. Our
                                                compassionate vets ensure your pet gets expert care, so
                                                you can have peace of mind.
                                            </p>
                                            <div className="mt-auto">
                                                <Link
                                                    to="/service-veterinary"
                                                    className="inline-flex items-center justify-center gap-3 w-full px-6 py-4 bg-gradient-to-r from-[#FD912F] to-[#e67e22] text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-[#FD912F]/40 transform hover:scale-105 transition-all duration-500"
                                                >
                                                    Read More <FaArrowRight />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    data-aos-delay="200"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#DF09A7] hover:shadow-2xl hover:shadow-[#DF09A7]/30 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full group relative">
                                        {/* Subtle background gradient on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#DF09A7]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                        
                                        <div className="relative z-10 flex flex-col h-full">
                                            <div className="w-[120px] h-[120px] mx-auto bg-gradient-to-br from-[#FFEFFB] to-[#DF09A7]/10 rounded-full flex justify-center items-center mb-6 flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                                <img src={trainingIcon} alt="trainingIcon" className="w-16 h-16" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 flex-shrink-0 group-hover:text-[#DF09A7] transition-colors duration-300">
                                                Training
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-[24px] font-normal pb-6 flex-grow">
                                                Every "sit" and "stay" is a step toward understanding.
                                                We help strengthen the bond between you and your pet
                                                through gentle, reward-based training.
                                            </p>
                                            <div className="mt-auto">
                                                <Link
                                                    to="/service-training"
                                                    className="inline-flex items-center justify-center gap-3 w-full px-6 py-4 bg-gradient-to-r from-[#DF09A7] to-[#c8088e] text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-[#DF09A7]/40 transform hover:scale-105 transition-all duration-500"
                                                >
                                                    Read More <FaArrowRight />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    data-aos-delay="400"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#58B9D0] hover:shadow-2xl hover:shadow-[#58B9D0]/30 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full group relative">
                                        {/* Subtle background gradient on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#58B9D0]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                                        
                                        <div className="relative z-10 flex flex-col h-full">
                                            <div className="w-[120px] h-[120px] mx-auto bg-gradient-to-br from-[#EFFFFB] to-[#58B9D0]/10 rounded-full flex justify-center items-center mb-6 flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                                <img src={groomingIcon} alt="groomingIcon" className="w-16 h-16" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 flex-shrink-0 group-hover:text-[#58B9D0] transition-colors duration-300">
                                                Grooming
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-[24px] font-normal pb-6 flex-grow">
                                                It's not just about looking good but about feeling
                                                loved. We treat every grooming session like a warm hug,
                                                keeping your pet happy and comfortable.
                                            </p>
                                            <div className="mt-auto">
                                                <Link
                                                    to="/service-grooming"
                                                    className="inline-flex items-center justify-center gap-3 w-full px-6 py-4 bg-gradient-to-r from-[#58B9D0] to-[#4a9fb8] text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-[#58B9D0]/40 transform hover:scale-105 transition-all duration-500"
                                                >
                                                    Read More <FaArrowRight />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Second row of services */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mt-8">
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#3F892E] hover:shadow-2xl hover:shadow-[#3F892E]/20 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#F0FDED] rounded-full flex justify-center items-center mb-6 flex-shrink-0">
                                            <img src={walkingIcon} alt="walkingIcon" />
                                        </div>
                                        <h3 className="text-lg text-[#1C1C1C] font-semibold pb-3 flex-shrink-0">
                                            Walking
                                        </h3>
                                        <p className="text-[#5C5C5C] text-sm leading-[22px] font-normal pb-6 flex-grow">
                                            Life gets busy, but their happiness shouldn't wait. We
                                            give your pet the fresh air, exercise, and love they
                                            need, just like you would.
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                to="/service-walking"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#3F892E] text-white font-medium rounded-lg hover:bg-[#2f6b22] transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#F8B930] hover:shadow-2xl hover:shadow-[#F8B930]/20 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FFF7E5] rounded-full flex justify-center items-center mb-6 flex-shrink-0">
                                            <img src={setting_icon} alt="setting_icon" />
                                        </div>
                                        <h3 className="text-lg text-[#1C1C1C] font-semibold pb-3 flex-shrink-0">
                                            Sitting
                                        </h3>
                                        <p className="text-[#5C5C5C] text-sm leading-[22px] font-normal pb-6 flex-grow">
                                            We provide trusted pet sitting services to keep your
                                            pets safe and happy while you're away. From daily care
                                            to overnight stays, our dedicated team ensures your pet
                                            gets the love and attention they deserve.
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                to="/service-sitting"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F8B930] text-white font-medium rounded-lg hover:bg-[#e6a82b] transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#9747FF] hover:shadow-2xl hover:shadow-[#9747FF]/10 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#F7F1FF] rounded-full flex justify-center items-center mb-6 flex-shrink-0">
                                            <img src={Boarding_icon} alt="Boarding_icon" />
                                        </div>
                                        <h3 className="text-lg text-[#1C1C1C] font-semibold pb-3 flex-shrink-0">
                                            Boarding
                                        </h3>
                                        <p className="text-[#5C5C5C] text-sm leading-[22px] font-normal pb-6 flex-grow">
                                            We provide safe and comfortable pet boarding to give
                                            your pets a home away from home. Whether it's a short
                                            stay or an extended stay, we ensure your pet is cared
                                            for with love and attention.
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                to="/service-boarding"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#9747FF] text-white font-medium rounded-lg hover:bg-[#8533e6] transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Third row of services */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mt-8">
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#87B500] hover:shadow-2xl hover:shadow-[#87B500]/20 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FCFFF6] rounded-full flex justify-center items-center mb-6 flex-shrink-0">
                                            <img src={ParaVet_icon} alt="ParaVet_icon" />
                                        </div>
                                        <h3 className="text-lg text-[#1C1C1C] font-semibold pb-3 flex-shrink-0">
                                            ParaVet
                                        </h3>
                                        <p className="text-[#5C5C5C] text-sm leading-[22px] font-normal pb-6 flex-grow">
                                            We provide skilled paravet services to support your
                                            pet's health and well-being. From routine care to
                                            first-aid assistance, trained professionals ensure your
                                            pet receives the best attention.
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                to="/service-paravet"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#87B500] text-white font-medium rounded-lg hover:bg-[#6d9100] transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#1341B4] hover:shadow-2xl hover:shadow-[#1341B4]/20 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#EFF4FF] rounded-full flex justify-center items-center mb-6 flex-shrink-0">
                                            <img
                                                src={Transportation_icon}
                                                alt="Transportation_icon"
                                            />
                                        </div>
                                        <h3 className="text-lg text-[#1C1C1C] font-semibold pb-3 flex-shrink-0">
                                            Transportation
                                        </h3>
                                        <p className="text-[#5C5C5C] text-sm leading-[22px] font-normal pb-6 flex-grow">
                                            Safe and reliable pet transportation to ensure your pets
                                            travel comfortably and stress-free. Whether it's a
                                            routine trip or a long-distance journey, we ensure
                                            their safety at every step.
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                to="/service-transportation"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1341B4] text-white font-medium rounded-lg hover:bg-[#0f3491] transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#3F892E] hover:shadow-2xl hover:shadow-[#3F892E]/20 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#F0FDED] rounded-full flex justify-center items-center mb-6 flex-shrink-0">
                                            <img src={PetMart_icon} alt="PetMart_icon" />
                                        </div>
                                        <h3 className="text-lg text-[#1C1C1C] font-semibold pb-3 flex-shrink-0">
                                            PetMart
                                        </h3>
                                        <p className="text-[#5C5C5C] text-sm leading-[22px] font-normal pb-6 flex-grow">
                                            We provide a one-stop pet mart for all your pet's needs.
                                            From premium food to essential accessories, our
                                            carefully curated products ensure your pet stays happy,
                                            healthy, and well cared for.
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                to="/service-petmart"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#3F892E] text-white font-medium rounded-lg hover:bg-[#2f6b22] transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Fourth row of services */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mt-8">
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8 flex"
                                >
                                    <div className="bg-white shadow-2xl rounded-2xl py-8 px-6 border border-white hover:border-[#DF09A7] hover:shadow-2xl hover:shadow-[#DF09A7]/20 text-center transition-all duration-500 flex flex-col h-full min-h-[500px] w-full">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FFEFFB] rounded-full flex justify-center items-center mb-6 flex-shrink-0">
                                            <img src={Pet_Breeder_icon} alt="Pet_Breeder_icon" />
                                        </div>
                                        <h3 className="text-lg text-[#1C1C1C] font-semibold pb-3 flex-shrink-0">
                                            Pet Breeder
                                        </h3>
                                        <p className="text-[#5C5C5C] text-sm leading-[22px] font-normal pb-6 flex-grow">
                                            We connect you with trusted pet breeders to help you
                                            find healthy, well-cared-for pets. With a focus on
                                            ethical breeding and expert guidance, we ensure you
                                            bring home a happy & thriving companion.
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                to="/service-petbreeder"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#DF09A7] text-white font-medium rounded-lg hover:bg-[#c8088e] transition-all duration-500 transform hover:scale-105 hover:shadow-lg"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Service section ends here */}
        </div>
    );
};

export default Services;