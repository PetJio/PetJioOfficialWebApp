import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaPaw, FaFeatherAlt } from 'react-icons/fa';
import {
    Bird_Happy_img,
    Pet_Boarding_secrices,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    Surprising_Ways_Cats_img,
    veterinary_img,
    Ways_Your_Dog_Says_img,
} from '../../assets/images/images';

const Birds = () => {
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
                                <FaFeatherAlt /> Bird Care
                            </span>
                        </div>
                        <h1
                            data-aos="fade-up"
                            className="text-[#003041] text-3xl md:text-5xl font-bold leading-tight mb-6"
                        >
                            5 Essential Tips for Keeping Your Pet Bird Happy and Healthy
                        </h1>
                        <p
                            data-aos="fade-up"
                            data-aos-delay="100"
                            className="max-w-3xl mx-auto text-[#5C5C5C] text-lg"
                        >
                            Create the perfect environment for your feathered friend with these
                            expert tips to ensure they live a vibrant, joyful life.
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
                                            src={Bird_Happy_img}
                                            alt="Happy Pet Bird"
                                            className="w-full rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 object-cover"
                                        />
                                        <div className="mt-6 p-4 bg-[#003041]/5 rounded-lg">
                                            <h4 className="font-semibold text-[#003041] mb-2 flex items-center gap-2">
                                                <FaFeatherAlt className="text-[#FD912F]" /> Did you
                                                know?
                                            </h4>
                                            <p className="text-sm text-[#5C5C5C]">
                                                Birds can recognize human faces and form strong
                                                bonds with their caretakers. Some species even
                                                remember people for years!
                                            </p>
                                        </div>

                                        <div className="mt-6 p-5 border border-[#FD912F]/20 rounded-lg bg-gradient-to-br from-[#FD912F]/5 to-transparent">
                                            <h4 className="font-semibold text-[#003041] mb-3">
                                                Signs of a healthy bird:
                                            </h4>
                                            <ul className="space-y-2 text-sm text-[#5C5C5C]">
                                                <li className="flex items-start gap-2">
                                                    <FaFeatherAlt className="text-[#FD912F] mt-1 flex-shrink-0" />
                                                    <span>Bright, clear eyes</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <FaFeatherAlt className="text-[#FD912F] mt-1 flex-shrink-0" />
                                                    <span>Clean, well-preened feathers</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <FaFeatherAlt className="text-[#FD912F] mt-1 flex-shrink-0" />
                                                    <span>Active and alert behavior</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <FaFeatherAlt className="text-[#FD912F] mt-1 flex-shrink-0" />
                                                    <span>Good appetite and normal droppings</span>
                                                </li>
                                            </ul>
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
                                                Birds
                                            </p>
                                        </div>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[36px] lg:leading-[46px] font-bold">
                                            Creating the Perfect Environment for Your Feathered
                                            Friend
                                        </h2>
                                    </div>

                                    <div className="prose prose-lg max-w-none">
                                        <p className="text-[#5C5C5C] text-base lg:text-lg font-normal pb-6 leading-relaxed">
                                            Birds may be small, but they have big personalities and
                                            even bigger needs! Here's how to ensure your feathered
                                            friend stays happy, healthy, and full of life.
                                        </p>

                                        {/* Added more visual separation between sections */}
                                        {[
                                            {
                                                title: '1. Provide a Spacious Home',
                                                content:
                                                    "Birds need room to stretch their wings, even inside a cage. Choose a large, well-ventilated cage and let them fly freely when possible in a safe, supervised environment. The width of the cage should be at least twice your bird's wingspan.",
                                                icon: '🏠',
                                            },
                                            {
                                                title: '2. Give Them Mental Stimulation',
                                                content:
                                                    'Bored birds can become anxious or destructive. Toys, puzzles, mirrors, and even gentle music can keep their minds engaged. Rotate toys regularly to maintain interest and prevent boredom.',
                                                icon: '🧩',
                                            },
                                            {
                                                title: '3. Maintain a Balanced Diet',
                                                content:
                                                    "A mix of high-quality pellets, seeds, fresh fruits, and vegetables is essential. Different species have different nutritional needs, so research what's best for your specific bird. Avoid processed foods and chocolate—they can be toxic to birds.",
                                                icon: '🥗',
                                            },
                                            {
                                                title: '4. Social Time is Important',
                                                content:
                                                    "Birds are social creatures! Whether it's bonding with you or another bird, they need companionship to thrive. Spend time talking to, training, and playing with your bird each day to maintain a strong bond.",
                                                icon: '👥',
                                            },
                                            {
                                                title: '5. Regular Health Checkups',
                                                content:
                                                    "Birds often hide illness until they're critically sick—it's an evolutionary survival mechanism. Routine vet visits with an avian specialist can catch problems early. Watch for changes in feather condition, appetite, or activity levels as they can indicate health issues.",
                                                icon: '🩺',
                                            },
                                        ].map((item, index) => (
                                            <div
                                                key={index}
                                                className="mb-6 p-5 border-l-4 border-[#FD912F]/60 bg-white rounded-r-lg hover:shadow-md transition-shadow duration-300"
                                                data-aos="fade-up"
                                                data-aos-delay={index * 50}
                                            >
                                                <h3 className="text-[20px] text-[#003041] font-semibold pb-3 flex items-center gap-2">
                                                    <span className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FD912F]/20 text-[#FD912F]">
                                                        {item.icon}
                                                    </span>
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
                                                "At Petjio!, we're here to help your bird live its
                                                best life. Whether it's expert avian vet care or
                                                advice on enrichment, we ensure your pet gets the
                                                love and care they deserve."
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
                                    {['Birds', 'Pet Care', 'Avian Health'].map((tag, i) => (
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
                            <IoIosArrowBack className="text-[#FD912F] text-xl" />
                            <span>Prev</span>
                        </Link>

                        <button
                            disabled
                            className="flex items-center gap-3 px-6 py-4 rounded-xl w-full sm:w-auto
                                       bg-gradient-to-r from-[#003041]/70 to-[#004b67]/70
                                       text-white font-medium text-center justify-center
                                       border border-transparent opacity-70 cursor-not-allowed
                                       transition-all duration-300"
                        >
                            <span>Next</span>
                            <IoIosArrowForward className="text-[#FD912F] text-xl" />
                        </button>
                    </div>
                </div>
            </div>
            {/* Service section ends here */}
        </div>
    );
};

export default Birds;
