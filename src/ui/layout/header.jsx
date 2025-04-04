import React, { useRef, useEffect, useState } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import {
    Navbar,
    Button,
    Modal,
    Label,
    TextInput,
    Select,
    MegaMenu,
    Checkbox,
} from 'flowbite-react';
import logo from '../../assets/imagesource/logo.png';
import {
    about_banner_img,
    banner_content_top_shape01,
    banner_top_shape,
    bird02,
    BoardingIcon,
    BreederIcon,
    NgoIcon,
    cat02,
    gallery_banner_pic,
    GroomingIcon,
    IoPawSharp_banner01,
    IoPawSharp_banner02,
    IoPawSharp_banner03,
    IoPawSharp_iner_banner01,
    IoPawSharp_inner_banner02,
    LoginImg,
    ParaVetIcon,
    PetmartIcon,
    service_banner_pic,
    services_register,
    SittingIcon,
    TrainingIcon,
    TransportationIcon,
    users_register,
    VetIcon,
    video_play_btn,
    videoFrame,
    WalkingIcon,
    warrior_register,
} from '../../assets/images/images';
import {
    BsTwitterX,
    FaCirclePlay,
    FaYoutube,
    FcGoogle,
    GiHamburgerMenu,
    IoArrowBackOutline,
    RxArrowRight,
} from '../../assets/icons';
import RegisterModal from '../../pages/AuthNew/ResgisterModal';
import LoginModal from '../../pages/AuthNew/LoginModal';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../reducers/AuthSlice';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import { featuresVideo } from '../../reducers/PdfUploadSlice';
import PetDetailsModal from '../../Modals/PetDetails.jsx';
import GroomingModal from '../../Modals/GroomingModal.jsx';
import VeterinaryModal from '../../Modals/VeterinaryModal.jsx';
import TrainingModal from '../../Modals/TrainingModal.js';
import BoardingModal from '../../Modals/BoardingModal.jsx';
import TransportModal from '../../Modals/TransportModal.js';
import ParaVetModal from '../../Modals/ParaVetModal.jsx';
import PetMart from '../../pages/Services/PetMart.jsx';
import BreederModal from '../../Modals/BreederModal.jsx';
import NGOModal from '../../Modals/NGOModal.js';

import PetJioVideo from '../../assets/video/Petjio.mp4';
import serviceUnavailableImage from "../../assets/imagesource/serviceUnavailable.png"

