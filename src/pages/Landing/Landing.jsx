import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import {
    about_left_graphic,
    about_right_graphic,
    aboutImg,
    awardsIcon,
    bird02,
    blog01,
    blog02,
    blog03,
    Boarding_icon,
    cat02,
    chooseDog,
    groomingIcon,
    groupIcon,
    happyClientIcon,
    IoPawShar01,
    IoPawSharp02,
    ParaVet_icon,
    Pet_Breeder_icon,
    petGroomersIcon,
    PetMart_icon,
    playBtn,
    ProfessionalVetsIcon,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    setting_icon,
    trainingIcon,
    Transportation_icon,
    veterinaryIcon,
    walkingIcon,
} from '../../assets/images/images';
import {
    FaArrowRight,
} from '../../assets/icons';

import AOS from 'aos';
import 'aos/dist/aos.css';

const Landing = () => {
    var testimonials_setting = {
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
    };

    //
    var service_list_setting = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    useEffect(() => {
        AOS.init();
    }, []);

    const [userLanguage, setUserLanguage] = useState(
        localStorage.getItem('userLanguage') || 'english'
    );

    useEffect(() => {
        const handleStorageChange = () => {
            setUserLanguage(localStorage.getItem('userLanguage') || 'english');
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);
    
    return (
        <div className="bg-white">
            {/* Service section start here */}
            <div className="secvice_section py-20 lg:py-32 relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-10 right-20 w-24 h-24 bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 rounded-full blur-xl"></div>
                    <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full blur-2xl"></div>
                </div>

                <div className="service_dog_box opacity-80">
                    <img src={servicesDog} alt="servicesDog" className="transform hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="service_cat_box opacity-80">
                    <img src={servicesCat} alt="servicesCat" className="transform hover:scale-110 transition-transform duration-700" />
                </div>
                
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                    <div className="relative">
                        <div
                            data-aos="fade-up"
                            data-aos-duration="1000"
                            className="section_title_area text-center mb-16"
                        >
                            <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full mb-6 border border-[#FD912F]/20">
                                <p className="text-[#FD912F] font-semibold text-lg lg:text-xl">
                                    OUR SERVICES
                                </p>
                            </div>
                            <h2 className="text-[#003041] text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold leading-tight max-w-4xl mx-auto">
                                Premium <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">Services</span> For Your Pet's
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
                            <div className="services_box_left_shape01_box opacity-70">
                                <img
                                    src={services_box_left_shape01}
                                    alt="services_box_left_shape01"
                                    className="transform hover:rotate-12 transition-transform duration-500"
                                />
                            </div>
                            <div className="relative z-10">
                                <Slider {...service_list_setting}>
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#fd983b] hover:shadow-2xl hover:shadow-[#fd983b]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#FFF1E4] to-[#fd983b]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={veterinaryIcon} alt="veterinaryIcon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#fd983b] transition-colors duration-300">
                                                Veterinary Care
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                When they're unwell, you worry just like a parent. Our compassionate vets ensure your pet gets expert care, so you can have peace of mind.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-veterinary"
                                                    className="inline-flex items-center gap-2 text-[#FD912F] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#FD912F] hover:bg-[#FD912F] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#DF09A7] hover:shadow-2xl hover:shadow-[#DF09A7]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#FFEFFB] to-[#DF09A7]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={trainingIcon} alt="trainingIcon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#DF09A7] transition-colors duration-300">
                                                Pet Training
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                Every "sit" and "stay" is a step toward understanding. We help strengthen the bond between you and your pet through gentle, reward-based training.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-training"
                                                    className="inline-flex items-center gap-2 text-[#DF09A7] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#DF09A7] hover:bg-[#DF09A7] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#58B9D0] hover:shadow-2xl hover:shadow-[#58B9D0]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#EFFFFB] to-[#58B9D0]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={groomingIcon} alt="groomingIcon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#58B9D0] transition-colors duration-300">
                                                Pet Grooming
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                It's not just about looking good but about feeling loved. We treat every grooming session like a warm hug, keeping your pet happy and comfortable.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-grooming"
                                                    className="inline-flex items-center gap-2 text-[#58B9D0] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#58B9D0] hover:bg-[#58B9D0] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#3F892E] hover:shadow-2xl hover:shadow-[#3F892E]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#F0FDED] to-[#3F892E]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={walkingIcon} alt="walkingIcon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#3F892E] transition-colors duration-300">
                                                Dog Walking
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                Life gets busy, but their happiness shouldn't wait. We give your pet the fresh air, exercise, and love they need, just like you would.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-walking"
                                                    className="inline-flex items-center gap-2 text-[#3F892E] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#3F892E] hover:bg-[#3F892E] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#F8B930] hover:shadow-2xl hover:shadow-[#F8B930]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#FFF7E5] to-[#F8B930]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={setting_icon} alt="setting_icon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#F8B930] transition-colors duration-300">
                                                Pet Sitting
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                We provide trusted pet sitting services to keep your pets safe and happy while you're away. From daily care to overnight stays, our dedicated team ensures your pet gets the love and attention they deserve.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-sitting"
                                                    className="inline-flex items-center gap-2 text-[#F8B930] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#F8B930] hover:bg-[#F8B930] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#9747FF] hover:shadow-2xl hover:shadow-[#9747FF]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#F7F1FF] to-[#9747FF]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={Boarding_icon} alt="Boarding_icon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#9747FF] transition-colors duration-300">
                                                Pet Boarding
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                We provide safe and comfortable pet boarding to give your pets a home away from home. Whether it's a short stay or an extended stay, we ensure your pet is cared for with love and attention.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-boarding"
                                                    className="inline-flex items-center gap-2 text-[#9747FF] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#9747FF] hover:bg-[#9747FF] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#87B500] hover:shadow-2xl hover:shadow-[#87B500]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#FCFFF6] to-[#87B500]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={ParaVet_icon} alt="ParaVet_icon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#87B500] transition-colors duration-300">
                                                ParaVet Services
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                We provide skilled paravet services to support your pet's health and well-being. From routine care to first-aid assistance, trained professionals ensure your pet receives the best attention.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-paravet"
                                                    className="inline-flex items-center gap-2 text-[#87B500] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#87B500] hover:bg-[#87B500] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#1341B4] hover:shadow-2xl hover:shadow-[#1341B4]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#EFF4FF] to-[#1341B4]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={Transportation_icon} alt="Transportation_icon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#1341B4] transition-colors duration-300">
                                                Pet Transportation
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                Safe and reliable pet transportation to ensure your pets travel comfortably and stress-free. Whether it's a routine trip or a long-distance journey, we ensure their safety at every step.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-transportation"
                                                    className="inline-flex items-center gap-2 text-[#1341B4] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#1341B4] hover:bg-[#1341B4] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#3F892E] hover:shadow-2xl hover:shadow-[#3F892E]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#F0FDED] to-[#3F892E]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={PetMart_icon} alt="PetMart_icon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#3F892E] transition-colors duration-300">
                                                PetMart
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                We provide a one-stop pet mart for all your pet's needs. From premium food to essential accessories, our carefully curated products ensure your pet stays happy, healthy, and well cared for.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-petmart"
                                                    className="inline-flex items-center gap-2 text-[#3F892E] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#3F892E] hover:bg-[#3F892E] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="px-4 py-8">
                                        <div className="group bg-white rounded-2xl p-8 border-2 border-transparent hover:border-[#DF09A7] hover:shadow-2xl hover:shadow-[#DF09A7]/20 text-center transition-all duration-500 transform hover:-translate-y-2 min-h-[480px] flex flex-col">
                                            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#FFEFFB] to-[#DF09A7]/20 rounded-2xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                                <img src={Pet_Breeder_icon} alt="Pet_Breeder_icon" className="w-12 h-12" />
                                            </div>
                                            <h3 className="text-xl text-[#1C1C1C] font-bold pb-4 group-hover:text-[#DF09A7] transition-colors duration-300">
                                                Pet Breeding
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm leading-relaxed font-normal flex-grow mb-6">
                                                We connect you with trusted pet breeders to help you find healthy, well-cared-for pets. With a focus on ethical breeding and expert guidance, we ensure you bring home a happy & thriving companion.
                                            </p>
                                            <div className="mt-auto pt-4">
                                                <Link
                                                    to="/service-petbreeder"
                                                    className="inline-flex items-center gap-2 text-[#DF09A7] hover:text-white text-sm font-semibold px-6 py-3 rounded-full border-2 border-[#DF09A7] hover:bg-[#DF09A7] transition-all duration-300 group/btn"
                                                >
                                                    Read More
                                                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </Slider>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Service section ends here */}
            {/* About section start here */}
            <div className="about_section relative py-20 lg:py-32 bg-gradient-to-br from-[#58B9D0]/5 via-white to-[#ff59d8]/5 overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-40 right-20 w-40 h-40 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="about_section_left_box opacity-30">
                    <img src={about_left_graphic} alt="about_left_graphic" className="transform hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="about_section_right_box opacity-30">
                    <img src={about_right_graphic} alt="about_right_graphic" className="transform hover:scale-110 transition-transform duration-700" />
                </div>
                
                <div className="max-w-7xl mx-auto relative px-4 lg:px-8">
                    <div className="IoPawShar01_box opacity-60">
                        <img src={IoPawShar01} alt="IoPawShar01" className="animate-bounce" />
                    </div>
                    <div className="IoPawShar02_box opacity-60">
                        <img src={IoPawSharp02} alt="IoPawSharp02" className="animate-bounce delay-500" />
                    </div>
                    <div className="bird02_box opacity-60">
                        <img src={bird02} alt="bird02" className="animate-pulse" />
                    </div>
                    <div className="cat02_box opacity-60">
                        <img src={cat02} alt="cat02" className="animate-pulse delay-300" />
                    </div>
                    
                    <div className="lg:flex items-center gap-12">
                        <div data-aos="fade-right" data-aos-duration="2000" className="lg:w-1/2 mb-12 lg:mb-0">
                            <div className="relative group">
                                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                                    <img 
                                        src={aboutImg} 
                                        alt="aboutImg" 
                                        className="w-full transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                                
                                {/* Enhanced Customer Count Card */}
                                <div className="absolute -bottom-8 -left-8 lg:-bottom-12 lg:-left-12">
                                    <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-2xl border border-[#58B9D0]/20 transform hover:scale-105 transition-all duration-300 group/card">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-[#58B9D0] to-[#ff59d8] rounded-2xl flex justify-center items-center group-hover/card:rotate-12 transition-transform duration-300">
                                                <img src={groupIcon} alt="groupIcon" className="w-8 h-8 lg:w-10 lg:h-10" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl lg:text-3xl text-[#003041] font-bold bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                                    700+
                                                </h3>
                                                <p className="text-[#636363] text-sm lg:text-base font-semibold">
                                                    Registered partners
                                                </p>
                                                <div className="flex items-center gap-1 mt-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <div key={i} className="w-2 h-2 bg-[#FD912F] rounded-full animate-pulse" style={{animationDelay: `${i * 100}ms`}}></div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Floating Elements */}
                                <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#58B9D0] rounded-full animate-ping opacity-75"></div>
                                <div className="absolute top-1/4 -right-2 w-6 h-6 bg-[#ff59d8] rounded-full animate-bounce"></div>
                                <div className="absolute bottom-1/4 -left-2 w-4 h-4 bg-[#FD912F] rounded-full animate-pulse"></div>
                            </div>
                        </div>
                        
                        <div data-aos="fade-left" data-aos-duration="2000" className="lg:w-1/2">
                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full border border-[#FD912F]/20">
                                        <p className="text-[#FD912F] font-bold text-lg lg:text-xl">
                                            ABOUT US
                                        </p>
                                    </div>
                                    
                                    <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold text-[#003041] leading-tight">
                                        Pawsibly, the{" "}
                                        <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                            Best Approach
                                        </span>
                                        {" "}to pet care!
                                    </h2>
                                </div>
                                
                                <div className="space-y-6">
                                    <p className="text-[#636363] text-lg lg:text-xl leading-relaxed">
                                        Welcome to <span className="font-bold text-[#58B9D0]">Petjio!</span>, the ideal pet care world that combines love, technology, and convenience. We are more than just another pet service; we are a comprehensive, one-stop shop for all your pet's needs.
                                    </p>
                                    
                                    <p className="text-[#636363] text-base lg:text-lg leading-relaxed">
                                        From excellent pet items to dependable services, we make certain that your furry (or feathered) friend is never alone, even when you're away.
                                    </p>
                                </div>
                                
                                {/* Feature List */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 p-4 bg-white/80 rounded-2xl border border-[#58B9D0]/20 hover:border-[#58B9D0] transition-all duration-300 hover:shadow-lg">
                                        <div className="w-10 h-10 bg-[#58B9D0]/10 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-[#58B9D0] rounded-full"></div>
                                        </div>
                                        <span className="text-[#003041] font-semibold">24/7 Expert Care</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-3 p-4 bg-white/80 rounded-2xl border border-[#ff59d8]/20 hover:border-[#ff59d8] transition-all duration-300 hover:shadow-lg">
                                        <div className="w-10 h-10 bg-[#ff59d8]/10 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-[#ff59d8] rounded-full"></div>
                                        </div>
                                        <span className="text-[#003041] font-semibold">Trusted Professionals</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-3 p-4 bg-white/80 rounded-2xl border border-[#FD912F]/20 hover:border-[#FD912F] transition-all duration-300 hover:shadow-lg">
                                        <div className="w-10 h-10 bg-[#FD912F]/10 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-[#FD912F] rounded-full"></div>
                                        </div>
                                        <span className="text-[#003041] font-semibold">Premium Services</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-3 p-4 bg-white/80 rounded-2xl border border-[#3F892E]/20 hover:border-[#3F892E] transition-all duration-300 hover:shadow-lg">
                                        <div className="w-10 h-10 bg-[#3F892E]/10 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-[#3F892E] rounded-full"></div>
                                        </div>
                                        <span className="text-[#003041] font-semibold">Love & Compassion</span>
                                    </div>
                                </div>
                                
                                <div className="pt-4">
                                    <Link
                                        to="/about-us"
                                        className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] text-white font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-[#58B9D0]/30 transform hover:scale-105 transition-all duration-300"
                                    >
                                        <span>Learn More About Us</span>
                                        <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* About section ends here */}
            
            {/* Statistics/Success Section Start */}
            <div className="our_success_section py-20 lg:py-32 bg-gradient-to-br from-[#58B9D0]/5 via-white to-[#FD912F]/5 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="text-center mb-16"
                    >
                        <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full mb-6 border border-[#FD912F]/20">
                            <p className="text-[#FD912F] font-bold text-lg lg:text-xl">
                                OUR ACHIEVEMENTS
                            </p>
                        </div>
                        <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold text-[#003041] leading-tight">
                            Trusted by <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">Thousands</span> of Pet Parents
                        </h2>
                        <p className="text-[#636363] text-lg lg:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
                           Our commitment to excellence is earning us the trust of pet parents across the globe.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        <div 
                            data-aos="fade-up" 
                            data-aos-duration="1000"
                            className="group bg-white hover:bg-gradient-to-br hover:from-[#58B9D0]/10 hover:to-[#ff59d8]/10 rounded-3xl p-8 border-2 border-transparent hover:border-[#58B9D0]/20 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#58B9D0] to-[#ff59d8] rounded-3xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <span className="text-white text-3xl font-bold">700+</span>
                            </div>
                            <h3 className="text-xl lg:text-2xl text-[#003041] font-bold mb-4">
                                Service Providers Pre-Registered
                            </h3>
                            <p className="text-[#636363] text-base lg:text-lg leading-relaxed">
                                700+ service providers like boarders, vets, para-vets, trainers, transporters, and pet parents have already pre-registered with us. Pre-registration is still open.
                            </p>
                            <div className="flex justify-center gap-1 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="w-1.5 h-1.5 bg-[#58B9D0] rounded-full animate-pulse" style={{animationDelay: `${i * 100}ms`}}></div>
                                ))}
                            </div>
                        </div>
                        
                        <div 
                            data-aos="fade-up" 
                            data-aos-duration="1200"
                            className="group bg-white hover:bg-gradient-to-br hover:from-[#FD912F]/10 hover:to-[#ff59d8]/10 rounded-3xl p-8 border-2 border-transparent hover:border-[#FD912F]/20 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#FD912F] to-[#ff59d8] rounded-3xl flex justify-center items-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <span className="text-white text-3xl font-bold">1000+</span>
                            </div>
                            <h3 className="text-xl lg:text-2xl text-[#003041] font-bold mb-4">
                                Pet Parents Consulted
                            </h3>
                            <p className="text-[#636363] text-base lg:text-lg leading-relaxed">
                                Our product was developed after consulting 1000+ pet parents from across India following a successful survey.
                            </p>
                            <div className="flex justify-center gap-1 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="w-1.5 h-1.5 bg-[#FD912F] rounded-full animate-pulse" style={{animationDelay: `${i * 150}ms`}}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Statistics/Success Section End */}
            
            {/* Why Choose Us Section Start */}
            <div className="why_chose_section py-20 lg:py-32 relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-40 left-20 w-32 h-32 bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-[#FD912F]/10 to-[#3F892E]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>
                
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                    <div className="lg:flex items-center gap-16">
                        <div
                            data-aos="fade-right"
                            data-aos-duration="2000"
                            className="lg:w-1/2 mb-16 lg:mb-0"
                        >
                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full border border-[#FD912F]/20">
                                        <p className="text-[#FD912F] font-bold text-lg lg:text-xl">
                                            WHY CHOOSE US
                                        </p>
                                    </div>
                                    <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold text-[#003041] leading-tight">
                                        They Deserve the{" "}
                                        <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                            Best Care
                                        </span>
                                        {" "}Possible
                                    </h2>
                                </div>
                                
                                <div className="relative group">
                                    <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                                        <img 
                                            src={chooseDog} 
                                            alt="chooseDog" 
                                            className="w-full transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                                        
                                        {/* Play Button */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <button className="group/play w-20 h-20 lg:w-24 lg:h-24 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300">
                                                <img src={playBtn} alt="playBtn" className="w-12 h-12 lg:w-16 lg:h-16" />
                                            </button>
                                        </div>
                                    </div>
                                    
                                    {/* Floating Elements */}
                                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#ff59d8] rounded-full animate-bounce"></div>
                                    <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-[#58B9D0] rounded-full animate-pulse"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div
                            data-aos="fade-left"
                            data-aos-duration="2000"
                            className="lg:w-1/2"
                        >
                            <div className="grid grid-cols-1 gap-6">
                                <div className="bg-gradient-to-br from-[#58B9D0] to-[#ff59d8] rounded-3xl p-8 text-white transform hover:scale-105 transition-all duration-300 shadow-2xl">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                                            <div className="w-6 h-6 bg-white rounded-full"></div>
                                        </div>
                                        <h3 className="text-xl lg:text-2xl font-bold">
                                            High-Quality Product Offerings
                                        </h3>
                                    </div>
                                    <p className="text-white/90 leading-relaxed">
                                        PetJio encompasses the wide range of responsibilities and practices that ensure premium quality products and services.
                                    </p>
                                </div>
                                
                                <div className="bg-white rounded-3xl p-8 border-2 border-[#58B9D0]/20 hover:border-[#58B9D0] transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-[#58B9D0]/20">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-[#58B9D0]/10 rounded-2xl flex items-center justify-center">
                                            <div className="w-6 h-6 bg-[#58B9D0] rounded-full"></div>
                                        </div>
                                        <h3 className="text-xl lg:text-2xl font-bold text-[#003041]">
                                            The PetJio Cares Excellent Service
                                        </h3>
                                    </div>
                                    <p className="text-[#636363] leading-relaxed">
                                        PetJio encompasses the wide range of responsibilities and practices that ensure exceptional care and service delivery.
                                    </p>
                                </div>
                                
                                <div className="bg-white rounded-3xl p-8 border-2 border-[#FD912F]/20 hover:border-[#FD912F] transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-[#FD912F]/20">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-[#FD912F]/10 rounded-2xl flex items-center justify-center">
                                            <div className="w-6 h-6 bg-[#FD912F] rounded-full"></div>
                                        </div>
                                        <h3 className="text-xl lg:text-2xl font-bold text-[#003041]">
                                            Professional Medical Equipment
                                        </h3>
                                    </div>
                                    <p className="text-[#636363] leading-relaxed">
                                        State-of-the-art medical equipment and facilities to ensure the highest standard of veterinary care for your pets.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Why Choose Us Section End */}
            
            {/* Blogs Section Start */}
            <div className="blog_section py-20 lg:py-32 bg-gradient-to-br from-[#58B9D0]/5 via-white to-[#ff59d8]/5">
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="text-center mb-16"
                    >
                        <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#FD912F]/10 to-[#58B9D0]/10 rounded-full mb-6 border border-[#FD912F]/20">
                            <p className="text-[#FD912F] font-bold text-lg lg:text-xl">
                                BLOGS AND NEWS
                            </p>
                        </div>
                        <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold text-[#003041] leading-tight">
                            Recent <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">Articles</span>
                        </h2>
                        <p className="text-[#636363] text-lg lg:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
                            Stay updated with the latest tips, trends, and insights about pet care from our experts
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div 
                            data-aos="fade-up" 
                            data-aos-duration="1000"
                            className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                        >
                            <div className="relative overflow-hidden">
                                <img 
                                    src={blog01} 
                                    alt="blog01" 
                                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl lg:text-2xl text-[#003041] font-bold mb-4 group-hover:text-[#58B9D0] transition-colors duration-300">
                                    Tips & Tricks for a Well-Behaved Pet
                                </h3>
                                <p className="text-[#636363] leading-relaxed mb-6">
                                    From house training and leash manners to socialization and advanced commands, PetJio Training offers expert advice for every stage of your pet's development.
                                </p>
                                <Link 
                                    to="/dogs"
                                    className="inline-flex items-center gap-2 text-[#58B9D0] hover:text-[#ff59d8] font-semibold transition-colors duration-300 group/link"
                                >
                                    Read More
                                    <FaArrowRight className="group-hover/link:translate-x-1 transition-transform duration-300" />
                                </Link>
                            </div>
                        </div>
                        
                        <div 
                            data-aos="fade-up" 
                            data-aos-duration="1200"
                            className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                        >
                            <div className="relative overflow-hidden">
                                <img 
                                    src={blog02} 
                                    alt="blog02" 
                                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl lg:text-2xl text-[#003041] font-bold mb-4 group-hover:text-[#ff59d8] transition-colors duration-300">
                                    Essential Health Care for Your Furry Friend
                                </h3>
                                <p className="text-[#636363] leading-relaxed mb-6">
                                    Learn about preventive care, nutrition guidelines, and warning signs to watch for to keep your pet healthy and happy throughout their life.
                                </p>
                                <Link 
                                    to="/cats"
                                    className="inline-flex items-center gap-2 text-[#ff59d8] hover:text-[#FD912F] font-semibold transition-colors duration-300 group/link"
                                >
                                    Read More
                                    <FaArrowRight className="group-hover/link:translate-x-1 transition-transform duration-300" />
                                </Link>
                            </div>
                        </div>
                        
                        <div 
                            data-aos="fade-up" 
                            data-aos-duration="1400"
                            className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                        >
                            <div className="relative overflow-hidden">
                                <img 
                                    src={blog03} 
                                    alt="blog03" 
                                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl lg:text-2xl text-[#003041] font-bold mb-4 group-hover:text-[#FD912F] transition-colors duration-300">
                                    Creating a Safe and Comfortable Home Environment
                                </h3>
                                <p className="text-[#636363] leading-relaxed mb-6">
                                    Discover how to pet-proof your home, create cozy spaces, and establish routines that make your pet feel secure and loved.
                                </p>
                                <Link 
                                    to="/birds"
                                    className="inline-flex items-center gap-2 text-[#FD912F] hover:text-[#3F892E] font-semibold transition-colors duration-300 group/link"
                                >
                                    Read More
                                    <FaArrowRight className="group-hover/link:translate-x-1 transition-transform duration-300" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Blogs Section End */}
        </div>
    );
};

export default Landing;