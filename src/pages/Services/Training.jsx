import React, { useRef, useEffect, useState, Suspense } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    trainingService,
    veterinary_img,
} from '../../assets/images/images';

const Training = () => {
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
                            <div className="lg:flex px-4 relative z-20">
                                <div className="lg:w-5/12 mb-4 lg:mb-0">
                                    <img
                                        src={trainingService}
                                        alt="trainingService"
                                        className="rounded-xl"
                                    />
                                </div>
                                <div className="lg:w-7/12">
                                    <div
                                        data-aos="fade-up"
                                        data-aos-duration="1000"
                                        className="section_title_area w-7/12 pb-2 lg:pb-4"
                                    >
                                        <p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-1 lg:pb-3">
                                            OUR SERVICES
                                        </p>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold">
                                            Training
                                        </h2>
                                    </div>
                                    <div>
                                        <p className="text-[#5C5C5C] text-sm lg:text-base font-normal pb-2">
                                            Every "sit" and "stay" is a step toward understanding.
                                            We help strengthen the bond between you and your pet
                                            through gentle, reward-based training.
                                        </p>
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

export default Training;
