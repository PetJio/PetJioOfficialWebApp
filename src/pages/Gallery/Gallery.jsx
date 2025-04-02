import React, { useRef, useEffect, useState, Suspense } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import {
    gal01,
    gal02,
    gal03,
    gal04,
    gal05,
    gal06,
    gal07,
    gal08,
    gal09,
    gallery_left,
    gallery_right,
    G1,
    G2,
    G3,
    G4,
    G5,
    G6,
    G7,
    G8,
    G9,
    G10,
    G11,
} from '../../assets/images/images';

const Gallery = () => {
    useEffect(() => {
        AOS.init();
    }, []);
    return (
        <div>
            <div className="max-w-6xl mx-auto">
                <div className="py-12 lg:py-24 relative">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="section_title_area w-full lg:w-7/12 mx-auto pb-4 lg:pb-12"
                    >
                        {/*<p className="text-center font-medium text-base lg:text-2xl text-[#FD912F] pb-3">*/}
                        {/*    GALLERY*/}
                        {/*</p>*/}
                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[48px] lg:leading-[58px] font-semibold text-center">
                            Our Photos Gallery
                        </h2>
                    </div>
                    <div className="gallery_section">
                        <div className="gallery_section_box_left">
                            <img src={gallery_left} alt="gallery_left" />
                        </div>
                        <div className="gallery_section_box_right">
                            <img src={gallery_right} alt="gallery_right" />
                        </div>
                        <Tabs>
                            <TabList>
                                <Tab>All</Tab>
                                <Tab>Grooming</Tab>
                                <Tab>Walking</Tab>
                                <Tab>Sitting</Tab>
                                <Tab>Training</Tab>
                                <Tab>Veterinary</Tab>
                            </TabList>

                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">

                                        <div>
                                            <img
                                                src={G1}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G2}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G3}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G4}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G6}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G7}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G9}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G10}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G11}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal01}
                                                alt="gal01"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal02}
                                                alt="gal02"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal03}
                                                alt="gal03"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal04}
                                                alt="gal04"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal05}
                                                alt="gal05"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal06}
                                                alt="gal06"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal07}
                                                alt="gal07"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal08}
                                                alt="gal08"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal09}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img
                                                src={G1}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G2}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G3}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G4}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G6}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G7}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G9}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G10}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G11}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal01}
                                                alt="gal01"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal02}
                                                alt="gal02"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal03}
                                                alt="gal03"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal04}
                                                alt="gal04"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal05}
                                                alt="gal05"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal06}
                                                alt="gal06"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal07}
                                                alt="gal07"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal08}
                                                alt="gal08"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal09}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img
                                                src={G1}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G2}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G3}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G4}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G6}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G7}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G9}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G10}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G11}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal01}
                                                alt="gal01"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal02}
                                                alt="gal02"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal03}
                                                alt="gal03"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal04}
                                                alt="gal04"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal05}
                                                alt="gal05"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal06}
                                                alt="gal06"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal07}
                                                alt="gal07"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal08}
                                                alt="gal08"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal09}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img
                                                src={G1}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G2}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G3}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G4}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G6}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G7}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G9}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G10}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G11}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal01}
                                                alt="gal01"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal02}
                                                alt="gal02"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal03}
                                                alt="gal03"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal04}
                                                alt="gal04"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal05}
                                                alt="gal05"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal06}
                                                alt="gal06"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal07}
                                                alt="gal07"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal08}
                                                alt="gal08"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal09}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img
                                                src={G1}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G2}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G3}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G4}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G6}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G7}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G9}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G10}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G11}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal01}
                                                alt="gal01"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal02}
                                                alt="gal02"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal03}
                                                alt="gal03"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal04}
                                                alt="gal04"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal05}
                                                alt="gal05"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal06}
                                                alt="gal06"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal07}
                                                alt="gal07"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal08}
                                                alt="gal08"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal09}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <div className="py-5">
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div>
                                            <img
                                                src={G1}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G2}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G3}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G4}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G5}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G6}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G7}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        {/*<div>*/}
                                        {/*    <img*/}
                                        {/*        src={G8}*/}
                                        {/*        alt="gal09"*/}
                                        {/*        className="rounded-s-2xl"*/}
                                        {/*    />*/}
                                        {/*</div>*/}
                                        <div>
                                            <img
                                                src={G9}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G10}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={G11}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal01}
                                                alt="gal01"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal02}
                                                alt="gal02"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal03}
                                                alt="gal03"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal04}
                                                alt="gal04"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal05}
                                                alt="gal05"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal06}
                                                alt="gal06"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal07}
                                                alt="gal07"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal08}
                                                alt="gal08"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                        <div>
                                            <img
                                                src={gal09}
                                                alt="gal09"
                                                className="rounded-2xl"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Gallery;
