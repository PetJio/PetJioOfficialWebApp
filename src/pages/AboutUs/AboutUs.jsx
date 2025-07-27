import { useEffect } from 'react';
import {
    about_img_01,
    apurbo_img,
    dipankar_dey_img,
    groupIcon,
    inner_about_right_bottom,
    IoPawShar01,
    IoPawSharp02,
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
} from '../../assets/images/images';

import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutUs = () => {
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
                description: 'A marketing and advertising specialist with 24+ years of experience',
                linkedIn: 'https://www.linkedin.com/in/pratiik-senn-abb5411b',
            },
            {
                img: satyajit_sen_img,
                name: 'Satyajit Sen',
                description:
                    'A strategic marketing leader, He expertises in e-commerce, search, social, and more...',
                linkedIn: 'https://www.linkedin.com/in/satyajit-sen-0525b75/',
            },
            {
                img: atanu,
                name: 'Atanu Dasgupta',
                description:
                    'A technology leader with 25+ years in product engineering, AI (including multi-agent systems), and R&D.',
                linkedIn: 'https://www.linkedin.com/in/atanu-dasgupta-6188682/',
            },
        ],
        // Second row
        [
            {
                img: mohammad_shadab_img,
                name: 'Mohammad Shadab',
                description:
                    'He specializes in software development, cloud computing, With years of experience',
                linkedIn: 'www.linkedin.com/in/pratiik-senn-abb5411b',
            },
            {
                img: dipankar_dey_img,
                name: 'Dipankar Dey',
                description:
                    'A devoted animal rescuer, has spent over 20 years working on animal rescue and welfare',
                linkedIn: 'https://www.linkedin.com/in/dipankar-dey-a4975029',
            },
            {
                img: suvendu_das_img,
                name: 'Suvendu Das',
                description:
                    'An expert in web development, automation, and AI, with 16+ years of experience',
                linkedIn: 'https://www.linkedin.com/in/suvendu-das-/',
            },
        ],
        [
            {
                img: apurbo_img,
                name: 'Apurba Ruidas',
                description:
                    'A versatile software developer, specializes in web, mobile, and desktop applications.',
                linkedIn: 'https://www.linkedin.com/in/apurba-ruidas/',
            },
            {
                img: ritu_img,
                name: 'Rituparna Paul',
                description:
                    'A dedicated Paravet, specializes in animal patient care, with years of experience at ADF for Abala',
                linkedIn: 'https://www.linkedin.com/in/rituparna-paul-40b482345/',
            },
        ],
    ];

    // Reusable team member card component
    const TeamMemberCard = ({ member }) => (
        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
            <div className="mb-3">
                <img src={member.img} alt={member.name} className="w-full rounded-xl" />
            </div>
            <p className="text-xl lg:text-2xl text-[#363636] font-semibold">{member.name}</p>
            <p className="text-sm text-[#5C5C5C] mb-2">{member.description}</p>
            <a
                href={member.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors text-sm font-medium mt-2"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                >
                    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.28c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zm13.5 11.28h-3v-5.5c0-1.1-.9-2-2-2s-2 .9-2 2v5.5h-3v-10h3v1.29c.41-.79 1.58-1.29 2.5-1.29 1.93 0 3.5 1.57 3.5 3.5v6.5z" />
                </svg>
                Connect on LinkedIn
            </a>
        </div>
    );

    return (
        <div>
            {/* About Top section start here */}
            <div className="relative pt-28 pb-16 lg:py-28">
                <div className="about_section_right_box">
                    <img src={inner_about_right_bottom} alt="inner_about_right_bottom" />
                </div>
                <div className="max-w-6xl mx-auto relative">
                    <div className="IoPawShar01_box_about_top">
                        <img src={IoPawShar01} alt="IoPawShar01" />
                    </div>
                    <div className="IoPawShar01_box_about_bottom">
                        <img src={IoPawSharp02} alt="IoPawSharp02" />
                    </div>
                    <div className="lg:flex gap-8 px-4 lg:px-0">
                        <div
                            data-aos="fade-right"
                            data-aos-duration="2000"
                            className="lg:w-6/12 mb-8 lg:mb-0"
                        >
                            <div className="relative">
                                <img src={about_img_01} alt="about_img_01" />
                                <div className="customers_count_about_01 bg-[#CCF6FF] w-[268px] p-4 inline-block shadow-2xl">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-[#58B9D0] w-[64px] h-[64px] rounded-full flex justify-center items-center">
                                            <img src={groupIcon} alt="groupIcon" />
                                        </div>
                                        <div>
                                            <h3 className="text-[29px] text-[#3A3A3A] font-semibold">
                                                25+
                                            </h3>
                                            <p className="text-[#747474] text-sm font-medium">
                                                Years of Experience
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-left" data-aos-duration="2000" className="lg:w-6/12">
                            <div className="section_title_area pb-6 text-center lg:text-left">
                                <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold">
                                    The Revolution That Bloomed From A Passion Of Petcare!
                                </h2>
                            </div>
                            <p className="text-[#636363] text-sm lg:text-[18px] lg:leading-[26px] font-medium pb-8">
                                Welcome to Petjio!, your all-in-one pet care destination. From
                                premium products to trusted services, we ensure your pet is never
                                alone.
                            </p>
                            <p className="text-[#636363] text-sm lg:text-[18px] lg:leading-[26px] font-medium pb-8">
                                Inspired by Pratik Sen and his daughter, Pratiksha Sen (Dona),
                                Petjio! was born out of a deep passion for animals. Dona's love for
                                pets led to the creation of Elite K9 Club, a thriving canine
                                sanctuary that ran for six years before closing due to the pandemic.
                                Refusing to let her vision fade, she expanded it into Petjio!, a
                                global platform designed to bring trust, structure, and expertise to
                                the unorganized pet care industry—making pet care as seamless as
                                ordering your favorite meal.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* About Top section ends here */}

            {/* About Bottom section start here */}
            <div className="about_section relative py-16 lg:py-24 mb-8">
                <div className="mission_vission_dog_box">
                    <img
                        src={mission_vission_dog}
                        alt="mission_vission_dog"
                        className="max-w-[175px]"
                    />
                </div>
                <div className="max-w-6xl mx-auto relative">
                    <div className="lg:flex justify-between gap-8 px-4 lg:px-0">
                        <div data-aos="fade-left" data-aos-duration="2000" className="lg:w-5/12">
                            <div className="section_title_area pb-6 text-center lg:text-left">
                                <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold">
                                    Nothing Ruff, Just Happy Tail Wags!
                                </h2>
                            </div>
                            <p className="text-[#636363] text-sm lg:text-[18px] lg:leading-[26px] font-medium pb-8">
                                Petjio! is the ultimate digital hub for pet care, making pet
                                ownership easier and more enjoyable. We aim to be the go-to platform
                                for top-notch pet care and convenience while driving industry growth
                                through innovation and investment.
                            </p>
                        </div>
                        <div data-aos="fade-right" data-aos-duration="2000" className="lg:w-5/12">
                            <div className="relative">
                                <div className="IoPawShar01_box_vission01">
                                    <img src={IoPawSharp_vission02} alt="IoPawSharp_vission02" />
                                </div>
                                <div className="IoPawShar01_box_vission02">
                                    <img src={IoPawSharp_vission01} alt="IoPawSharp_vission01" />
                                </div>
                                <img src={mission_vission_img} alt="mission_vission_img" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* About Bottom section ends here */}

            {/* Our team section start here */}
            <div className="relative py-5 lg:py-20">
                <div className="max-w-6xl mx-auto relative">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="section_title_area w-7/12 mx-auto pb-4 lg:pb-12"
                    >
                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold text-center">
                            Meet The Pawsome Team
                        </h2>
                    </div>

                    {teamMembers.map((row, rowIndex) => (
                        <div
                            key={`row-${rowIndex}`}
                            data-aos="fade-up"
                            data-aos-duration={1000 + rowIndex * 500}
                            className="lg:flex justify-center items-center gap-8 mb-8"
                        >
                            {row.map((member, memberIndex) => (
                                <TeamMemberCard
                                    key={`member-${rowIndex}-${memberIndex}`}
                                    member={member}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
