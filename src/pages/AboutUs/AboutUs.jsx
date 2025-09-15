import { useEffect, useState } from 'react';
import {
    about_img_01,
    apurbo_img,
    dipankar_dey_img,
    groupIcon,
    IoPawSharp_vission01,
    IoPawSharp_vission02,
    mission_vission_dog,
    mission_vission_img,
    mohammad_shadab_img,
    pratik_sen_img,
    ritu_img,
    satyajit_sen_img,
    suvendu_das_img,
    atanu,
    madhurima,
} from '../../assets/images/images';

import AOS from 'aos';
import 'aos/dist/aos.css';
import './AboutUs.css';
import ContactModal from '../../Modals/ContactModal';

const AboutUs = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        AOS.init();
    }, []);

    // Team member data for better maintainability
    const teamMembers = [
        // First row
        [
            {
                img: pratik_sen_img,
                name: 'Pratik Sen',
                title: 'Founder & CEO',
                description:
                    "25+ years in brand building and advertising, ex-celebrity manager for icons like M.S. Dhoni & Suresh Raina, and co-creator of India's first fitness club for dogs—now driving the vision of Petjio.",
                linkedIn: 'https://www.linkedin.com/in/pratiik-senn-abb5411b',
            },
             {
                img: dipankar_dey_img,
                name: 'Dipankar Dey',
                title: 'Founder & COO',
                description:
                    'A devoted animal rescuer, has spent over 20 years working on animal rescue and welfare, bringing deep operational expertise to ensure Petjio delivers exceptional service quality.',
                linkedIn: 'https://www.linkedin.com/in/dipankar-dey-a4975029',
            },
            {
                img: satyajit_sen_img,
                name: 'Satyajit Sen',
                title: 'Founder & CMO',
                description:
                    'Ex-CEO of Zenith Optimedia and Havas Media, former VP at Samsung India, with decades of leadership in media, strategy, and large-scale business growth—bringing invaluable expertise to Petjio.',
                linkedIn: 'https://www.linkedin.com/in/satyajit-sen-0525b75/',
            },
           
        ],
        // Second row
        [
            {
                img: madhurima,
                name: 'Dr. Madhurita Gupta',
                title: 'CSA (Chief Strategic Advisor)',
                description:
                    "TEDx speaker, multiple international award-winning pet industry expert, founder of GAN, and trusted advisor who has worked with TATA Trusts and Reliance Foundation—bringing global insights to Petjio's strategy and innovation.",
                linkedIn: 'https://www.linkedin.com/in/dr-madhurita-gupta-6a73bb103',
            },
             {
                img: atanu,
                name: 'Atanu Dasgupta',
                title: 'CTA (Chief Technology Architect)',
                description:
                    "A technology leader with 25+ years in product engineering, AI (including multi-agent systems), and R&D, architecting Petjio's cutting-edge technology infrastructure.",
                linkedIn: 'https://www.linkedin.com/in/atanu-dasgupta-6188682/',
            },
            {
                img: mohammad_shadab_img,
                name: 'Mohammad Shadab ',
                title: 'Founder & Chief of Server & Security',
                description:
                    "Expert in software development, cloud computing, and cybersecurity. With years of experience in building secure, scalable systems, ensuring Petjio's platform is robust and protected.",
                linkedIn: 'www.linkedin.com/in/pratiik-senn-abb5411b',
            },
           
        ],
        [
            {
                img: suvendu_das_img,
                name: 'Suvendu Das',
                title: 'Founder & Chief of Automation and AI',
                description:
                    'An expert in web development, automation, and AI, with 16+ years of experience in creating intelligent systems that streamline operations and enhance user experience at Petjio.',
                linkedIn: 'https://www.linkedin.com/in/suvendu-das-/',
            },
            {
                img: apurbo_img,
                name: 'Apurba Ruidas',
                title: 'Founder & Chief Developer',
                description:
                    "A versatile Software Developer with 5+ years of experience, holding a Master's in Computer Science from Woolf University, with strong expertise in software development and AI, leading Petjio's core development.",
                linkedIn: 'https://www.linkedin.com/in/apurba-ruidas/',
            },

            {
                img: ritu_img,
                name: 'Rituparna Paul',
                title: 'Head of Paravet Ops',
                description:
                    "A dedicated Paravet who specializes in animal patient care, with years of experience at ADF for Abala, leading Petjio's paravet operations and ensuring quality pet healthcare services.",
                linkedIn: 'https://www.linkedin.com/in/rituparna-paul-40b482345/',
            },
        ],
    ];

    // Enhanced team member card component with premium UI
    const TeamMemberCard = ({ member }) => (
        <div className="group relative bg-white/95 backdrop-blur-lg p-8 shadow-2xl rounded-3xl text-center mx-auto lg:mx-0 w-full max-w-sm lg:max-w-md xl:max-w-lg mb-8 lg:mb-0 border border-white/20 hover:shadow-3xl hover:-translate-y-4 transition-all duration-500 overflow-hidden min-h-[700px] flex flex-col">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#58B9D0]/5 via-transparent to-[#ff59d8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Floating decorative elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] rounded-full opacity-60 group-hover:opacity-100 animate-pulse group-hover:scale-125 transition-all duration-500"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-[#ff59d8] to-[#FD912F] rounded-full opacity-40 group-hover:opacity-80 animate-pulse delay-300 group-hover:scale-125 transition-all duration-500"></div>

            {/* Enhanced rotating border effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#58B9D0] via-[#ff59d8] to-[#FD912F] opacity-0 group-hover:opacity-20 transition-opacity duration-500 animate-spin-slow"></div>
            <div className="absolute inset-1 bg-white rounded-3xl"></div>

            <div className="relative z-10 flex flex-col h-full">
                {/* Enhanced image container */}
                <div className="mb-6 relative">
                    {/* Glowing ring effect */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-[#58B9D0]/40 via-[#ff59d8]/40 to-[#FD912F]/40 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>

                    {/* Image with enhanced effects */}
                    <div className="relative overflow-hidden rounded-2xl aspect-auto h-70 lg:h-86">
                        <img
                            src={member.img}
                            alt={member.name}
                            className="w-full h-full object-cover rounded-2xl shadow-xl group-hover:scale-110 transition-transform duration-700 filter brightness-100 group-hover:brightness-110"
                        />

                        {/* Multi-layered overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#58B9D0]/20 via-transparent to-[#ff59d8]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                    </div>
                </div>

                {/* Enhanced content - flexible area */}
                <div className="flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                        {/* Name with gradient animation */}
                        <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold mb-3 group-hover:bg-gradient-to-r group-hover:from-[#58B9D0] group-hover:to-[#ff59d8] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500 text-[#003041] leading-tight">
                            {member.name}
                        </h3>

                        {/* Title/Position */}
                        <div className="mb-4">
                            <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#58B9D0]/20 to-[#ff59d8]/20 text-[#003041] font-semibold rounded-full text-sm border border-[#58B9D0]/30 group-hover:bg-gradient-to-r group-hover:from-[#FF6B6B] group-hover:via-[#4ECDC4] group-hover:to-[#45B7D1] group-hover:text-white transition-all duration-300">
                                {member.title}
                            </span>
                        </div>

                        {/* Enhanced description */}
                        <div className="relative flex-grow">
                            <p className="text-sm lg:text-base text-[#666] leading-relaxed group-hover:text-[#555] bg-gradient-to-r from-[#58B9D0]/5 to-[#ff59d8]/5 p-4 rounded-xl border border-transparent group-hover:border-[#58B9D0]/20 group-hover:shadow-lg transition-all duration-300">
                                {member.description}
                            </p>
                        </div>
                    </div>

                    {/* Premium LinkedIn button - always at bottom */}
                    <div className="pt-4">
                        <a
                            href={member.linkedIn}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-3 w-full px-8 py-4 bg-gradient-to-r from-[#0077B5] via-[#005885] to-[#003d5c] text-white rounded-2xl text-sm font-bold hover:shadow-2xl hover:shadow-[#0077B5]/40 transform hover:scale-105 group-hover:scale-102 transition-all duration-500 relative overflow-hidden border-2 border-transparent hover:border-[#0077B5]/30 backdrop-blur-sm"
                        >
                            {/* Button shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                            {/* LinkedIn icon with animation */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-5 h-5 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300"
                            >
                                <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.28c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zm13.5 11.28h-3v-5.5c0-1.1-.9-2-2-2s-2 .9-2 2v5.5h-3v-10h3v1.29c.41-.79 1.58-1.29 2.5-1.29 1.93 0 3.5 1.57 3.5 3.5v6.5z" />
                            </svg>
                            <span className="relative z-10">Connect on LinkedIn</span>

                            {/* Pulse effect */}
                            <div className="absolute inset-0 bg-[#0077B5] rounded-2xl animate-ping opacity-0 group-hover:opacity-20"></div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );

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
                    {/* Enhanced Hero Content */}
                    <div className="text-center mb-20">
                        <div
                            data-aos="fade-up"
                            data-aos-duration="1000"
                            className="inline-block px-8 py-4 bg-gradient-to-r from-[#58B9D0]/15 to-[#ff59d8]/15 rounded-full mb-8 border border-[#58B9D0]/20 backdrop-blur-sm"
                        >
                            <p className="text-[#58B9D0] font-bold text-lg lg:text-xl flex items-center gap-2">
                                ABOUT PETJIO
                            </p>
                        </div>
                        <h1
                            data-aos="fade-up"
                            data-aos-duration="1200"
                            data-aos-delay="200"
                            className="text-[#003041] text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight max-w-5xl mx-auto mb-8"
                        >
                            Revolutionizing Pet Care with{' '}
                            <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                Love & Innovation
                            </span>
                        </h1>
                        <p
                            data-aos="fade-up"
                            data-aos-duration="1400"
                            data-aos-delay="400"
                            className="text-[#636363] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                        >
                            From a passionate vision to a global platform, discover how Petjio is
                            transforming the pet care industry with trust, expertise, and
                            unconditional love.
                        </p>
                    </div>
                </div>
            </div>

            {/* About Story section with enhanced design */}
            <div className="relative py-20 lg:py-32 bg-gradient-to-br from-[#58B9D0]/3 via-white to-[#ff59d8]/3 overflow-hidden">
                {/* Enhanced Decorative elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 left-20 w-28 h-28 bg-[#58B9D0]/8 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-36 h-36 bg-[#ff59d8]/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-[#FD912F]/8 rounded-full blur-xl animate-bounce"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
                    <div className="lg:flex gap-16 items-center">
                        <div
                            data-aos="fade-right"
                            data-aos-duration="2000"
                            className="lg:w-6/12 mb-12 lg:mb-0"
                        >
                            <div className="relative">
                                {/* Enhanced decorative elements */}
                                <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#58B9D0]/20 rounded-full animate-pulse"></div>
                                <div className="absolute -bottom-6 -right-6 w-8 h-8 bg-[#ff59d8]/20 rounded-full animate-pulse delay-1000"></div>
                                <div className="absolute top-1/4 -right-4 w-6 h-6 bg-[#FD912F]/20 rounded-full animate-bounce"></div>

                                <img
                                    src={about_img_01}
                                    alt="about_img_01"
                                    className="rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700 border-4 border-white/50"
                                />

                                {/* Enhanced stats card */}
                                <div className="customers_count_about_01 bg-gradient-to-br from-white via-white to-[#CCF6FF]/30 w-[300px] p-8 inline-block shadow-2xl rounded-3xl backdrop-blur-lg border-2 border-white/70 hover:shadow-3xl hover:scale-105 transition-all duration-500">
                                    <div className="flex items-center gap-6">
                                        <div className="bg-gradient-to-br from-[#58B9D0] to-[#ff59d8] w-[80px] h-[80px] rounded-2xl flex justify-center items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                                            <img
                                                src={groupIcon}
                                                alt="groupIcon"
                                                className="drop-shadow-lg"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-[40px] text-[#003041] font-bold bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent animate-pulse">
                                                25+
                                            </h3>
                                            <p className="text-[#555] text-base font-semibold">
                                                Years of Experience
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-left" data-aos-duration="2000" className="lg:w-6/12">
                            <div className="section_title_area pb-10 text-center lg:text-left">
                                <div className="inline-block mb-8">
                                    <span className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#58B9D0]/15 to-[#ff59d8]/15 text-[#58B9D0] rounded-full text-base lg:text-lg font-bold border-2 border-[#58B9D0]/30 shadow-xl backdrop-blur-sm hover:shadow-2xl transition-shadow duration-300">
                                        🐾 Our Story
                                    </span>
                                </div>
                                <h2 className="text-[28px] leading-[35px] lg:text-[72px] lg:leading-[75px] font-bold  text-[#003041] mb-8">
                                    The Revolution That Bloomed From A{' '}
                                    <span className="bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] bg-clip-text text-transparent">
                                        Passion
                                    </span>{' '}
                                    Of Petcare!
                                </h2>
                            </div>
                            <div className="space-y-6">
                                <p className="text-[#767676] text-base lg:text-lg font-normal leading-relaxed bg-gradient-to-r from-[#58B9D0]/5 to-[#ff59d8]/5 p-6 rounded-2xl border border-[#58B9D0]/20">
                                    Welcome to{' '}
                                    <strong className="text-[#58B9D0] font-bold">Petjio!</strong>,
                                    your all-in-one pet care destination. From premium products to
                                    trusted services, we ensure your pet is never alone.
                                </p>
                                <p className="text-[#767676] text-base lg:text-lg font-normal leading-relaxed">
                                    Inspired by Pratik Sen and his late daughter, Pratiksha Sen (Dona),
                                    Petjio! was born out of a deep passion for animals. Dona's love
                                    for pets led to the creation of Elite K9 Club, a thriving canine
                                    sanctuary that ran for six years before closing due to the
                                    pandemic. Refusing to let her vision fade, she expanded it into{' '}
                                    <strong className="text-[#ff59d8] font-bold">Petjio!</strong>, a
                                    global platform designed to bring trust, structure, and
                                    expertise to the unorganized pet care industry—making pet care
                                    as seamless as ordering your favorite meal.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10">
                                <div className="flex items-center gap-4 bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl border border-green-200 hover:shadow-lg transition-all duration-300">
                                    <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-green-600 rounded-full animate-pulse flex-shrink-0"></div>
                                    <span className="text-[#003041] font-semibold">
                                        Global Pet Care Platform
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200 hover:shadow-lg transition-all duration-300">
                                    <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-pulse flex-shrink-0"></div>
                                    <span className="text-[#003041] font-semibold">
                                        Trusted by Thousands
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200 hover:shadow-lg transition-all duration-300">
                                    <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full animate-pulse flex-shrink-0"></div>
                                    <span className="text-[#003041] font-semibold">
                                        Expert Care Network
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200 hover:shadow-lg transition-all duration-300">
                                    <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full animate-pulse flex-shrink-0"></div>
                                    <span className="text-[#003041] font-semibold">
                                        24/7 Support
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission & Vision section start here */}
            <div className="about_section relative py-16 lg:py-32 mb-8 bg-gradient-to-br from-gray-50 to-white">
                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-[#58B9D0]/10 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#ff59d8]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-[#FD912F]/10 rounded-full blur-xl animate-bounce"></div>

                <div className="mission_vission_dog_box">
                    <img
                        src={mission_vission_dog}
                        alt="mission_vission_dog"
                        className="max-w-[175px] opacity-80"
                    />
                </div>
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="lg:flex justify-between gap-12 px-4 lg:px-0 items-center">
                        <div
                            data-aos="fade-left"
                            data-aos-duration="2000"
                            className="lg:w-5/12 order-2 lg:order-1"
                        >
                            <div className="section_title_area pb-8 text-center lg:text-left">
                                <div className="inline-block mb-6">
                                    <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#FD912F]/15 to-[#58B9D0]/15 text-[#FD912F] rounded-full text-sm lg:text-base font-semibold border border-[#FD912F]/30 shadow-lg backdrop-blur-sm">
                                        🎯 Our Mission
                                    </span>
                                </div>
                                <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold  text-[#003041] mb-6">
                                    Nothing Ruff, Just Happy Tail Wags!
                                </h2>
                            </div>
                            <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 hover:shadow-3xl transition-shadow duration-300">
                                <p className="text-[#666] text-lg lg:text-xl lg:leading-[32px] font-medium leading-relaxed mb-6">
                                    <strong className="text-[#58B9D0]">Petjio!</strong> is the
                                    ultimate digital hub for pet care, making pet ownership easier
                                    and more enjoyable.
                                </p>
                                <p className="text-[#666] text-base lg:text-lg lg:leading-[28px] font-normal leading-relaxed">
                                    We aim to be the go-to platform for top-notch pet care and
                                    convenience while driving industry growth through innovation and
                                    investment. Our platform connects pet owners with trusted
                                    professionals, ensuring every pet receives the care they
                                    deserve.
                                </p>

                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    <div className="text-center p-4 bg-[#58B9D0]/10 rounded-xl">
                                        <h4 className="text-2xl font-bold text-[#58B9D0] mb-1">
                                            700+
                                        </h4>
                                        <p className="text-sm text-[#666] font-medium">
                                           Registered Partners
                                        </p>
                                    </div>
                                    <div className="text-center p-4 bg-[#ff59d8]/10 rounded-xl">
                                        <h4 className="text-2xl font-bold text-[#ff59d8] mb-1">
                                            500+
                                        </h4>
                                        <p className="text-sm text-[#666] font-medium">
                                            Beta Users
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            data-aos="fade-right"
                            data-aos-duration="2000"
                            className="lg:w-6/12 order-1 lg:order-2 mb-8 lg:mb-0"
                        >
                            <div className="relative">
                                <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#58B9D0]/20 rounded-full animate-pulse"></div>
                                <div className="absolute -bottom-6 -right-6 w-8 h-8 bg-[#ff59d8]/20 rounded-full animate-pulse delay-1000"></div>
                                <div className="IoPawShar01_box_vission01">
                                    <img src={IoPawSharp_vission02} alt="IoPawSharp_vission02" />
                                </div>
                                <div className="IoPawShar01_box_vission02">
                                    <img src={IoPawSharp_vission01} alt="IoPawSharp_vission01" />
                                </div>
                                <img
                                    src={mission_vission_img}
                                    alt="mission_vission_img"
                                    className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Mission & Vision section ends here */}

            {/* Our team section with enhanced design */}
            <div className="relative py-20 lg:py-32 bg-gradient-to-br from-white via-[#58B9D0]/3 to-[#ff59d8]/3 overflow-hidden">
                {/* Enhanced Background Elements */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 left-20 w-32 h-32 bg-[#58B9D0]/10 rounded-full blur-2xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#ff59d8]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-[#FD912F]/10 rounded-full blur-xl animate-bounce"></div>
                    <div className="absolute top-1/4 right-1/3 w-20 h-20 bg-[#58B9D0]/8 rounded-full blur-lg animate-pulse delay-500"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="section_title_area text-center mb-20"
                    >
                        <div className="inline-block px-8 py-4 bg-gradient-to-r from-[#ff59d8]/15 to-[#FD912F]/15 rounded-full mb-8 border border-[#ff59d8]/20">
                            <p className="text-[#ff59d8] font-bold text-lg lg:text-xl flex items-center gap-2">
                                OUR TEAM
                            </p>
                        </div>
                        <h2 className="text-[#003041] text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight max-w-4xl mx-auto mb-8">
                            Meet The{' '}
                            <span className="bg-gradient-to-r from-[#ff59d8] to-[#FD912F] bg-clip-text text-transparent">
                                Pawsome
                            </span>{' '}
                            Team
                        </h2>
                        <p className="text-[#636363] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                            Meet the passionate professionals behind PetJio who are dedicated to
                            revolutionizing pet care and making every pet's life better.
                        </p>
                    </div>

                    {teamMembers.map((row, rowIndex) => (
                        <div
                            key={`row-${rowIndex}`}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12 mb-16 lg:mb-20 max-w-7xl mx-auto"
                        >
                            {row.map((member, memberIndex) => (
                                <div
                                    key={`member-${rowIndex}-${memberIndex}`}
                                    data-aos="fade-up"
                                    data-aos-duration="800"
                                    data-aos-delay={memberIndex * 200}
                                    className={`stagger-${memberIndex + 1} flex justify-center`}
                                >
                                    <TeamMemberCard member={member} />
                                </div>
                            ))}
                        </div>
                    ))}

                    {/* Call to Action */}
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="text-center mt-16 lg:mt-20"
                    >
                        <div className="bg-gradient-to-r from-[#58B9D0]/10 to-[#ff59d8]/10 rounded-2xl p-8 lg:p-12 border border-[#58B9D0]/20 shadow-2xl">
                            <h3 className="text-[#003041] text-2xl lg:text-3xl font-bold mb-4">
                                Want to Join Our Amazing Team?
                            </h3>
                            <p className="text-[#666] text-lg mb-8 max-w-2xl mx-auto">
                                We're always looking for passionate individuals who share our love
                                for pets and want to make a difference in the pet care industry.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="px-8 py-4 bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] text-white font-bold rounded-full hover:shadow-xl hover:shadow-[#58B9D0]/30 transform hover:scale-105 transition-all duration-300"
                                >
                                    Join Our Team
                                </button>
                                {/* <button className="px-8 py-4 border-2 border-[#58B9D0] text-[#58B9D0] font-bold rounded-full hover:bg-[#58B9D0] hover:text-white transition-all duration-300">
                                    Learn More
                                </button> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Our team section ends here */}

            {/* Contact Modal */}
            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default AboutUs;
