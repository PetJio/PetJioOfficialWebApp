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
    DeliveryPartner,
    PetStore,
    Laboratory,
    news,
    news3,
    news2,
    news4,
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
import { ToastContainer, Slide } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../reducers/AuthSlice';
import Confetti from 'react-confetti';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import { featuresVideo } from '../../reducers/PdfUploadSlice';
import PetDetailsModal from '../../Modals/PetDetails.jsx';
import GroomingModal from '../../Modals/GroomingModal.jsx';
import VeterinaryModal from '../../Modals/VeterinaryModal.jsx';
import TrainingModal from '../../Modals/TrainingModal.jsx';
import BoardingModal from '../../Modals/BoardingModal.jsx';
import TransportModal from '../../Modals/TransportModal.jsx';
import ParaVetModal from '../../Modals/ParaVetModal.jsx';
import PetMart from '../../pages/Services/PetMart.jsx';
import BreederModal from '../../Modals/BreederModal.jsx';
import NGOModal from '../../Modals/NGOModal.jsx';
import DeliveryPartnerModal from '../../Modals/DeliveryPartnerModal.jsx';
import PetStoreModal from '../../Modals/PetStoreModal.jsx';

import PetJioVideo from '../../assets/video/Petjio.mp4';
import serviceUnavailableImage from '../../assets/imagesource/serviceUnavailable.png';
import SuccessModal from '../../Modals/SuccessModal';
import UserRegistrationModal from '../../Modals/UserRegisterModal.jsx';
import PetWorrierRegistrationModal from '../../Modals/PetWarrierRegistration.jsx';
import WalkingModal from '../../Modals/WalkingModal.jsx';
import SittingModal from '../../Modals/SittingModal.jsx';
import PetDiagnosticModal from '../../Modals/PetDiagnosticModal.jsx';

const Header = () => {
    const [displayVideo, setDisplayVideo] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();
    const { featuresVideoList } = useSelector((state) => state?.pdfs);
    const [videoPath, setVideoPath] = useState('');
    const nevigate = useNavigate();
    const dispatch = useDispatch();
    const [token, setToken] = useState(null);

    const [activeMenuItem, setActiveMenuItem] = useState(null);
    const toggleRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [submenuOpen, setSubmenuOpen] = useState(false); // New state for category submenu
    // const [preModal, setPreModal] = useState(false);
    const [preModalSet, setPreModalSet] = useState(() => {});
    const [isUserRegistrationModal, setIsUserRegistrationModal] = useState(false);
    const [isPetWorrierRegistrationModal, setIsPetWorrierRegistrationModal] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [isLoader, setIsLoader] = useState(false);

    const handleToggleClick = (e) => {
        e.stopPropagation();
        e.preventDefault(); // Add this to be thorough

        // If menu is already open, manually set it to false
        // Otherwise toggle as normal
        if (menuOpen) {
            setMenuOpen(false);
        } else {
            setMenuOpen(true);
        }
    };
    const handleMenuItemClick = (menuItem) => {
        if (menuItem === 'item5') {
            setSubmenuOpen((prev) => !prev);
            return;
        }
        if (toggleRef.current) {
            toggleRef.current.click();
        }
        setActiveMenuItem(menuItem);
    };

    const handleNavigation = (path) => {
        setMenuOpen(false); // Close dropdown after navigation
        navigate(path);
    };

    useEffect(() => {
        dispatch(
            featuresVideo({
                limit: 5,
                page: 1,
            })
        );
    }, []);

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
    const [openDeliveryModal, setOpenDeliveryModal] = useState(false);
    const [openPetStoreModal, setOpenPetStoreModal] = useState(false);
    const [formType, setFormType] = useState(false);

    const [openRegisterAsModal, setOpenRegisterAsModal] = useState(false);
    const [openRegisterAsServiceModal, setOpenRegisterAsServiceModal] = useState(false);
    const [openRegisterAsServiceItemModal, setOpenRegisterAsServiceItemModal] = useState(false);
    const [serviceType, setServiceType] = useState('');
    const [isOpenServiceModal, setIsOpenServiceModal] = useState(false);
    const handleLogin = () => {
        setOpenRegistrationModal(false);
        setOpenLoginModal(true);
    };

    const handleSignup = (type) => {
        setOpenRegistrationModal(true);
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

    const [isVetRegisterModal, setIsVetRegisterModal] = useState(false);
    const [isGroomingRegisterModal, setIsGroomingRegisterModal] = useState(false);
    const [isTrainingRegisterModal, setIsTrainingRegisterModal] = useState(false);
    const [isSittingRegisterModal, setIsSittingRegisterModal] = useState(false);
    const [isBoardingRegisterModal, setIsBoardingRegisterModal] = useState(false);
    const [isWalkingRegisterModal, setIsWalkingRegisterModal] = useState(false);
    const [isTransportRegisterModal, setIsTransportRegisterModal] = useState(false);
    const [isParaVetRegisterModal, setIsParaVetRegisterModal] = useState(false);
    const [isPetMartRegisterModal, setIsPetMartRegisterModal] = useState(false);
    const [isBreederRegisterModal, setIsBreederRegisterModal] = useState(false);
    const [isNGORegisterModal, setIsNGORegisterModal] = useState(false);
    const [isLaboratoryRegisterModal, setIsLaboratoryRegisterModal] = useState(false);

    const fetchAndStoreLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;

                    // Create a location object
                    const userLocation = { lat: latitude, lng: longitude };

                    // // Update state and store the location in localStorage
                    // setLocation(userLocation);
                    localStorage.setItem('userLocation', JSON.stringify(userLocation));
                    console.log('Location stored:', userLocation);
                },
                (error) => {
                    console.error('Error retrieving location:', error.message);
                }
            );
        } else {
        }
    };

    useEffect(() => {
        fetchAndStoreLocation();
    }, []);

    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            // If clicked element is the toggle button or contains the toggle button, ignore it
            if (toggleRef.current && toggleRef.current.contains(event.target)) {
                return;
            }

            // Otherwise close if clicked outside dropdown
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };

        if (menuOpen) {
            document.addEventListener('mousedown', handleOutsideClick);
        } else {
            document.removeEventListener('mousedown', handleOutsideClick);
        }

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [menuOpen]);

    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const [isNews, setIsNews] = useState(true);


    // Add this state to track the current news item
    const [currentIndex, setCurrentIndex] = useState(0);