const Header = () => {
    const [displayVideo, setDisplayVideo] = useState(false);

    const location = useLocation();
    const { featuresVideoList } = useSelector((state) => state?.pdfs);
    const [videoPath, setVideoPath] = useState('');
    const nevigate = useNavigate();
    const dispatch = useDispatch();
    const [token, setToken] = useState(null);

    const [activeMenuItem, setActiveMenuItem] = useState(null);
    const toggleRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [submenuOpen, setSubmenuOpen] = useState(false); // New state for category submenu

    const handleMenuItemClick = (menuItem) => {
        if (menuItem === 'item5') {
            // For Categories, open the submenu instead of closing the main menu
            // setSubmenuOpen(true);
            setSubmenuOpen((prev) => !prev);
            return;
        }
        if (toggleRef.current) {
            toggleRef.current.click();
        }
        setActiveMenuItem(menuItem);
        setMenuOpen(false);
    };
    useEffect(() => {
        dispatch(
            featuresVideo({
                limit: 5,
                page: 1,
            })
        );
    }, []);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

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

    const [isVisible, setIsVisible] = useState(true);

    const handleToggle = () => {
        setIsVisible(!isVisible);
    };
    const naviagte = useNavigate();

    const [openLoginModal, setOpenLoginModal] = useState(false);
    const [openRegistrationModal, setOpenRegistrationModal] = useState(false);
    const [openPetDetailsModal, setOpenPetDetailsModal] = useState(false);
    const [formType, setFormType] = useState(false);

    const [openRegisterAsModal, setOpenRegisterAsModal] = useState(false);
    const [openRegisterAsServiceModal, setOpenRegisterAsServiceModal] = useState(false);
    const [openRegisterAsServiceItemModal, setOpenRegisterAsServiceItemModal] = useState(false);
    const [serviceType, setServiceType] = useState('');

    const handleLogin = () => {
        setOpenRegistrationModal(false);
        setOpenLoginModal(true);
    };

    const handleSignup = (type) => {
        setOpenLoginModal(false);
        setOpenRegistrationModal(true);
        setOpenRegisterAsModal(false);
        setFormType(type);
    };

    // const handleLoginClose = () => {
    //   setOpenLoginModal(false);
    //   nevigate("/home");
    // };
    const handleLogout = () => {
        dispatch(logout());
        nevigate('/');
        setToken(null);
    };

    useEffect(() => {
        const token = localStorage.getItem('seneriToken');
        setToken(token);
    }, [token]);

    // console.log("Token", token);

    const handleGetStart = () => {
        if (token) {
            naviagte('/home');
        } else {
            setOpenRegistrationModal(true);
        }
        setOpenRegisterAsModal(false);
    };

    const handleRegisterAsModal = () => {
        setOpenRegisterAsModal(true);
    };

    const handleRegisterAsServicesModal = () => {
        setOpenRegisterAsServiceModal(true);
        setOpenRegisterAsModal(false);
    };

    const handleRegisterAsServicesItemModal = (service) => {
        setOpenRegisterAsServiceModal(false);
        setOpenRegistrationModal(true);
        setFormType('SERVICE');
        setServiceType(service);
    };

    const handleBackServiceRegisterModal = () => {
        setOpenRegisterAsModal(true);
        setOpenRegisterAsServiceModal(false);
    };

    const baseUrl = featuresVideoList?.baseUrl;

    const [scrollingUp, setScrollingUp] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const toggleRef2 = useRef(null);

    const handleToggleClick = () => {
        setMenuOpen((prev) => !prev);
    };

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY === 0) {
                setScrollingUp(true);
            } else {
                setScrollingUp(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <>
            <ToastContainer />
            <div
                className={
                    location.pathname === '/'
                        ? 'header_section w-full lg:pb-16'
                        : 'header_section_inner_page w-full lg:pb-0'
                }
            >
                <div
                    className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollingUp ? 'bg-transparent' : 'bg-white shadow-sm'
                        }`}
                >
                    <div className="pt-3 pb-5 px-5 md:px-3 md:pt-4 flex max-w-6xl mx-auto">
                        <div className="w-full">
                            <div className="header_top flex justify-between items-center">
                                <div className="w-4/12 lg:w-auto">
                                    <div className="mr-2">
                                        <Link to="/">
                                            <img src={logo} className="my-0 w-11/12" alt="Logo" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="menu_section pb-0">
                                    <div className="main_menu">
                                        <Navbar fluid rounded className="bg-transparent">
                                            <div className="mobile_icon md:order-2 block md:hidden">
                                                <button ref={toggleRef2} className="toggle-button"  onClick={toggleMenu}>
                                                    <GiHamburgerMenu className="text-2xl text-[#ff59d8]" />
                                                </button>
                                            </div>
                                            <Navbar.Collapse
                                                // className="mobile_menu_area w-80 rounded-xl border border-gray-700 md:border-0 absolute right-6 top-16 z-10 bg-white md:bg-transparent md:static px-4 pb-2 md:px-0 md:pb-0 lg:bg-transparent"
                                                className={`mobile_menu_area w-80 rounded-xl border border-gray-700 md:border-0 absolute right-6 top-16 z-10 bg-white md:bg-transparent md:static px-4 pb-2 md:px-0 md:pb-0 lg:bg-transparent transition-transform duration-300 ${menuOpen ? 'block' : 'hidden'
                                                    }`}
                                            >
                                                <li>
                                                    <NavLink className="text-black" to="/" onClick={() => setMenuOpen(false)}>
                                                        Home
                                                    </NavLink>
                                                </li>
                                                <li>
                                                    <NavLink
                                                        className="text-[#ececec]"
                                                        to="/about-us"
                                                        onClick={() => setMenuOpen(false)} >
                                                        About Us
                                                    </NavLink>
                                                </li>
                                                <li>
                                                    <NavLink className="text-black" to="/services" onClick={() => setMenuOpen(false)}>
                                                        Services
                                                    </NavLink>
                                                </li>
                                                <li>
                                                    <NavLink className="text-black" to="/gallery" onClick={() => setMenuOpen(false)}>
                                                        Gallery
                                                    </NavLink>
                                                </li>
                                            </Navbar.Collapse>
                                        </Navbar>
                                    </div>
                                </div>
                                <div className="mr-0 lg:mr-0 flex items-center justify-end mt-[5px] lg:mt-0 w-[170px] lg:w-auto">
                                    <div className="w-full lg:w-auto mr-2 lg:mr-0">
                                        <button
                                            onClick={() => handleRegisterAsModal()}
                                            className="text-white h-[34px] lg:h-[42px] bg-[#58B9D0] font-medium text-xs lg:text-base rounded-md px-2 py-0 lg:px-5 lg:py-2 hover:bg-[#333333] hover:text-white ml-2 lg:ml-0"
                                        >
                                            <div className="flex items-center">Join Us</div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {location.pathname === '/' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-4 lg:pb-16 pt-20">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="banner_content_top_shape01_box">
                                    <img
                                        src={banner_content_top_shape01}
                                        alt="banner_content_top_shape01"
                                    />
                                </div>
                                <div
                                    data-aos="fade-right"
                                    data-aos-duration="2000"
                                    className="lg:w-5/12 lg:py-10 relative z-20"
                                >
                                    <h2 className="text-[25px] leading-[30px] lg:text-[75px] lg:leading-[75px] font-bold font-DM-Serif-Display text-[#003041] pb-4 lg:pb-6">
                                        We Care for Your Pets Like Family
                                    </h2>
                                    <p className="text-sm lg:text-base text-[#767676] font-normal pb-4 lg:pb-8">
                                        At <strong>Petjio!</strong>, we understand that pets are
                                        more than just animals—they’re family. That’s why we offer
                                        top-notch pet care services to ensure your furry, feathered,
                                        or scaly friends receive the love and attention they
                                        deserve.
                                    </p>
                                    <div className="flex justify-start lg:gap-2">
                                        <div className="mr-0 lg:mr-0">
                                            <div className="w-full mx-auto lg:w-auto">
                                                <button
                                                    onClick={() => handleRegisterAsModal()}
                                                    className="flex items-center shadow-lg text-white bg-[#58B9D0] font-medium text-xs lg:text-[18px] rounded-lg px-3 py-2 lg:px-6 lg:py-4 hover:bg-[#333333] hover:text-white"
                                                >
                                                    Get Started
                                                </button>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setDisplayVideo(true)}
                                            className="flex gap-0.5 justify-center text-black hover:text-[#58b9d0] text-sm lg:text-base font-medium"
                                        >
                                            <img
                                                src={video_play_btn}
                                                alt="video_play_btn"
                                                className="w-3/12 lg:w-4/12"
                                            />{' '}
                                            <span className="leading-[40px] lg:leading-[55px]">
                                                Watch Video
                                            </span>
                                        </button>
                                    </div>
                                </div>
                                <div className="lg:w-7/12 realtive">
                                    <div className="birdsmall_banner01">
                                        <img src={bird02} alt="bird02" className="" />
                                    </div>
                                    <div className="catsmall_banner01">
                                        <img src={cat02} alt="cat02" className="" />
                                    </div>
                                    <div className="IoPawSharp_banner01">
                                        <img
                                            src={IoPawSharp_banner01}
                                            alt="IoPawSharp_banner01"
                                            className=""
                                        />
                                    </div>
                                    <div className="IoPawSharp_banner02">
                                        <img
                                            src={IoPawSharp_banner02}
                                            alt="IoPawSharp_banner02"
                                            className=""
                                        />
                                    </div>
                                    <div className="IoPawSharp_banner03">
                                        <img
                                            src={IoPawSharp_banner03}
                                            alt="IoPawSharp_banner03"
                                            className=""
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/about-us' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                About Us
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            Welcome to <strong>Petjio!</strong>, the ideal pet care
                                            world that combines love, technology, and convenience.
                                            We are more than just another pet service; we are a
                                            comprehensive, one-stop shop for all your pet's needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={about_banner_img} alt="about_banner_img" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/services' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/gallery' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Gallery
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we celebrate the joy of pet
                                            parenting through moments captured with love. Explore
                                            our gallery to see happy pets, satisfied pet parents,
                                            and the exceptional care we provide. From adorable
                                            snapshots to heartwarming stories, experience the
                                            Petjio! difference in every frame!
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={gallery_banner_pic} alt="gallery_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/faq' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                FAQ
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we celebrate the joy of pet
                                            parenting through moments captured with love. Explore
                                            our gallery to see happy pets, satisfied pet parents,
                                            and the exceptional care we provide. From adorable
                                            snapshots to heartwarming stories, experience the
                                            Petjio! difference in every frame!
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={gallery_banner_pic} alt="gallery_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-veterinary' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-training' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-grooming' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-walking' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-sitting' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-boarding' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-paravet' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-transportation' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-petmart' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/service-petbreeder' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Services
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/privacy-policy' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Privacy Policy
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we value your trust and are
                                            committed to protecting your privacy. This Privacy
                                            Policy outlines how we collect, use, and safeguard your
                                            information when you interact with our website,
                                            services, and community.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/register-service-provider' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Register as a Service Provider
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            Join <strong>Petjio!</strong> as a trusted service
                                            provider and connect with pet parents who need your
                                            expertise. Whether you're a groomer, trainer,
                                            veterinarian, or pet sitter, our platform helps you
                                            reach a wider audience and grow your business. Register
                                            today and become a part of a community that prioritizes
                                            pet care and happiness!
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={gallery_banner_pic} alt="gallery_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/dogs' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Blogs
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/cats' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Blogs
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : location.pathname === '/birds' ? (
                    <>
                        <div className="banner_content px-5 lg:px-0 pb-0 lg:pb-0 pt-28">
                            <div className="max-w-6xl mx-auto relative">
                                <div className="lg:flex">
                                    <div
                                        data-aos="fade-right"
                                        data-aos-duration="2000"
                                        className="w-full lg:w-5/12 lg:py-28 relative z-20"
                                    >
                                        <div className="banner_content_top_shape01_box_inner z-0">
                                            <img
                                                src={banner_content_top_shape01}
                                                alt="banner_content_top_shape01"
                                            />
                                        </div>
                                        <div className="relative">
                                            <div className="IoPawSharp_iner_banner01">
                                                <img
                                                    src={IoPawSharp_iner_banner01}
                                                    alt="IoPawSharp_iner_banner01"
                                                    className=""
                                                />
                                            </div>
                                            <div className="IoPawSharp_inner_banner02">
                                                <img
                                                    src={IoPawSharp_inner_banner02}
                                                    alt="IoPawSharp_inner_banner02"
                                                />
                                            </div>
                                            <h2 className="text-[25px] leading-[30px] lg:text-[68px] lg:leading-[68px] font-bold font-DM-Serif-Display text-[#003041] pb-2 lg:pb-6 relative z-10">
                                                Blogs
                                            </h2>
                                        </div>
                                        <p className="text-sm lg:text-base text-[#767676] font-normal pb-0 lg:pb-8">
                                            At <strong>Petjio!</strong>, we make pet ownership
                                            effortless and enjoyable by bringing all essential pet
                                            care services to one digital platform. Whether you're a
                                            first-time pet parent or an experienced one, we’ve got
                                            you covered with reliable, top-quality solutions
                                            tailored to your pet’s needs.
                                        </p>
                                    </div>
                                    <div className="w-8/12 mx-auto lg:w-7/12 flex justify-end">
                                        <img src={service_banner_pic} alt="service_banner_pic" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    'Other Page'
                )}
            </div>
            {openLoginModal && (
                <LoginModal
                    openLoginModal={openLoginModal}
                    setOpenLoginModal={setOpenLoginModal}
                    setOpenRegistrationModal={setOpenRegistrationModal}
                    openRegistrationModal={openRegistrationModal}
                />
            )}
            {/* Login Start here */}
            {/* Registration Start here */}

            {openRegistrationModal && (
                <RegisterModal
                    openRegistrationModal={openRegistrationModal}
                    setOpenRegistrationModal={setOpenRegistrationModal}
                    openLoginModal={openLoginModal}
                    setOpenLoginModal={setOpenLoginModal}
                    type={formType}
                    setOpenPetDetailsModal={setOpenPetDetailsModal}
                />
            )}

            {/*<Modal*/}
            {/*    size="5xl"*/}
            {/*    show={openRegisterAsModal || true}*/}
            {/*    onClose={() => setOpenRegisterAsModal(false)}*/}
            {/*>*/}
            {/*    <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">*/}
            {/*        &nbsp;*/}
            {/*    </Modal.Header>*/}
            {/*    <Modal.Body>*/}
            {/*        <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">*/}
            {/*            <div className="w-full my-0 mx-auto">*/}
            {/*                <div className="lg:flex py-8 lg:py-0">*/}
            {/*                    <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">*/}
            {/*                        <div className="w-full lg:w-full">*/}
            {/*                            <img*/}
            {/*                                className={'w-[100px]'}*/}
            {/*                                alt={'ServiceUnavailableImage'}*/}
            {/*                                src={serviceUnavailableImage}*/}
            {/*                            />*/}
            {/*                            <p>Service is currently unavailable.</p>*/}
            {/*                            <p>We will be coming soon.</p>*/}
            {/*                        </div>*/}
            {/*                    </div>*/}
            {/*                    <div className="w-6/12 bg-cover hidden lg:block">*/}
            {/*                        <img src={LoginImg} alt="LoginImg" />*/}
            {/*                    </div>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </Modal.Body>*/}
            {/*</Modal>*/}

            {/* Registration Start here */}
            {/* Registration as Modal Start here */}
            <Modal
                size="5xl"
                show={openRegisterAsModal}
                onClose={() => setOpenRegisterAsModal(false)}
            >
                <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">
                        <div className="w-full my-0 mx-auto">
                            <div className="lg:flex py-8 lg:py-0">
                                <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                    <div className="w-full lg:w-full">
                                        <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-6">
                                            Register As
                                        </h1>
                                        <div>
                                            <div className="flex gap-8 justify-center items-center mb-5">
                                                <div>
                                                    <button
                                                        onClick={() => handleSignup('USER')}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            src={users_register}
                                                            alt="users_register"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => handleSignup('WARRIOR')}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            src={warrior_register}
                                                            alt="warrior_register"
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex gap-8 justify-center items-center mb-5">
                                                <button
                                                    onClick={() => handleRegisterAsServicesModal()}
                                                    className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                >
                                                    <img
                                                        src={services_register}
                                                        alt="services_register"
                                                    />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-6/12 bg-cover hidden lg:block">
                                    <img src={LoginImg} alt="LoginImg" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            {/* Registration as Modal Ends here */}

            {/* Registration as Service Modal Start here */}
            <Modal
                size="5xl"
                show={openRegisterAsServiceModal}
                onClose={() => setOpenRegisterAsServiceModal(false)}
            >
                <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">
                        <div className="w-full my-0 mx-auto">
                            <div className="lg:flex py-8 lg:py-0">
                                <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                    <div className="w-full lg:w-full">
                                        <div className="relative">
                                            <div className="absolute left-0 top-2">
                                                <button
                                                    onClick={handleBackServiceRegisterModal}
                                                    className="text-[#ff59d8] text-2xl bg-white hover:bg-black rounded-full p-1"
                                                >
                                                    <IoArrowBackOutline />
                                                </button>
                                            </div>
                                            <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-12">
                                                Register As
                                            </h1>
                                        </div>
                                        <div>
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal('VET')
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img src={VetIcon} alt="VetIcon" />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'GROOMING'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            src={GroomingIcon}
                                                            alt="GroomingIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'TRAINING'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            src={TrainingIcon}
                                                            alt="TrainingIcon"
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'BOARDING'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            src={BoardingIcon}
                                                            alt="BoardingIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'WALKING'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img src={WalkingIcon} alt="WalkingIcon" />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'SITTING'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img src={SittingIcon} alt="SittingIcon" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'TRANSPORT'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            src={TransportationIcon}
                                                            alt="TransportationIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'PARAVET'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img src={ParaVetIcon} alt="ParaVetIcon" />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal('NGO')
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img src={NgoIcon} alt="NgoIcon" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div className="w-[128px]">
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'BREEDER'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img src={BreederIcon} alt="BreederIcon" />
                                                    </button>
                                                </div>
                                                <div className="w-[128px]">
                                                    <button
                                                        onClick={() =>
                                                            handleRegisterAsServicesItemModal(
                                                                'PETMART'
                                                            )
                                                        }
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img src={PetmartIcon} alt="PetmartIcon" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-6/12 bg-cover hidden lg:block">
                                    <img src={LoginImg} alt="LoginImg" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>

            <PetDetailsModal isOpen={openPetDetailsModal} setIsOpen={setOpenPetDetailsModal} />

            <GroomingModal
                isOpen={serviceType === 'GROOMING' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />
            <VeterinaryModal
                isOpen={serviceType === 'VET' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />
            <TrainingModal
                isOpen={serviceType === 'TRAINING' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />
            <BoardingModal
                isOpen={serviceType === 'BOARDING' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />
            <TransportModal
                isOpen={serviceType === 'TRANSPORT' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />
            <ParaVetModal
                isOpen={serviceType === 'PARAVET' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />
            {/* <PetMart
                isOpen={serviceType === 'PETMART' && !openRegistrationModal}
                setIsOpen={setServiceType}
            /> */}
            <BreederModal
                isOpen={serviceType === 'BREEDER' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />
            <NGOModal
                isOpen={serviceType === 'NGO' && !openRegistrationModal}
                setIsOpen={setServiceType}
            />

            <Modal size="2xl" show={displayVideo} onClose={() => setDisplayVideo(false)}>
                <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <div className="w-full lg:w-full">
                        <h1 className="text-center font-medium text-xl lg:text-[25px] leading-[45px] text-black pb-4 lg:pb-6">
                            Our App's Demo Video
                        </h1>
                        <div className="flex justify-center">
                            <video
                                className="w-full max-w-[267px] rounded-[30px]"
                                controls
                                autoPlay
                            >
                                <source src={PetJioVideo} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>

            <Modal
                size="5xl"
                show={openRegisterAsServiceItemModal}
                onClose={() => setOpenRegisterAsServiceItemModal(false)}
            >
                <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">
                        <div className="w-full my-0 mx-auto">
                            <div className="lg:flex py-8 lg:py-0">
                                <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                    <div className="w-full lg:w-full">
                                        <h1 className="text-center font-medium text-xl lg:text-[25px] leading-[45px] text-black pb-4 lg:pb-6">
                                            Register As Veterinary
                                        </h1>
                                        <div>
                                            <p className="text-center">
                                                Form copy from normal registration
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-6/12 bg-cover hidden lg:block">
                                    <img src={LoginImg} alt="LoginImg" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
            {/* Registration as Service Item Modal Ends here */}
        </>
    );
};

export default Header;
