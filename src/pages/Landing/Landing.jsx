import { Avatar, Accordion } from 'flowbite-react';
import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Link } from 'react-router-dom';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import {
    about_left_graphic,
    about_right_graphic,
    aboutImg,
    awardsIcon,
    banner_bottom_shape01,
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
    IoPawShar05,
    IoPawShar6,
    IoPawSharp02,
    ParaVet_icon,
    Pet_Breeder_icon,
    petGroomersIcon,
    PetMart_icon,
    playBtn,
    ProfessionalVetsIcon,
    rating_icon,
    ratingIcon,
    round_big,
    round_mid,
    round_small,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    setting_icon,
    story01,
    story02,
    story03,
    story04,
    testimonials_quote_icon,
    testyFace,
    testyFace2,
    testyFace3,
    testyImg,
    trainingIcon,
    Transportation_icon,
    useCaes01,
    useCaes_02,
    veterinaryIcon,
    walkingIcon,
} from '../../assets/images/images';
import {
    BiSolidShieldPlus,
    FaArrowRight,
    FaBriefcaseMedical,
    FaPersonBreastfeeding,
    MdVerified,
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

    // let userLang = localStorage.getItem("userLanguage");

    // console.log(userLang, "userLanguage body");

    const [userLanguage, setUserLanguage] = useState(
        localStorage.getItem('userLanguage') || 'english'
    );

    useEffect(() => {
        const handleStorageChange = () => {
            setUserLanguage(localStorage.getItem('userLanguage') || 'english');
        };

        // Listen for the custom storage event
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);
    return (
        <div className="bg-white">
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
                            {/*  OUR SERVICES*/}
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
                            <div className="relative z-10">
                                <Slider {...service_list_setting}>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#fd983b] hover:shadow-xl hover:shadow-[#fd983b]/20 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#FFF1E4] rounded-full flex justify-center items-center mb-3">
                                                <img src={veterinaryIcon} alt="veterinaryIcon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                Veterinary
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                When they’re unwell, you worry just like a parent.
                                                Our compassionate vets ensure your pet gets expert
                                                care, so you can have peace of mind.
                                            </p>
                                            <Link
                                                to="/service-veterinary"
                                                className="text-[#FD912F] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#DF09A7] hover:shadow-xl hover:shadow-[#DF09A7]/10 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#FFEFFB] rounded-full flex justify-center items-center mb-3">
                                                <img src={trainingIcon} alt="trainingIcon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                Training
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                Every "sit" and "stay" is a step toward
                                                understanding. We help strengthen the bond between
                                                you and your pet through gentle, reward-based
                                                training.
                                            </p>
                                            <Link
                                                to="/service-training"
                                                className="text-[#DF09A7] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#58B9D0] hover:shadow-xl hover:shadow-[#58B9D0]/20 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#EFFFFB] rounded-full flex justify-center items-center mb-3">
                                                <img src={groomingIcon} alt="groomingIcon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                Grooming
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                It’s not just about looking good but about feeling
                                                loved. We treat every grooming session like a warm
                                                hug, keeping your pet happy and comfortable.
                                            </p>
                                            <Link
                                                to="/service-grooming"
                                                className="text-[#58B9D0] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#3F892E] hover:shadow-xl hover:shadow-[#3F892E]/20 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#F0FDED] rounded-full flex justify-center items-center mb-3">
                                                <img src={walkingIcon} alt="walkingIcon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                Walking
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                Life gets busy, but their happiness shouldn’t wait.
                                                We give your pet the fresh air, exercise, and love
                                                they need, just like you would.
                                            </p>
                                            <Link
                                                to="/service-walking"
                                                className="text-[#3F892E] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#F8B930] hover:shadow-xl hover:shadow-[#F8B930]/20 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#FFF7E5] rounded-full flex justify-center items-center mb-3">
                                                <img src={setting_icon} alt="setting_icon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                Sitting
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                We provide trusted pet sitting services to keep your
                                                pets safe and happy while you're away. From daily
                                                care to overnight stays, our dedicated team ensures
                                                your pet gets the love and attention...
                                            </p>
                                            <Link
                                                to="/service-sitting"
                                                className="text-[#F8B930] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#9747FF] hover:shadow-xl hover:shadow-[#9747FF]/10 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#F7F1FF] rounded-full flex justify-center items-center mb-3">
                                                <img src={Boarding_icon} alt="Boarding_icon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                Boarding
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                We provide safe and comfortable pet boarding to give
                                                your pets a home away from home. Whether it's a
                                                short stay or an extended stay, We ensures your pet
                                                is cared for with love and attention...
                                            </p>
                                            <Link
                                                to="/service-boarding"
                                                className="text-[#9747FF] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#87B500] hover:shadow-xl hover:shadow-[#87B500]/20 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#FCFFF6] rounded-full flex justify-center items-center mb-3">
                                                <img src={ParaVet_icon} alt="ParaVet_icon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                ParaVet
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                We provide skilled paravet services to support your
                                                pet’s health and well-being. From routine care to
                                                first-aid assistance, trained professionals ensure
                                                your pet receives the best attention...
                                            </p>
                                            <Link
                                                to="/service-paravet"
                                                className="text-[#87B500] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#1341B4] hover:shadow-xl hover:shadow-[#1341B4]/20 text-center">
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
                                                Safe and reliable pet transportation to ensure your
                                                pets travel comfortably and stress-free. Whether
                                                it's a routine trip or a long-distance journey, we
                                                ensures their safety at every step...
                                            </p>
                                            <Link
                                                to="/service-transportation"
                                                className="text-[#1341B4] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#3F892E] hover:shadow-xl hover:shadow-[#3F892E]/20 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#F0FDED] rounded-full flex justify-center items-center mb-3">
                                                <img src={PetMart_icon} alt="PetMart_icon" />
                                            </div>
                                            <h3 className="text-base text-[#1C1C1C] font-semibold pb-2">
                                                PetMart
                                            </h3>
                                            <p className="text-[#5C5C5C] text-xs leading-[18px] font-normal pb-2">
                                                We provide a one-stop pet mart for all your pet’s
                                                needs. From premium food to essential accessories,
                                                our carefully curated products ensure your pet stays
                                                happy, healthy, and well cared for...
                                            </p>
                                            <Link
                                                to="/service-petmart"
                                                className="text-[#3F892E] hover:text-[#5C5C5C] text-xs font-medium flex justify-center items-center gap-1"
                                            >
                                                Read More <FaArrowRight />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="px-5 py-8">
                                        <div className="bg-white rounded-xl py-6 px-4 border border-white hover:border-[#DF09A7] hover:shadow-xl hover:shadow-[#DF09A7]/20 text-center">
                                            <div className="w-[105px] h-[105px] mx-auto bg-[#FFEFFB] rounded-full flex justify-center items-center mb-3">
                                                <img
                                                    src={Pet_Breeder_icon}
                                                    alt="Pet_Breeder_icon"
                                                />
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
                                </Slider>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Service section ends here */}
            {/* About section start here */}
            <div className="about_section relative py-24">
                <div className="about_section_left_box">
                    <img src={about_left_graphic} alt="about_left_graphic" />
                </div>
                <div className="about_section_right_box">
                    <img src={about_right_graphic} alt="about_right_graphic" />
                </div>
                <div className="max-w-6xl mx-auto relative">
                    <div className="IoPawShar01_box">
                        <img src={IoPawShar01} alt="IoPawShar01" />
                    </div>
                    <div className="IoPawShar02_box">
                        <img src={IoPawSharp02} alt="IoPawSharp02" />
                    </div>
                    <div className="bird02_box">
                        <img src={bird02} alt="bird02" />
                    </div>
                    <div className="cat02_box">
                        <img src={cat02} alt="cat02" />
                    </div>
                    <div className="lg:flex gap-8 px-4 lg:px-0">
                        <div data-aos="fade-right" data-aos-duration="2000" className="lg:w-6/12">
                            <div className="relative">
                                <img src={aboutImg} alt="aboutImg" />
                                <div className="customers_count bg-[#CCF6FF] w-[268px] p-4 inline-block shadow-2xl">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-[#58B9D0] w-[64px] h-[64px] rounded-full flex justify-center items-center">
                                            <img src={groupIcon} alt="groupIcon" />
                                        </div>
                                        <div>
                                            <h3 className="text-[29px] text-[#3A3A3A] font-semibold">
                                                2000+
                                            </h3>
                                            <p className="text-[#747474] text-sm font-medium">
                                                Customers
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-left" data-aos-duration="2000" className="lg:w-6/12">
                            <div className="section_title_area pb-6">
                                {/*<p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                                {/*  ABOUT US*/}
                                {/*</p>*/}
                                <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold">
                                    Pawsibly, the best approach to pet care!
                                </h2>
                            </div>
                            <p className="text-[#636363] text-sm lg:text-[18px] lg:leading-[26px] font-normal pb-8">
                                A Welcome to <strong>Petjio!</strong>, the ideal pet care world that
                                combines love, technology, and convenience. We are more than just
                                another pet service; we are a comprehensive, one-stop shop for all
                                your pet's needs. From excellent pet items to dependable services,
                                we make certain that your furry (or feathered) friend is never
                                alone, even when you're away.
                            </p>
                            <Link
                                to="/about-us"
                                className="inline-block items-center text-white bg-[#58B9D0] font-medium text-xs lg:text-[18px] rounded-lg px-3 py-2 lg:px-6 lg:py-4 hover:bg-[#333333] hover:text-white"
                            >
                                Read More
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            {/* About section ends here */}
            {/* Why choose section start here */}
            <div className="why_chose_section py-12 lg:py-24">
                <div className="max-w-6xl mx-auto">
                    <div className="lg:flex gap-12 px-4 lg:px-0">
                        <div
                            data-aos="fade-right"
                            data-aos-duration="2000"
                            className="lg:sw-5/12 mb-8 lg:mb-0"
                        >
                            <div className="section_title_area mb-10 lg:mb-28 text-center lg:text-left">
                                {/*<p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                                {/*  WHY CHOOSE US*/}
                                {/*</p>*/}
                                <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold">
                                    They Deserve <br></br> Best Care Possible
                                </h2>
                            </div>
                            <div className="choose_dog_section relative p-4">
                                <img src={chooseDog} alt="chooseDog" className="relative z-20" />
                                <div className="absolute right-[-10px] top-[40%] z-30">
                                    <button>
                                        <img src={playBtn} alt="playBtn" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-left" data-aos-duration="2000" className="lg:w-7/12">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="bg-[#58B9D0] lg:w-[285px] h-[296px] rounded-[70px] px-8 py-12 mb-6 flex justify-center items-center">
                                    <div>
                                        <div className="w-[50px] h-[50px] bg-white flex justify-center items-center rounded-full mb-3">
                                            <MdVerified className="text-3xl" />
                                        </div>
                                        <h3 className="text-white text-xl font-medium pb-2">
                                            High-Quality Product Offerings
                                        </h3>
                                        <p className="text-white text-sm font-medium pb-2">
                                            Petjio! encompasses the wide range of responsibilities
                                            and practices
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-[#FDFDFD] lg:w-[285px] h-[296px] rounded-[70px] px-8 py-12 mb-6 flex justify-center items-center">
                                    <div>
                                        <div className="w-[50px] h-[50px] bg-white flex justify-center items-center rounded-full mb-3">
                                            <FaPersonBreastfeeding className="text-3xl" />
                                        </div>
                                        <h3 className="text-black text-xl font-medium pb-2">
                                            The Petjio! Cares Excellent Service
                                        </h3>
                                        <p className="text-[#A5A4A4] text-sm font-medium pb-2">
                                            Petjio! encompasses the wide range of responsibilities
                                            and practices
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-[#FDFDFD] lg:w-[285px] h-[296px] rounded-[70px] px-8 py-12 flex justify-center items-center">
                                    <div>
                                        <div className="w-[50px] h-[50px] bg-white flex justify-center items-center rounded-full mb-3">
                                            <FaBriefcaseMedical className="text-3xl" />
                                        </div>
                                        <h3 className="text-black text-xl font-medium pb-2">
                                            We ensure Special Care
                                        </h3>
                                        <p className="text-[#A5A4A4] text-sm font-medium pb-2">
                                            Compassionate services tailored to meet the unique needs
                                            of each pet.
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-[#FDFDFD] lg:w-[285px] h-[296px] rounded-[70px] px-8 py-12 flex justify-center items-center">
                                    <div>
                                        <div className="w-[50px] h-[50px] bg-white flex justify-center items-center rounded-full mb-3">
                                            <BiSolidShieldPlus className="text-3xl" />
                                        </div>
                                        <h3 className="text-black text-xl font-medium pb-2">
                                            Quality and Quick medical services
                                        </h3>
                                        <p className="text-[#A5A4A4] text-sm font-medium pb-2">
                                            We offer expert veterinary care to keep your pets
                                            healthy and happy. From checkups to emergency services.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Why choose section ends here */}
            {/* Blogs section start here */}
            <div className="blog_section py-24">
                <div className="max-w-6xl mx-auto">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="section_title_area w-full lg:w-7/12 mx-auto pb-12"
                    >
                        {/*<p className="text-center font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                        {/*  BLOGS AND NEWS*/}
                        {/*</p>*/}
                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold text-center">
                            Recent Articles
                        </h2>
                    </div>
                    <div
                        data-aos="fade-up"
                        data-aos-duration="2000"
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 lg:px-0"
                    >
                        <div className="bg-white rounded-2xl shadow-xl">
                            <div>
                                <img src={blog01} alt="blog01" className="w-full rounded-md" />
                            </div>
                            <div className="p-4 text-center">
                                <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                    7 Ways Your Dog Says "I Love You" Without Words
                                </h3>
                                <p className="text-[#616161] text-sm font-medium mb-4">
                                    Dogs don’t need words to express their love—they show it in a
                                    thousand little ways every single day. As pet parents,
                                    understanding...
                                </p>
                                <Link
                                    to="/dogs"
                                    className="inline-block items-center text-white bg-[#58B9D0] font-medium text-xs lg:text-[15px] rounded-lg px-3 py-2 lg:px-4 lg:py-3 hover:bg-[#333333] hover:text-white"
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl shadow-xl">
                            <div>
                                <img src={blog02} alt="blog02" className="w-full rounded-md" />
                            </div>
                            <div className="p-4 text-center">
                                <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                    6 Surprising Ways Cats Show Love (That You Might Be Missing!)
                                </h3>
                                <p className="text-[#616161] text-sm font-medium mb-4">
                                    Cats have a reputation for being independent, but they love
                                    deeply—just in their own unique way. Here’s how to tell when
                                    your feline friend...
                                </p>
                                <Link
                                    to="/cats"
                                    className="inline-block items-center text-white bg-[#58B9D0] font-medium text-xs lg:text-[15px] rounded-lg px-3 py-2 lg:px-4 lg:py-3 hover:bg-[#333333] hover:text-white"
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl shadow-xl">
                            <div>
                                <img src={blog03} alt="blog03" className="w-full rounded-md" />
                            </div>
                            <div className="p-4 text-center">
                                <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                    5 Essential Tips for Keeping Your Pet Bird Happy and Healthy
                                </h3>
                                <p className="text-[#616161] text-sm font-medium mb-4">
                                    Birds may be small, but they have big personalities and even
                                    bigger needs! Here’s how to ensure your feathered friend
                                    stays...
                                </p>
                                <Link
                                    to="/birds"
                                    className="inline-block items-center text-white bg-[#58B9D0] font-medium text-xs lg:text-[15px] rounded-lg px-3 py-2 lg:px-4 lg:py-3 hover:bg-[#333333] hover:text-white"
                                >
                                    Read More
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Blogs section ends here */}
            {/* Testi section start here */}
            <div className="about_section py-12 lg:py-24 relative">
                <div className="about_section_right_box_bottom">
                    <img src={banner_bottom_shape01} alt="banner_bottom_shape01" />
                </div>
                <div className="max-w-6xl mx-auto">
                    <div className="lg:flex justify-between gap-8 px-4 lg:px-0">
                        <div
                            data-aos="fade-right"
                            data-aos-duration="2000"
                            className="lg:w-5/12 testy_area"
                        >
                            <div className="testy_area_img">
                                <img src={testimonials_quote_icon} alt="testimonials_quote_icon" />
                            </div>
                            <div className="section_title_area pb-10 text-center lg:text-left">
                                {/*<p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                                {/*  TESTIMONIALS*/}
                                {/*</p>*/}
                                <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[40px] lg:leading-[50px] font-semibold">
                                    What our Customer's Have to Say!
                                </h2>
                            </div>
                            <div className="testy-slider_container">
                                <Slider {...testimonials_setting}>
                                    <div className="testi_slider_section">
                                        <h3 className="text-[#003041] text-xl lg:text-2xl font-semibold pb-2 lg:pb-6">
                                            A Lifesaver for Busy Pet Parents!
                                        </h3>
                                        <p className="text-[#656565] text-base lg:text-xl font-medium pb-4">
                                            “ Petjio! has made my life so much easier. From booking
                                            vet appointments to finding a reliable pet sitter,
                                            everything is just a tap away. My Labrador, Bruno, loves
                                            the groomers, and I love the convenience! “
                                        </p>
                                        <div className="mb-4">
                                            <img src={ratingIcon} alt="ratingIcon" />
                                        </div>
                                        <p className="text-[#4494A8] text-base lg:text-xl font-medium pb-4">
                                            - Rohit
                                        </p>
                                    </div>
                                    <div className="testi_slider_section">
                                        <h3 className="text-[#003041] text-xl lg:text-2xl font-semibold pb-2 lg:pb-6">
                                            Trustworthy & Reliable!
                                        </h3>
                                        <p className="text-[#656565] text-base lg:text-xl font-medium pb-4">
                                            “I was always worried about leaving my cat, Mimi, when I
                                            traveled. Thanks to Petjio!, I found a loving and
                                            responsible pet sitter who sent me updates and pictures
                                            daily. Now, I have peace of mind! “
                                        </p>
                                        <div className="mb-4">
                                            <img src={ratingIcon} alt="ratingIcon" />
                                        </div>
                                        <p className="text-[#4494A8] text-base lg:text-xl font-medium pb-4">
                                            - Ananya
                                        </p>
                                    </div>
                                    <div className="testi_slider_section">
                                        <h3 className="text-[#003041] text-xl lg:text-2xl font-semibold pb-2 lg:pb-6">
                                            Best Pet Care Service Ever!
                                        </h3>
                                        <p className="text-[#656565] text-base lg:text-xl font-medium pb-4">
                                            “I recently adopted a puppy, and Petjio! has been my
                                            go-to for training tips, quality food recommendations,
                                            and even playdates! This platform truly understands pet
                                            parents' needs. “
                                        </p>
                                        <div className="mb-4">
                                            <img src={ratingIcon} alt="ratingIcon" />
                                        </div>
                                        <p className="text-[#4494A8] text-base lg:text-xl font-medium pb-4">
                                            - Vikram
                                        </p>
                                    </div>
                                </Slider>
                            </div>
                        </div>
                        <div
                            data-aos="fade-left"
                            data-aos-duration="2000"
                            className="lg:w-6/12 relative"
                        >
                            <div className="IoPawShar6">
                                <img src={IoPawShar6} alt="IoPawShar6" />
                            </div>
                            <div className="IoPawShar05">
                                <img src={IoPawShar05} alt="IoPawShar05" />
                            </div>
                            <div className="round_big">
                                <img src={round_big} alt="round_big" />
                            </div>
                            <div className="round_mid">
                                <img src={round_mid} alt="round_mid" />
                            </div>
                            <div className="round_small">
                                <img src={round_small} alt="round_small" />
                            </div>
                            <img src={testyImg} alt="testyImg" />
                        </div>
                    </div>
                </div>
            </div>
            {/* Testi section ends here */}
            {/* Success section start here */}
            <div className="our_success_section py-12 lg:py-24 overflow-hidden ">
                <div className="max-w-6xl mx-auto">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="2000"
                        className="service_list_area px-4 lg:px-0"
                    >
                        <div className="lg:flex gap-16">
                            <div className="bg-[#EFFFFB] hover:bg-white hover:shadow-xl hover:shadow-[#7ec9db]/20 lg:w-3/12 rounded-xl py-6 px-4 border border-[#EFFFFB] hover:border-[#7ec9db] text-center h-[298px] flex justify-center items-center">
                                <div>
                                    <div className="w-[105px] h-[105px] mx-auto bg-white rounded-full flex justify-center items-center mb-3">
                                        <img src={awardsIcon} alt="awardsIcon" />
                                    </div>
                                    <h3 className="text-[32px] text-[#303030] font-medium pb-0">
                                        85+
                                    </h3>
                                    <p className="text-[#5B5B5B] text-base font-medium">
                                        Awards Win
                                    </p>
                                </div>
                            </div>
                            <div className="bg-[#FFFCFA] hover:bg-white hover:shadow-xl hover:shadow-[#fd973b]/20 lg:w-3/12 rounded-xl py-6 px-4 border border-[#FFF8F2] hover:border-[#fd973b] text-center mt-12 h-[298px] flex justify-center items-center">
                                <div>
                                    <div className="w-[105px] h-[105px] mx-auto bg-white rounded-full flex justify-center items-center mb-3">
                                        <img src={happyClientIcon} alt="happyClientIcon" />
                                    </div>
                                    <h3 className="text-[32px] text-[#303030] font-medium pb-0">
                                        96K
                                    </h3>
                                    <p className="text-[#5B5B5B] text-base font-medium">
                                        Happy Clients
                                    </p>
                                </div>
                            </div>
                            <div className="bg-white hover:bg-white hover:shadow-xl hover:shadow-[#a35dff]/20 lg:w-3/12 rounded-xl py-6 px-4 border border-[#f7f3ff] hover:border-[#a35dff] text-center h-[298px] flex justify-center items-center">
                                <div>
                                    <div className="w-[105px] h-[105px] mx-auto bg-white rounded-full flex justify-center items-center mb-3">
                                        <img
                                            src={ProfessionalVetsIcon}
                                            alt="ProfessionalVetsIcon"
                                        />
                                    </div>
                                    <h3 className="text-[32px] text-[#303030] font-medium pb-0">
                                        60+
                                    </h3>
                                    <p className="text-[#5B5B5B] text-base font-medium">
                                        Professional Vets
                                    </p>
                                </div>
                            </div>
                            <div className="bg-[#FFFAEE] hover:bg-white hover:shadow-xl hover:shadow-[#f8b930]/20 lg:w-3/12 rounded-xl py-6 px-4 border border-[#FFFAEE ] hover:border-[#f8b930] text-center mt-12 h-[298px] flex justify-center items-center">
                                <div>
                                    <div className="w-[105px] h-[105px] mx-auto bg-white rounded-full flex justify-center items-center mb-3">
                                        <img src={petGroomersIcon} alt="petGroomersIcon" />
                                    </div>
                                    <h3 className="text-[32px] text-[#303030] font-medium pb-0">
                                        30+
                                    </h3>
                                    <p className="text-[#5B5B5B] text-base font-medium">
                                        Pet Groomers
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Success section ends here */}
        </div>
    );
};

export default Landing;
