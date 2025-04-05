import React, { useRef, useEffect, useState, Suspense } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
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
                                        src={Bird_Happy_img}
                                        alt="Bird_Happy_img"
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
                                            Birds
                                        </p>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[40px] lg:leading-[50px] font-semibold">
                                            5 Essential Tips for Keeping Your Pet Bird Happy and
                                            Healthy
                                        </h2>
                                    </div>
                                    <div>
                                        <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-4">
                                            Birds may be small, but they have big personalities and
                                            even bigger needs! Here’s how to ensure your feathered
                                            friend stays happy, healthy, and full of life.
                                        </p>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                1. Provide a Spacious Home
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Birds need room to stretch their wings, even inside
                                                a cage. Choose a large, well-ventilated cage and let
                                                them fly freely when possible.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                2. Give Them Mental Stimulation
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Bored birds can become anxious or destructive. Toys,
                                                mirrors, and even gentle music can keep their minds
                                                engaged.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                3. Maintain a Balanced Diet
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                A mix of seeds, fresh fruits, and vegetables is
                                                essential. Avoid processed foods and chocolate—they
                                                can be toxic to birds.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                4. Social Time is Important
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Birds are social creatures! Whether it’s bonding
                                                with you or another bird, they need companionship to
                                                thrive.
                                            </p>
                                        </div>
                                        <div className="mb-3">
                                            <h3 className="text-[18px] text-[#363636] font-semibold pb-2">
                                                5. Regular Health Checkups
                                            </h3>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                Birds often hide illness, so routine vet visits are
                                                crucial. Changes in feather condition, appetite, or
                                                activity levels can indicate health issues.
                                            </p>
                                            <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                                At Petjio!, we’re here to help your bird live its
                                                best life. Whether it’s expert avian vet care or
                                                advice on enrichment, we ensure your pet gets the
                                                love and care they deserve.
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

export default Birds;
