import React, { useRef, useEffect, useState, Suspense } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
    Pet_Boarding_secrices,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    veterinary_img,
    Ways_Your_Dog_Says_img,
} from '../../assets/images/images';

const Dogs = () => {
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
                    <div className="py-12 lg:py-40 relative">
                        <div
                            data-aos="fade-up"
                            data-aos-duration="2000"
                            className="service_list_area relative"
                        >
                            <div className="services_box_left_shape01_box hidden md:block">
                                <img
                                    src={services_box_left_shape01}
                                    alt="services_box_left_shape01"
                                />
                            </div>
                            <div className="lg:flex gap-12 px-4 relative z-20">
                                <div className="lg:w-5/12 mb-4 lg:mb-0">
                                    <img
                                        src={Ways_Your_Dog_Says_img}
                                        alt="Ways_Your_Dog_Says_img"
                                        className="w-full rounded-2xl"
                                    />
                                </div>
                                <div className="lg:w-7/12">
                                    <div
                                        data-aos="fade-up"
                                        data-aos-duration="1000"
                                        className="section_title_area w-full pb-2 lg:pb-4"
                                    >
                                        <p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-1 lg:pb-3">
                                            Dogs
                                        </p>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[40px] lg:leading-[50px] font-semibold">
                                            7 Ways Your Dog Says "I Love You" Without Words
                                        </h2>
                                    </div>
                                    <div>
                                        <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-4">
                                            Dogs don’t need words to express their love—they show it
                                            in a thousand little ways every single day. As pet
                                            parents, understanding these signs can strengthen our
                                            bond with them and help us provide better care.
                                        </p>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                1. The Soft Stare{' '}
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                When your dog gazes at you with warm, relaxed eyes,
                                                it’s not just a look—it’s a love letter. Dogs
                                                release oxytocin, the "love hormone," when they make
                                                eye contact with their humans.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                2. The Tail Wag Tells a Story{' '}
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                A loose, happy wag means excitement, while a slow
                                                wag with a tilted head says, "I trust you." Pay
                                                attention to their tail—it speaks volumes!
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                3. The Lean-In{' '}
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                When your dog leans against you, it’s their way of
                                                saying, "You’re my safe space."
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                4. Following You Everywhere{' '}
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Whether you’re heading to the kitchen or the
                                                bathroom, if your pup is your shadow, it means they
                                                love being close to you.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                5. Bringing You Their Favorite Toy
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                This isn’t just playtime; it’s a sign of deep trust.
                                                Sharing their most prized possession is their way of
                                                showing affection.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                6. The Sleep Snuggles{' '}
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                If your dog chooses to sleep near you, they see you
                                                as family. In the wild, only the closest pack
                                                members sleep together.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                7. Happy Zoomies{' '}
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                If your dog bursts into playful running after seeing
                                                you, they’re simply overflowing with joy!
                                            </p>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                At Petjio!, we believe in strengthening the love
                                                between you and your pet. From training to health
                                                checkups, we ensure your dog stays happy and
                                                healthy—so they can keep showing you love every
                                                single day.
                                            </p>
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

export default Dogs;
