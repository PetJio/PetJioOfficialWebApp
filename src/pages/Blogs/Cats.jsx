import React, { useRef, useEffect, useState, Suspense } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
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
                                        src={Surprising_Ways_Cats_img}
                                        alt="Surprising_Ways_Cats_img"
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
                                            Cats
                                        </p>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[40px] lg:leading-[50px] font-semibold">
                                            6 Surprising Ways Cats Show Love (That You Might Be
                                            Missing!)
                                        </h2>
                                    </div>
                                    <div>
                                        <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-4">
                                            Cats have a reputation for being independent, but they
                                            love deeply—just in their own unique way. Here’s how to
                                            tell when your feline friend truly adores you.
                                        </p>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                1. The Slow Blink
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Ever noticed your cat blinking at you lazily? That’s
                                                the ultimate sign of trust and affection. Try
                                                blinking back, it’s like telling them "I love you"
                                                in cat language.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                2. Bringing You "Gifts"
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Whether it’s a toy or (yikes!) a tiny creature, your
                                                cat is trying to provide for you. In their world,
                                                gifting is a big deal.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                3. Headbutts & Nuzzles
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                When your cat bumps their head against you, they’re
                                                marking you with their scent—a way of saying,
                                                "You’re mine, and I love you."
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                4. Following You (At a Distance)
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Unlike dogs, cats show love subtly. If they’re
                                                always in the same room as you but act like they
                                                don’t care, trust us—they do.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                5. Kneading (a.k.a. Making Biscuits)
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                This adorable habit comes from kittenhood when they
                                                kneaded their mother for milk. If they do it on you,
                                                it means they see you as a source of comfort.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                6. Sleeping Near You
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Cats are picky about their sleeping spots. If they
                                                choose to curl up next to you, they feel completely
                                                safe and connected.
                                            </p>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                At Petjio!, we know every cat is different. That’s
                                                why we offer gentle grooming, stress-free vet care,
                                                and personalized advice, so your cat can stay happy
                                                while showing you love in their own special way.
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

export default Cats;