// Add this array of news items
    const newsItems = [
        {
            type: 'image',
            content: news,
            url: 'https://economictimes.indiatimes.com/tech/startups/pet-care-startup-petjio-world-in-talks-to-raise-1-5-million-seed-funding/articleshow/120717971.cms'
        },
        {
            type: 'image',
            content: news2,
            url: 'https://startupnews.fyi/2025/04/29/pet-care-startup-petjio-world-in-talks-to-raise-1-5-million-seed-funding/'
        },
        {
            type: 'image',
            content: news3,
            url: 'https://businessreviewlive.com/petjio-world-eyes-1-5m-seed-round-to-expand-pet-care-platform/'
        },
        {
            type: 'image',
            content: news4,
            url: 'https://www.msn.com/en-in/money/news/pet-care-startup-petjio-world-in-talks-to-raise-1-5-million-seed-funding/ar-AA1DOhM7'
        }
    ];

    return (
        <>
            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Slide}
            />
            <div
                className={
                    location.pathname === '/'
                        ? 'header_section w-full lg:pb-16'
                        : 'header_section_inner_page w-full lg:pb-0'
                }
            >
                <div
                    className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                        scrollingUp ? 'bg-transparent' : 'bg-white shadow-sm'
                    }`}
                >
                    <div className="pt-3 pb-5 px-5 md:px-3 md:pt-4 flex max-w-6xl mx-auto">
                        <div className="w-full">
                            <div className="header_top flex justify-between items-center">
                                <div className="w-4/12 lg:w-auto">
                                    <div className="mr-2">
                                        <Link to="/">
                                            <img src={logo} className="my-0 w-[170px]" alt="Logo" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="menu_section pb-0">
                                    <div className="main_menu">
                                        <Navbar fluid rounded className="bg-transparent">
                                            <div className="mobile_icon md:order-2 block md:hidden relative">
                                                <button
                                                    ref={toggleRef}
                                                    className="toggle-button"
                                                    onClick={handleToggleClick}
                                                >
                                                    <GiHamburgerMenu className="text-2xl text-[#ff59d8]" />
                                                </button>
                                                {menuOpen && (
                                                    <div
                                                        ref={dropdownRef}
                                                        className="dropdown absolute right-0 mt-2 bg-white shadow-lg rounded-lg z-10 w-56 bg-white border"
                                                    >
                                                        <div className="py-2">
                                                            <div
                                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-800 font-medium"
                                                                onClick={() => {
                                                                    handleNavigation('/');
                                                                }}
                                                            >
                                                                Home
                                                            </div>
                                                            <div
                                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-800 font-medium"
                                                                onClick={() => {
                                                                    handleNavigation('/about-us');
                                                                }}
                                                            >
                                                                About Us
                                                            </div>
                                                            <div
                                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-800 font-medium"
                                                                onClick={() => {
                                                                    handleNavigation('/services');
                                                                }}
                                                            >
                                                                Services
                                                            </div>
                                                            <div
                                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-800 font-medium"
                                                                onClick={() => {
                                                                    handleNavigation('/gallery');
                                                                }}
                                                            >
                                                                Gallery
                                                            </div>
                                                            <div
                                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-800 font-medium"
                                                                onClick={() => {
                                                                    handleNavigation('/dogs');
                                                                }}
                                                            >
                                                                Blogs
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <Navbar.Collapse
                                                className={` w-80 rounded-xl border border-gray-700 md:border-0 absolute right-6 top-16 z-10 bg-white md:bg-transparent md:static px-4 pb-2 md:px-0 md:pb-0 lg:bg-transparent `}
                                            >
                                                <li>
                                                    <NavLink
                                                        className={
                                                            activeMenuItem === 'item1'
                                                                ? 'active'
                                                                : 'text-black'
                                                        }
                                                        onClick={() => handleMenuItemClick('item1')}
                                                        to="/"
                                                    >
                                                        Home
                                                    </NavLink>
                                                </li>
                                                <li>
                                                    <NavLink
                                                        className={
                                                            activeMenuItem === 'item2'
                                                                ? 'active'
                                                                : 'text-[#ececec]'
                                                        }
                                                        onClick={() => {
                                                            handleMenuItemClick('item2');
                                                        }}
                                                        active
                                                        to="/about-us"
                                                    >
                                                        About Us
                                                    </NavLink>
                                                </li>
                                                <li>
                                                    <NavLink
                                                        className={
                                                            activeMenuItem === 'item3'
                                                                ? 'active'
                                                                : 'text-black'
                                                        }
                                                        onClick={() => handleMenuItemClick('item3')}
                                                        to="/services"
                                                    >
                                                        Services
                                                    </NavLink>
                                                </li>
                                                <li>
                                                    <NavLink
                                                        className={
                                                            activeMenuItem === 'item4'
                                                                ? 'active'
                                                                : 'text-black'
                                                        }
                                                        onClick={() => handleMenuItemClick('item4')}
                                                        to="/gallery"
                                                    >
                                                        Gallery
                                                    </NavLink>
                                                </li>
                                                <li>
                                                    <NavLink
                                                        className={
                                                            activeMenuItem === 'item5'
                                                                ? 'active'
                                                                : 'text-black'
                                                        }
                                                        onClick={() => handleMenuItemClick('item5')}
                                                        to="/dogs"
                                                    >
                                                        Blogs
                                                    </NavLink>
                                                </li>
                                            </Navbar.Collapse>
                                        </Navbar>
                                    </div>
                                </div>
                                <div className="mr-0 lg:mr-0 flex items-center justify-end  mt-0 w-[170px] lg:w-auto">
                                    <div className=" lg:w-auto mr-10 lg:mr-0">
                                        <button
                                            onClick={() => handleRegisterAsModal()}
                                            className="text-white h-[34px] lg:h-[42px] bg-[#58B9D0] font-medium text-xs lg:text-base rounded-md px-2 py-0 lg:px-5 lg:py-2 hover:bg-[#333333] hover:text-white"
                                        >
                                            <div className="flex items-center">Register Now</div>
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
                                    <h2 className="text-[60px] leading-[60px] lg:text-[75px] lg:leading-[75px] font-bold font-DM-Serif-Display text-[#003041] pb-4 lg:pb-6">
                                        We Care for Your Pets Like Family
                                    </h2>
                                    <p className="text-sm lg:text-base text-[#767676] font-normal pb-4 lg:pb-8">
                                        At <strong>Petjio!</strong>, we understand that pets are
                                        more than just animals—they’re family. That’s why we offer
                                        top-notch pet care services to ensure your furry, feathered,
                                        or scaly friends receive the love and attention they
                                        deserve.
                                    </p>
                                    <div className="flex justify-start gap-2 flex-wrap">
                                        <div className="mr-0 lg:mr-0">
                                            <div className="w-full mx-auto lg:w-auto">
                                                <button
                                                    onClick={() => setDisplayVideo(true)}
                                                    className="flex items-center gap-2 shadow-lg text-white bg-[#58B9D0] font-medium text-sm sm:text-base lg:text-[18px] rounded-lg hover:bg-[#333333] hover:text-white px-4 py-2 sm:px-6 sm:py-3 lg:px-8 lg:py-3 w-auto min-w-[160px] sm:min-w-[180px] lg:min-w-[220px]"
                                                >
                                                    <div className="relative animate-pulse mr-1 sm:mr-[10px]">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
                                                            viewBox="0 0 24 24"
                                                            fill="currentColor"
                                                        >
                                                            <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM10.5 16.5L16.5 12L10.5 7.5V16.5Z" />
                                                        </svg>
                                                        <div className="absolute -inset-1 rounded-full animate-ping bg-white opacity-30"></div>
                                                    </div>
                                                    <span className="whitespace-nowrap">
                                                        Watch App Video
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                        {/*<button*/}
                                        {/*      onClick={() => setDisplayVideo(true)}*/}
                                        {/*      className="flex items-center justify-center gap-2 text-black hover:text-[#58b9d0] text-xs lg:text-[18px] font-medium  bg-white hover:bg-gray-200 shadow-lg rounded-lg w-[160px] h-[50px]"*/}
                                        {/*  >*/}
                                        {/*      <img*/}
                                        {/*          src={video_play_btn}*/}
                                        {/*          alt="video_play_btn"*/}
                                        {/*          className="w-[30px] h-[30px] object-contain pt-[5px]"*/}
                                        {/*      />*/}
                                        {/*      <span className="leading-normal">*/}
                                        {/*          Watch Video*/}
                                        {/*      </span>*/}
                                        {/*  </button>*/}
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

            {openRegistrationModal && (
                <RegisterModal
                    openRegistrationModal={openRegistrationModal}
                    setOpenRegistrationModal={setOpenRegistrationModal}
                    openLoginModal={openLoginModal}
                    setOpenLoginModal={setOpenLoginModal}
                    type={formType}
                    setOpenPetDetailsModal={setOpenPetDetailsModal}
                    setPreModalSet={
                        formType === 'USER' || formType === 'WARRIOR'
                            ? setOpenRegisterAsModal
                            : setOpenRegisterAsServiceModal
                    }
                />
            )}

            <Modal
                position="center"
                className="custom-modal"
                size="5xl"
                show={isNews}
                onClose={() => setIsNews(false)}
            >
                <Modal.Header className="border-0 absolute right-2 top-2 sm:right-3 sm:top-3 md:right-10 md:top-10 bg-white rounded-lg p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body className="p-0 sm:p-2 md:p-4">
                    <div className="mt-2 sm:mt-4 md:my-6 px-2 sm:px-4 flex justify-center items-center">
                        <div className="w-full max-w-[95vw] sm:max-w-xl md:max-w-3xl bg-white rounded-lg p-2 sm:p-4 md:p-6 lg:p-10 text-center relative">
                            {/* Left Navigation */}
                            <button
                                onClick={() => setCurrentIndex(prev => prev > 0 ? prev - 1 : newsItems.length - 1)}
                                className="absolute left-0 sm:left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-md z-10 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12"
                                aria-label="Previous item"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>

                            {/* Content */}
                            <div className="w-full mb-3 sm:mb-4 md:mb-6 px-4 sm:px-8 md:px-12">
                                {newsItems[currentIndex].type === 'image' ? (
                                    <img
                                        src={newsItems[currentIndex].content}
                                        alt={`news-${currentIndex + 1}`}
                                        className="w-full h-auto rounded-lg object-contain max-h-[60vh] sm:max-h-[70vh] md:max-h-[75vh]"
                                    />
                                ) : (
                                    <div className="aspect-video w-full">
                                        <iframe
                                            src={newsItems[currentIndex].content}
                                            className="w-full border-0 rounded-lg"
                                            style={{ height: "100%", minHeight: "300px" }}
                                            title={`News Article ${currentIndex + 1}`}
                                            sandbox="allow-same-origin allow-scripts"
                                            loading="lazy"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Read More */}
                            <button
                                onClick={() => window.open(newsItems[currentIndex].url, '_blank')}
                                className="text-white bg-[#58B9D0] font-medium text-xs sm:text-sm md:text-base rounded-md px-5 py-2.5 sm:px-6 sm:py-3 hover:bg-[#333333] hover:text-white transition-all duration-300 mt-2 mb-2"
                            >
                                Read More
                            </button>

                            {/* Close Button */}
                            <button
                                onClick={() => setIsNews(false)}
                                className="text-gray-700 border border-gray-300 bg-white font-medium text-xs sm:text-sm md:text-base rounded-md px-5 py-2.5 sm:px-6 sm:py-3 hover:bg-red-500 hover:text-white transition-all duration-300 mb-4 ml-4"
                            >
                                Close
                            </button>

                            {/* Right Navigation */}
                            <button
                                onClick={() => setCurrentIndex(prev => (prev + 1) % newsItems.length)}
                                className="absolute right-0 sm:right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-md z-10 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12"
                                aria-label="Next item"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>

                            {/* Indicator Dots */}
                            <div className="flex justify-center space-x-3 mt-2 sm:mt-4 pb-1 mb-4">
                                {newsItems.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${currentIndex === index ? 'bg-[#58B9D0]' : 'bg-gray-300'}`}
                                        aria-label={`Go to item ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>


            <Modal
                position="center"
                className="custom-modal"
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
                                                        onClick={() => {
                                                            setIsUserRegistrationModal(true);
                                                            setOpenRegisterAsModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-28 h-28 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={users_register}
                                                            alt="users_register"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsPetWorrierRegistrationModal(true);
                                                            setOpenRegisterAsModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-28 h-28 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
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
                                                        className="w-28 h-28  sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                        src={services_register}
                                                        alt="services_register"
                                                    />
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setOpenDeliveryModal(true);
                                                        setOpenRegisterAsModal(false);
                                                    }}
                                                    className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                >
                                                    <img
                                                        className="w-28 h-28 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                        src={DeliveryPartner}
                                                        alt="warrior_register"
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
                position="center"
                className="custom-modal"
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
                                                Provide Service As
                                            </h1>
                                        </div>
                                        <div className="overflow-y-auto max-h-[70vh] pr-2">
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsVetRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={VetIcon}
                                                            alt="VetIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsGroomingRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={GroomingIcon}
                                                            alt="GroomingIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsTrainingRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={TrainingIcon}
                                                            alt="TrainingIcon"
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsBoardingRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={BoardingIcon}
                                                            alt="BoardingIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsWalkingRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={WalkingIcon}
                                                            alt="WalkingIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsSittingRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={SittingIcon}
                                                            alt="SittingIcon"
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsTransportRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={TransportationIcon}
                                                            alt="TransportationIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsParaVetRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={ParaVetIcon}
                                                            alt="ParaVetIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsNGORegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={NgoIcon}
                                                            alt="NgoIcon"
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 justify-center items-center mb-3">
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsBreederRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={BreederIcon}
                                                            alt="BreederIcon"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setOpenPetStoreModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={PetmartIcon}
                                                            alt="PetStore"
                                                        />
                                                    </button>
                                                </div>
                                                <div>
                                                    <button
                                                        onClick={() => {
                                                            setIsLaboratoryRegisterModal(true);
                                                            setOpenRegisterAsServiceModal(false);
                                                        }}
                                                        className="border-2 border-[#c6c6c6] hover:border-[#df09a7] rounded-xl overflow-hidden"
                                                    >
                                                        <img
                                                            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-[150px] lg:h-[150px] object-contain"
                                                            src={Laboratory}
                                                            alt="Laboratory"
                                                        />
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

            <VeterinaryModal
                isOpen={isVetRegisterModal}
                setIsOpen={setIsVetRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />
            <GroomingModal
                isOpen={isGroomingRegisterModal}
                setIsOpen={setIsGroomingRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <TrainingModal
                isOpen={isTrainingRegisterModal}
                setIsOpen={setIsTrainingRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />
            <BoardingModal
                isOpen={isBoardingRegisterModal}
                setIsOpen={setIsBoardingRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <WalkingModal
                isOpen={isWalkingRegisterModal}
                setIsOpen={setIsWalkingRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <TransportModal
                isOpen={isTransportRegisterModal}
                setIsOpen={setIsTransportRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <SittingModal
                isOpen={isSittingRegisterModal}
                setIsOpen={setIsSittingRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <ParaVetModal
                isOpen={isParaVetRegisterModal}
                setIsOpen={setIsParaVetRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <NGOModal
                isOpen={isNGORegisterModal}
                setIsOpen={setIsNGORegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <PetDiagnosticModal
                isOpen={isLaboratoryRegisterModal}
                setIsOpen={setIsLaboratoryRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <BreederModal
                isOpen={isBreederRegisterModal}
                setIsOpen={setIsBreederRegisterModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <PetStoreModal
                isOpen={openPetStoreModal}
                setIsOpen={setOpenPetStoreModal}
                setIsOpenServiceModal={setOpenRegisterAsServiceModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            {displayVideo && (
                <video
                    className="w-full rounded-[30px] h-full absolute "
                    controls
                    autoPlay
                    ref={(videoElement) => {
                        if (videoElement) {
                            // Enter fullscreen when video starts playing
                            videoElement.addEventListener('play', () => {
                                if (videoElement.requestFullscreen) {
                                    videoElement.requestFullscreen();
                                } else if (videoElement.webkitRequestFullscreen) {
                                    /* Safari */
                                    videoElement.webkitRequestFullscreen();
                                } else if (videoElement.msRequestFullscreen) {
                                    /* IE11 */
                                    videoElement.msRequestFullscreen();
                                }
                            });

                            // Setup fullscreenchange event listener
                            const handleFullscreenChange = () => {
                                const isFullScreen =
                                    document.fullscreenElement ||
                                    document.webkitFullscreenElement ||
                                    document.mozFullScreenElement ||
                                    document.msFullscreenElement;

                                // If exited fullscreen, close the modal
                                if (!isFullScreen) {
                                    videoElement.pause(); // Stop the video
                                    setDisplayVideo(false); // Close the modal
                                }
                            };

                            // Add event listeners for different browsers
                            document.addEventListener('fullscreenchange', handleFullscreenChange);
                            document.addEventListener(
                                'webkitfullscreenchange',
                                handleFullscreenChange
                            );
                            document.addEventListener(
                                'mozfullscreenchange',
                                handleFullscreenChange
                            );
                            document.addEventListener('MSFullscreenChange', handleFullscreenChange);

                            // Cleanup event listeners when component unmounts
                            return () => {
                                document.removeEventListener(
                                    'fullscreenchange',
                                    handleFullscreenChange
                                );
                                document.removeEventListener(
                                    'webkitfullscreenchange',
                                    handleFullscreenChange
                                );
                                document.removeEventListener(
                                    'mozfullscreenchange',
                                    handleFullscreenChange
                                );
                                document.removeEventListener(
                                    'MSFullscreenChange',
                                    handleFullscreenChange
                                );
                            };
                        }
                    }}
                >
                    <source src={PetJioVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            )}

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
                                            Veterinary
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

            <UserRegistrationModal
                onBack={() => {
                    setIsUserRegistrationModal(false);
                    setOpenRegisterAsModal(true);
                }}
                openModal={isUserRegistrationModal}
                setOpenModal={setIsUserRegistrationModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            <PetWorrierRegistrationModal
                onBack={() => {
                    setIsUserRegistrationModal(false);
                    setOpenRegisterAsModal(true);
                }}
                isOpen={isPetWorrierRegistrationModal}
                setIsOpen={setIsPetWorrierRegistrationModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />
            <DeliveryPartnerModal
                onBack={() => {
                    setIsUserRegistrationModal(false);
                    setOpenRegisterAsModal(true);
                }}
                isOpen={openDeliveryModal}
                setIsOpen={setOpenDeliveryModal}
                handleSuccess={setSuccessMessage}
                setIsLoader={setIsLoader}
            />

            {successMessage && (
                <Confetti
                    width={windowSize.width}
                    height={windowSize.height} // Full screen height
                    recycle={true}
                    numberOfPieces={200}
                    gravity={0.2}
                    confettiSource={{
                        x: 0,
                        y: 0,
                        w: windowSize.width,
                        h: 50, // Top strip where confetti originates
                    }}
                    initialVelocityY={10}
                    tweenDuration={5000}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        zIndex: 1000,
                        height: '100%',
                        width: '100%', // Ensures full screen
                    }}
                    minSize={0.1}
                    maxSize={0.5}
                />
            )}
            <SuccessModal
                show={successMessage}
                onClose={() => setSuccessMessage('')}
                message={successMessage}
            />
            {isLoader && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[1080]">
                    <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
                </div>
            )}
        </>
    );
};

export default Header;
