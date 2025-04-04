import React, { useRef, useEffect, useState, Suspense } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';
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
                    <div className="py-12 lg:py-24 relative">
                        <div
                            data-aos="fade-up"
                            data-aos-duration="1000"
                            className="section_title_area w-7/12 mx-auto pb-4 lg:pb-12"
                        >
                            {/*<p className="text-center font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                            {/*    OUR SERVICES*/}
                            {/*</p>*/}
                            <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold text-center">
                                Quality Services For Your Pet’s
                            </h2>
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
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 relative z-10">
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#fd983b] hover:shadow-xl hover:shadow-[#fd983b]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FFF1E4] rounded-full flex justify-center items-center mb-3">
                                            <img src={veterinaryIcon} alt="veterinaryIcon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Veterinary
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            When they’re unwell, you worry just like a parent. Our
                                            compassionate vets ensure your pet gets expert care, so
                                            you can have peace of mind.
                                        </p>
                                        <Link
                                            to="/service-veterinary"
                                            className="text-[#FD912F] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#DF09A7] hover:shadow-xl hover:shadow-[#DF09A7]/10 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FFEFFB] rounded-full flex justify-center items-center mb-3">
                                            <img src={trainingIcon} alt="trainingIcon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Training
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            Every "sit" and "stay" is a step toward understanding.
                                            We help strengthen the bond between you and your pet
                                            through gentle, reward-based training.
                                        </p>
                                        <Link
                                            to="/service-training"
                                            className="text-[#DF09A7] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#58B9D0] hover:shadow-xl hover:shadow-[#58B9D0]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#EFFFFB] rounded-full flex justify-center items-center mb-3">
                                            <img src={groomingIcon} alt="groomingIcon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Grooming
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            It’s not just about looking good but about feeling
                                            loved. We treat every grooming session like a warm hug,
                                            keeping your pet happy and comfortable.
                                        </p>
                                        <Link
                                            to="/service-grooming"
                                            className="text-[#58B9D0] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#3F892E] hover:shadow-xl hover:shadow-[#3F892E]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#F0FDED] rounded-full flex justify-center items-center mb-3">
                                            <img src={walkingIcon} alt="walkingIcon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Walking
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            Life gets busy, but their happiness shouldn’t wait. We
                                            give your pet the fresh air, exercise, and love they
                                            need, just like you would.
                                        </p>
                                        <Link
                                            to="/service-walking"
                                            className="text-[#3F892E] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>

                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#F8B930] hover:shadow-xl hover:shadow-[#F8B930]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FFF7E5] rounded-full flex justify-center items-center mb-3">
                                            <img src={setting_icon} alt="setting_icon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Sitting
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            We provide trusted pet sitting services to keep your
                                            pets safe and happy while you're away. From daily care
                                            to overnight stays, our dedicated team ensures your pet
                                            gets the love and attention...
                                        </p>
                                        <Link
                                            to="/service-sitting"
                                            className="text-[#F8B930] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#9747FF] hover:shadow-xl hover:shadow-[#9747FF]/10 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#F7F1FF] rounded-full flex justify-center items-center mb-3">
                                            <img src={Boarding_icon} alt="Boarding_icon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Boarding
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            We provide safe and comfortable pet boarding to give
                                            your pets a home away from home. Whether it's a short
                                            stay or an extended stay, We ensures your pet is cared
                                            for with love and attention...
                                        </p>
                                        <Link
                                            to="/service-boarding"
                                            className="text-[#9747FF] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#87B500] hover:shadow-xl hover:shadow-[#87B500]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FCFFF6] rounded-full flex justify-center items-center mb-3">
                                            <img src={ParaVet_icon} alt="ParaVet_icon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            ParaVet
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            We provide skilled paravet services to support your
                                            pet’s health and well-being. From routine care to
                                            first-aid assistance, trained professionals ensure your
                                            pet receives the best attention...
                                        </p>
                                        <Link
                                            to="/service-paravet"
                                            className="text-[#87B500] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#1341B4] hover:shadow-xl hover:shadow-[#1341B4]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#EFF4FF] rounded-full flex justify-center items-center mb-3">
                                            <img
                                                src={Transportation_icon}
                                                alt="Transportation_icon"
                                            />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Transportation
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            Safe and reliable pet transportation to ensure your pets
                                            travel comfortably and stress-free. Whether it's a
                                            routine trip or a long-distance journey, we ensures
                                            their safety at every step...
                                        </p>
                                        <Link
                                            to="/service-transportation"
                                            className="text-[#1341B4] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#3F892E] hover:shadow-xl hover:shadow-[#3F892E]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#F0FDED] rounded-full flex justify-center items-center mb-3">
                                            <img src={PetMart_icon} alt="PetMart_icon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            PetMart
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            We provide a one-stop pet mart for all your pet’s needs.
                                            From premium food to essential accessories, our
                                            carefully curated products ensure your pet stays happy,
                                            healthy, and well cared for...
                                        </p>
                                        <Link
                                            to="/service-petmart"
                                            className="text-[#3F892E] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                        >
                                            Read More <FaArrowRight />
                                        </Link>
                                    </div>
                                </div>
                                <div
                                    data-aos="fade-up"
                                    data-aos-duration="1000"
                                    className="px-5 py-8"
                                >
                                    <div className="bg-white shadow-xl rounded-xl py-6 px-4 border border-white hover:border-[#DF09A7] hover:shadow-xl hover:shadow-[#DF09A7]/20 text-center">
                                        <div className="w-[105px] h-[105px] mx-auto bg-[#FFEFFB] rounded-full flex justify-center items-center mb-3">
                                            <img src={Pet_Breeder_icon} alt="Pet_Breeder_icon" />
                                        </div>
                                        <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                            Pet Breeder
                                        </h3>
                                        <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                            We connect you with trusted pet breeders to help you
                                            find healthy, well-cared-for pets. With a focus on
                                            ethical breeding and expert guidance, We ensures you
                                            bring home a happy & thriving companion..
                                        </p>
                                        <Link
                                            to="/service-petbreeder"
                                            className="text-[#DF09A7] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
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
            {/* Service section ends here */}
        </div>
    );
};

export default Services;
