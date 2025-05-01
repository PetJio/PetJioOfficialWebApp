import { Link } from 'react-router-dom';

import {
    AiOutlineDiscord,
    BiLogoTwitter,
    BsInstagram,
    BsTelephone,
    BsTwitterX,
    FaFacebookF,
    FaYoutube,
} from '../../assets/icons';
import { useEffect, useState } from 'react';
import {
    footerLogo,
    IoPawShar03,
    IoPawShar04,
    newsLady,
    phoneIcon,
} from '../../assets/images/images';
import { TextInput } from 'flowbite-react';

const Footer = () => {
    const [userLanguage, setUserLanguage] = useState(
        localStorage.getItem('userLanguage') || 'english'
    );

    useEffect(() => {
        const handleStorageChange = () => {
            setUserLanguage(localStorage.getItem('userLanguage') || 'english');
        };

        // Listen for the custom storage event
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);
    console.log('userLanguagefooter', userLanguage);

    return (
        <div className="footer_area px-4 lg:px-0">
            <div className="newslatter_section">
                <div className="max-w-6xl mx-auto relative">
                    <div className="IoPawShar03_box">
                        <img src={IoPawShar03} alt="IoPawShar03" />
                    </div>
                    <div className="IoPawShar04_box">
                        <img src={IoPawShar04} alt="IoPawShar04" />
                    </div>
                    <div className="newslatter_section_area">
                        <div className="lg:flex justify-between gap-4">
                            <div className="lg:w-5/12">
                                <img src={newsLady} alt="newsLady" />
                            </div>
                            <div className="lg:w-7/12">
                                <div className="lg:pt-80">
                                    <div className="px-10">
                                        <p className="text-white text-base lg:text-2xl font-medium pb-2 lg:pb-4 text-center lg:text-left pt-4 lg:pt-0">
                                            NEWSLETTER
                                        </p>
                                        <h3 className="text-[25px] leading-[30px] lg:text-[48px] lg:leading-[58px] text-white font-semibold text-center lg:text-left">
                                            Subscribe To Our Newsletter
                                        </h3>
                                        <div className="lg:flex justify-between items-center bg-white p-1 mt-6 lg:w-10/12 rounded-lg">
                                            <TextInput
                                                id="base"
                                                type="text"
                                                sizing="md"
                                                placeholder="Enter Your Email "
                                                className="news_input_field lg:w-8/12"
                                            />
                                            <button className="bg-[#FD912F] hover:bg-[#011D24] text-[17px] font-medium text-white rounded-lg px-4 py-2 w-full lg:w-auto">
                                                Subscribe Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-6xl mx-auto">
                <div className="md:flex justify-between lg:py-12">
                    <div className="w-full lg:w-4/12 text-center lg:text-left mb-8 lg:mb-0">
                        <div className="lg:flex justify-start inline-block">
                            <img src={footerLogo} alt="footerLogo" className="mb-5 w-[170px]" />
                        </div>
                        <p className="text-white text-sm font-medium pb-6">
                            Petjio! is a Pet tech platform for pet parents bringing complete Pet
                            care solution under one umbrella. Your one stop destination to transform
                            yourself becoming a responsible Pet parent.
                        </p>
                        <div className="flex items-center gap-4">
                            <img src={phoneIcon} alt="phoneIcon" />
                            <div>
                                <h3 className="text-[26px] font-semibold text-white">
                                    +91 8892088888
                                </h3>
                                <p className="font-medium text-sm text-white">
                                    Got Questions? Call us 24/7
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-6/12 lg:flex">
                        <div className="w-full lg:w-6/12 lg:pl-10 text-center lg:text-left mb-8 lg:mb-0">
                            <h3 className="text-white font-medium text-xl pb-4">Navigation</h3>
                            <ul>
                                <li>
                                    <Link
                                        to="/"
                                        className="text-sm leading-[25px] text-white font-medium pb-3 block hover:text-[#4494A8]"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/about-us"
                                        className="text-sm leading-[25px] text-white font-medium pb-3 block hover:text-[#4494A8]"
                                    >
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/services"
                                        className="text-sm leading-[25px] text-white font-medium pb-3 block hover:text-[#4494A8]"
                                    >
                                        Services
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/gallery"
                                        className="text-sm leading-[25px] text-white font-medium pb-3 block hover:text-[#4494A8]"
                                    >
                                        Gallery
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/faq"
                                        className="text-sm leading-[25px] text-white font-medium pb-3 block hover:text-[#4494A8]"
                                    >
                                        FAQs
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/privacy-policy"
                                        className="text-sm leading-[25px] text-white font-medium pb-3 block hover:text-[#4494A8]"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="w-full lg:w-6/12 lg:pl-4 text-center lg:text-left mb-8 lg:mb-0">
                            <h3 className="text-white font-medium text-[18px] pb-4">Contact Us</h3>
                            <div className="mb-4">
                                <h4 className="text-sm text-white font-medium pb-1 block">
                                    Address:
                                </h4>
                                <p className="text-xs text-white">
                                    Arch Square, EP Block, EP-Y1 Salt lake Sector- V, Bidhan Nagar,
                                    Kolkata - 700 091.
                                </p>
                            </div>
                            <div className="mb-4">
                                <h4 className="text-sm text-white font-medium pb-1 block">
                                    Email:
                                </h4>
                                <p className="text-xs text-white">register@petjio.in</p>
                            </div>
                            <div className="mt-8">
                                <ul className="flex justify-center lg:justify-start gap-5">
                                    <li>
                                        <Link
                                            to="https://www.facebook.com/people/PetJio/61571599003210/?mibextid=qi2Omg&rdid=7yQjbxSDvQIfZthJ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BfTeaPQLB%2F%3Fmibextid%3Dqi2Omg"
                                            target="_blank"
                                            className="w-[50px] h-[50px] rounded-full bg-[#012e39] hover:bg-[#3b5998] block flex justify-center items-center"
                                        >
                                            <FaFacebookF className="text-white text-xl" />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://x.com/i/flow/login?redirect_after_login=%2FPet_Jio"
                                            target="_blank"
                                            className="w-[50px] h-[50px] rounded-full bg-[#012e39] hover:bg-[#24a4f2] block flex justify-center items-center"
                                        >
                                            <BiLogoTwitter className="text-white text-xl" />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://www.instagram.com/petjio?igsh=MWZjZjFkMTAzN2NpZw%3D%3D"
                                            target="_blank"
                                            className="w-[50px] h-[50px] rounded-full bg-[#012e39] hover:bg-[#ca3bad] block flex justify-center items-center"
                                        >
                                            <BsInstagram className="text-white text-xl" />
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer bottom start here */}
            <div className="mt-2 text-center border-t border-[#373737]">
                <div className="max-w-6xl mx-auto">
                    <div className="lg:flex justify-between items-center py-5">
                        <div className="pb-1 lg:pb-0">
                            <p className="text-sm text-white font-normal">
                                Copyright © 2025 Petjio! All rights reserved.
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-white font-normal">
                                Visitors Count: <strong className="text-[#df09a7]">2,00,000</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer bottom ends here */}
        </div>
    );
};

export default Footer;
