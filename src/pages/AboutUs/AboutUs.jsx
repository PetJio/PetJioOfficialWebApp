import React, { useRef, useEffect, useState, Suspense } from 'react';
import {
    about_img_01,
    about_left_graphic,
    about_right_graphic,
    aboutImg,
    apurbo_img,
    dipankar_dey_img,
    groupIcon,
    inner_about_right_bottom,
    IoPawShar01,
    IoPawSharp02,
    IoPawSharp_about_01,
    IoPawSharp_vission01,
    IoPawSharp_vission02,
    mission_vission_dog,
    mission_vission_img,
    mohammad_shadab_img,
    pratik_sen_img,
    ritu_img,
    satyajit_sen_img,
    suvendu_das_img,
} from '../../assets/images/images';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutUs = () => {
    useEffect(() => {
        AOS.init();
    }, []);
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
                                {/*<p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                                {/*    ABOUT US*/}
                                {/*</p>*/}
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
                                Petjio! was born out of a deep passion for animals. Dona’s love for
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
                        className={'max-w-[175px]'}
                    />
                </div>
                <div className="max-w-6xl mx-auto relative">
                    <div className="lg:flex justify-between gap-8 px-4 lg:px-0">
                        <div data-aos="fade-left" data-aos-duration="2000" className="lg:w-5/12">
                            <div className="section_title_area pb-6 text-center lg:text-left">
                                {/*<p className="font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                                {/*    VISION AND MISSION*/}
                                {/*</p>*/}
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
                                {/* <div className="customers_count bg-[#CCF6FF] w-[268px] p-4 inline-block shadow-2xl">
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
                </div> */}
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
                        {/*<p className="text-center font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                        {/*    OUR TEAM*/}
                        {/*</p>*/}
                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold text-center">
                            Meet The Pawsome Team
                        </h2>
                    </div>
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="lg:flex justify-center items-center gap-8 mb-8"
                    >
                        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
                            <div className="mb-3">
                                <img
                                    src={pratik_sen_img}
                                    alt="pratik_sen_img"
                                    className="w-full rounded-xl"
                                />
                            </div>
                            <p className="text-xl lg:text-2xl text-[#363636] font-semibold">
                                Pratik Sen
                            </p>
                            <p className="text-sm text-[#5C5C5C]">
                                A marketing and advertising specialist with 24+ years of experience
                            </p>
                        </div>
                        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
                            <div className="mb-3">
                                <img
                                    src={satyajit_sen_img}
                                    alt="satyajit_sen_img"
                                    className="w-full rounded-xl"
                                />
                            </div>
                            <p className="text-xl lg:text-2xl text-[#363636] font-semibold">
                                Satyajit Sen
                            </p>
                            <p className="text-sm text-[#5C5C5C]">
                                A strategic marketing leader, He expertises in e-commerce, search,
                                social, and more...
                            </p>
                        </div>
                        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
                            <div className="mb-3">
                                <img
                                    src={mohammad_shadab_img}
                                    alt="mohammad_shadab_img"
                                    className="w-full rounded-xl"
                                />
                            </div>
                            <p className="text-xl lg:text-2xl text-[#363636] font-semibold">
                                Mohammad Shadab
                            </p>
                            <p className="text-sm text-[#5C5C5C]">
                                He specializes in software development, cloud computing, With years
                                of experience
                            </p>
                        </div>
                    </div>
                    <div
                        data-aos="fade-up"
                        data-aos-duration="2000"
                        className="lg:flex justify-center items-center gap-8 mb-8"
                    >
                        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
                            <div className="mb-3">
                                <img
                                    src={dipankar_dey_img}
                                    alt="dipankar_dey_img"
                                    className="w-full rounded-xl"
                                />
                            </div>
                            <p className="text-xl lg:text-2xl text-[#363636] font-semibold">
                                Dipankar Dey
                            </p>
                            <p className="text-sm text-[#5C5C5C]">
                                A devoted animal rescuer, has spent over 20 years working on animal
                                rescue and welfare
                            </p>
                        </div>
                        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
                            <div className="mb-3">
                                <img
                                    src={suvendu_das_img}
                                    alt="suvendu_das_img"
                                    className="w-full rounded-xl"
                                />
                            </div>
                            <p className="text-xl lg:text-2xl text-[#363636] font-semibold">
                                Suvendu Das
                            </p>
                            <p className="text-sm text-[#5C5C5C]">
                                An expert in web development, automation, and AI, with 16+ years of
                                experience
                            </p>
                        </div>
                        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
                            <div className="mb-3">
                                <img
                                    src={apurbo_img}
                                    alt="apurbo_img"
                                    className="w-full rounded-xl"
                                />
                            </div>
                            <p className="text-xl lg:text-2xl text-[#363636] font-semibold">
                                Apurba Ruidas
                            </p>
                            <p className="text-sm text-[#5C5C5C]">
                                A versatile software developer, specializes in web, mobile, and
                                desktop applications.{' '}
                            </p>
                        </div>
                    </div>
                    <div
                        data-aos="fade-up"
                        data-aos-duration="2000"
                        className="lg:flex justify-center items-center gap-8"
                    >
                        <div className="bg-white p-4 shadow-lg rounded-xl text-center mx-auto lg:mx-0 w-8/12 lg:w-3/12 mb-4 lg:mb-0">
                            <div className="mb-3">
                                <img src={ritu_img} alt="ritu_img" className="w-full rounded-xl" />
                            </div>
                            <p className="text-xl lg:text-2xl text-[#363636] font-semibold pb-1">
                                Rituparna Paul
                            </p>
                            <p className="text-sm text-[#5C5C5C]">
                                A dedicated Paravet, specializes in animal patient care, with years
                                of experience at ADF for Abala
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Our team section ends here */}
        </div>
    );
};

export default AboutUs;
