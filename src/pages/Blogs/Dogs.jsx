import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import {
    Pet_Boarding_secrices,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    veterinary_img,
    Ways_Your_Dog_Says_img,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaPaw } from 'react-icons/fa';

const Dogs = () => {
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
                                <FaPaw /> Dog Behavior
                            </span>
                        </div>
                        <h1
                            data-aos="fade-up"
                            className="text-[#003041] text-3xl md:text-5xl font-bold leading-tight mb-6"
                        >
                            7 Ways Your Dog Says "I Love You" Without Words
                        </h1>
                        <p
                            data-aos="fade-up"
                            data-aos-delay="100"
                            className="max-w-3xl mx-auto text-[#5C5C5C] text-lg"
                        >
                            Understanding your dog's body language can strengthen your bond and help
                            you become a better pet parent. Let's decode their love language!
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
                                            src={Ways_Your_Dog_Says_img}
                                            alt="Ways Your Dog Shows Love"
                                            className="w-full rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 object-cover"
                                        />
                                        <div className="mt-6 p-4 bg-[#003041]/5 rounded-lg">
                                            <h4 className="font-semibold text-[#003041] mb-2 flex items-center gap-2">
                                                <FaPaw className="text-[#FD912F]" /> Did you know?
                                            </h4>
                                            <p className="text-sm text-[#5C5C5C]">
                                                Dogs release the same "love hormone" (oxytocin) when
                                                they look at you that humans do when gazing at
                                                someone they love.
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
                                                Dogs
                                            </p>
                                        </div>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[36px] lg:leading-[46px] font-bold">
                                            Understanding Your Dog's Love Language
                                        </h2>
                                    </div>

                                    <div className="prose prose-lg max-w-none">
                                        <p className="text-[#5C5C5C] text-base lg:text-lg font-normal pb-6 leading-relaxed">
                                            Dogs don't need words to express their love—they show it
                                            in a thousand little ways every single day. As pet
                                            parents, understanding these signs can strengthen our
                                            bond with them and help us provide better care.
                                        </p>

                                        {/* Added more visual separation between sections */}
                                        {[
                                            {
                                                title: '1. The Soft Stare',
                                                content:
                                                    "When your dog gazes at you with warm, relaxed eyes, it's not just a look—it's a love letter. Dogs release oxytocin, the 'love hormone,' when they make eye contact with their humans.",
                                            },
                                            {
                                                title: '2. The Tail Wag Tells a Story',
                                                content:
                                                    "A loose, happy wag means excitement, while a slow wag with a tilted head says, 'I trust you'. Pay attention to their tail—it speaks volumes!",
                                            },
                                            {
                                                title: '3. The Lean-In',
                                                content:
                                                    "When your dog leans against you, it's their way of saying, 'You're my safe space.'",
                                            },
                                            {
                                                title: '4. Following You Everywhere',
                                                content:
                                                    "Whether you're heading to the kitchen or the bathroom, if your pup is your shadow, it means they love being close to you.",
                                            },
                                            {
                                                title: '5. Bringing You Their Favorite Toy',
                                                content:
                                                    "This isn't just playtime; it's a sign of deep trust. Sharing their most prized possession is their way of showing affection.",
                                            },
                                            {
                                                title: '6. The Sleep Snuggles',
                                                content:
                                                    'If your dog chooses to sleep near you, they see you as family. In the wild, only the closest pack members sleep together.',
                                            },
                                            {
                                                title: '7. Happy Zoomies',
                                                content:
                                                    "If your dog bursts into playful running after seeing you, they're simply overflowing with joy!",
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
                                                "At Petjio!, we believe in strengthening the love
                                                between you and your pet. From training to health
                                                checkups, we ensure your dog stays happy and
                                                healthy—so they can keep showing you love every
                                                single day."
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
                            <div className="flex items-center gap-3"></div>
                            <div className="flex items-center gap-2">
                                <span className="text-[#003041] font-medium">Tags:</span>
                                <div className="flex flex-wrap gap-2">
                                    {['Dogs', 'Pet Care', 'Behavior'].map((tag, i) => (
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
                        <button
                            disabled
                            className="flex items-center gap-3 px-6 py-4 rounded-xl w-full sm:w-auto
                                       bg-gradient-to-r from-[#003041]/70 to-[#004b67]/70
                                       text-white font-medium text-center justify-center
                                       border border-transparent opacity-70 cursor-not-allowed
                                       transition-all duration-300"
                        >
                            <IoIosArrowBack className="text-[#FD912F] text-xl" />
                            <span>Prev</span>
                        </button>

                        <Link
                            to="/cats"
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

export default Dogs;
