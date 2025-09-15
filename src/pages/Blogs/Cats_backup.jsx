import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaPaw } from 'react-icons/fa';
import {
    Pet_Boarding_secrices,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    Surprising_Ways_Cats_img,
    veterinary_img,
    Ways_Your_Dog_Says_img,
} from '../../assets/images/images';

const Cats = () => {
    useEffect(() => {
        AOS.init({
            once: true,
            duration: 1000,
        });
    }, []);

    return (
        <div className="bg-gradient-to-b from-white to-blue-50">
            {/* Service section start here */}
            <div className="secvice_section">
                <div className="service_dog_box">
                    <img
                        src={servicesDog}
                        alt="servicesDog"
                        className="transition-transform hover:scale-105 duration-700"
                    />
                </div>
                <div className="service_cat_box">
                    <img
                        src={servicesCat}
                        alt="servicesCat"
                        className="transition-transform hover:scale-105 duration-700"
                    />
                </div>

                <div className="max-w-6xl mx-auto">
                    {/* Blog header - new addition */}
                    <div className="text-center py-12 lg:py-20 px-4">
                        <div
                            data-aos="fade-down"
                            className="inline-block px-4 py-2 rounded-full bg-[#FD912F]/10 text-[#FD912F] font-medium mb-4"
                        >
                            <span className="flex items-center gap-2">
                                <FaPaw /> Cat Behavior
                            </span>
                        </div>
                        <h1
                            data-aos="fade-up"
                            className="text-[#003041] text-3xl md:text-5xl font-bold leading-tight mb-6"
                        >
                            6 Surprising Ways Cats Show Love (That You Might Be Missing!)
                        </h1>
                        <p
                            data-aos="fade-up"
                            data-aos-delay="100"
                            className="max-w-3xl mx-auto text-[#5C5C5C] text-lg"
                        >
                            Cats express love in mysterious ways. Learn to decode their subtle
                            signals and deepen your bond with your feline companion.
                        </p>
                    </div>

                    {/* Main content */}
                    <div className="py-8 lg:py-20 relative">
                        <div
                            data-aos="fade-up"
                            className="service_list_area relative bg-white rounded-2xl shadow-lg overflow-hidden"
                        >
                            <div className="services_box_left_shape01_box hidden md:block">
                                <img
                                    src={services_box_left_shape01}
                                    alt="services_box_left_shape01"
                                />
                            </div>
                            <div className="lg:flex gap-12 p-6 lg:p-10 relative z-20">
                                <div className="lg:w-5/12 mb-6 lg:mb-0">
                                    <div className="sticky top-8">
                                        <img
                                            src={Surprising_Ways_Cats_img}
                                            alt="Surprising Ways Cats Show Love"
                                            className="w-full rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 object-cover"
                                        />
                                        <div className="mt-6 p-4 bg-[#003041]/5 rounded-lg">
                                            <h4 className="font-semibold text-[#003041] mb-2 flex items-center gap-2">
                                                <FaPaw className="text-[#FD912F]" /> Did you know?
                                            </h4>
                                            <p className="text-sm text-[#5C5C5C]">
                                                Cats dedicate about 30-50% of their day to grooming.
                                                When they groom you, they're accepting you as part
                                                of their family!
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:w-7/12">
                                    <div
                                        data-aos="fade-up"
                                        className="section_title_area w-full pb-6"
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="h-1 w-10 bg-[#FD912F] rounded-full"></div>
                                            <p className="font-medium text-base lg:text-xl text-[#FD912F]">
                                                Cats
                                            </p>
                                        </div>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[36px] lg:leading-[46px] font-bold">
                                            Understanding Your Cat's Secret Love Language
                                        </h2>
                                    </div>

                                    <div className="prose prose-lg max-w-none">
                                        <p className="text-[#5C5C5C] text-base lg:text-lg font-normal pb-6 leading-relaxed">
                                            Cats have a reputation for being independent, but they
                                            love deeply—just in their own unique way. Here's how to
                                            tell when your feline friend truly adores you.
                                        </p>

                                        {/* Added more visual separation between sections */}
                                        {[
                                            {
                                                title: '1. The Slow Blink',
                                                content:
                                                    "Ever noticed your cat blinking at you lazily? That's the ultimate sign of trust and affection. Try blinking back, it's like telling them 'I love you' in cat language.",
                                            },
                                            {
                                                title: "2. Bringing You 'Gifts'",
                                                content:
                                                    "Whether it's a toy or (yikes!) a tiny creature, your cat is trying to provide for you. In their world, gifting is a big deal.",
                                            },
                                            {
                                                title: '3. Headbutts & Nuzzles',
                                                content:
                                                    "When your cat bumps their head against you, they're marking you with their scent—a way of saying,' You're mine, and I love you.'",
                                            },
                                            {
                                                title: '4. Following You (At a Distance)',
                                                content:
                                                    "Unlike dogs, cats show love subtly. If they're always in the same room as you but act like they don't care, trust us—they do.",
                                            },
                                            {
                                                title: '5. Kneading (a.k.a. Making Biscuits)',
                                                content:
                                                    'This adorable habit comes from kittenhood when they kneaded their mother for milk. If they do it on you, it means they see you as a source of comfort.',
                                            },
                                            {
                                                title: '6. Sleeping Near You',
                                                content:
                                                    'Cats are picky about their sleeping spots. If they choose to curl up next to you, they feel completely safe and connected.',
                                            },
                                        ].map((item, index) => (
                                            <div
                                                key={index}
                                                className="mb-6 p-5 border-l-4 border-[#FD912F]/60 bg-white rounded-r-lg hover:shadow-md transition-shadow duration-300"
                                                data-aos="fade-up"
                                                data-aos-delay={index * 50}
                                            >
                                                <h3 className="text-[20px] text-[#003041] font-semibold pb-3">
                                                    {item.title}
                                                </h3>
                                                <p className="text-[#5C5C5C] text-base lg:text-lg font-normal leading-relaxed">
                                                    {item.content}
                                                </p>
                                            </div>
                                        ))}

                                        <div
                                            className="mt-10 p-6 bg-[#003041]/5 rounded-xl"
                                            data-aos="fade-up"
                                        >
                                            <p className="text-[#003041] text-lg font-medium italic">
                                                "At Petjio!, we know every cat is different. That's
                                                why we offer gentle grooming, stress-free vet care,
                                                and personalized advice, so your cat can stay happy
                                                while showing you love in their own special way."
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Share section - new addition */}
                    <div className="px-4 pb-10">
                        <div
                            className="flex flex-wrap justify-between items-center gap-4 max-w-6xl mx-auto"
                            data-aos="fade-up"
                        >
                            <div className="flex items-center gap-3">
                                {/*<span className="text-[#003041] font-medium">Share this article:</span>*/}
                                {/*<div className="flex gap-2">*/}
                                {/*    {['Facebook', 'Twitter', 'Pinterest'].map((platform, i) => (*/}
                                {/*        <button*/}
                                {/*            key={i}*/}
                                {/*            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#003041]/10 hover:bg-[#FD912F]/20 transition-colors"*/}
                                {/*        >*/}
                                {/*            <span className="sr-only">{platform}</span>*/}
                                {/*            <FaPaw className="text-[#003041] text-sm" />*/}
                                {/*        </button>*/}
                                {/*    ))}*/}
                                {/*</div>*/}
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[#003041] font-medium">Tags:</span>
                                <div className="flex flex-wrap gap-2">
                                    {['Cats', 'Pet Care', 'Feline Behavior'].map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-sm bg-[#FD912F]/10 text-[#FD912F] rounded-full hover:bg-[#FD912F]/20 cursor-pointer transition-colors"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Improved blog navigation buttons */}
                    <div
                        className="flex flex-col sm:flex-row justify-center items-center px-4 py-12 max-w-6xl mx-auto gap-6"
                        data-aos="fade-up"
                    >
                        <Link
                            to="/dogs"
                            className="flex items-center gap-3 px-6 py-4 rounded-xl w-full sm:w-auto
                                      bg-gradient-to-r from-[#003041] to-[#004b67]
                                      text-white font-medium text-center justify-center
                                      border border-transparent
                                      hover:shadow-lg hover:shadow-[#003041]/20
                                      hover:translate-y-[-2px]
                                      active:translate-y-[0px]
                                      transition-all duration-300"
                        >
                            <IoIosArrowBack className="text-[#FD912F] text-xl" />
                            <span>Prev</span>
                        </Link>

                        <Link
                            to="/birds"
                            className="flex items-center gap-3 px-6 py-4 rounded-xl w-full sm:w-auto
                                      bg-gradient-to-r from-[#003041] to-[#004b67]
                                      text-white font-medium text-center justify-center
                                      border border-transparent
                                      hover:shadow-lg hover:shadow-[#003041]/20
                                      hover:translate-y-[-2px]
                                      active:translate-y-[0px]
                                      transition-all duration-300"
                        >
                            <span>Next</span>
                            <IoIosArrowForward className="text-[#FD912F] text-xl" />
                        </Link>
                    </div>
                </div>
            </div>
            {/* Service section ends here */}
        </div>
    );
};

export default Cats;
