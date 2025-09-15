import React from 'react';
import {
    banner_content_top_shape01,
    IoPawSharp_iner_banner01,
    IoPawSharp_inner_banner02,
} from '../../assets/images/images';

const ServiceBanner = ({ title = 'Services', description, rightImage }) => {
    return (
        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
            <div className="max-w-6xl mx-auto relative">
                <div className="lg:flex">
                    <div
                        data-aos="fade-right"
                        data-aos-duration="2000"
                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                    >
                        <div className="banner_content_top_shape01_box_inner z-0">
                            <img src={banner_content_top_shape01} alt="banner_content_top_shape01" />
                        </div>
                        <div className="relative">
                            <div className="IoPawSharp_iner_banner01">
                                <img src={IoPawSharp_iner_banner01} alt="IoPawSharp_iner_banner01" className="" />
                            </div>
                            <div className="IoPawSharp_inner_banner02">
                                <img src={IoPawSharp_inner_banner02} alt="IoPawSharp_inner_banner02" />
                            </div>
                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold   text-[#003041] pb-2 lg:pb-6 relative z-10">
                                {title}
                            </h2>
                        </div>
                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                            {description}
                        </p>
                    </div>
                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                        <img src={rightImage} alt="banner_right_image" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceBanner;
