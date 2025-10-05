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
    WalkingIcon,
    warrior_register,
} from '../../assets/images/images.jsx';
import {
    BsTwitterX,
    FaCirclePlay,
    FaYoutube,
    FcGoogle,
    GiHamburgerMenu,
    IoArrowBackOutline,
    RxArrowRight,
} from '../../assets/icons';
import Logo from './Logo.jsx';
import MainMenu from './MainMenu.jsx';
import HeaderActions from './HeaderActions.jsx';
import Banner from './Banner.jsx';
import PageBanner from './PageBanner.jsx';
import RegisterModal from '../../pages/AuthNew/ResgisterModal.jsx';
import LoginModal from '../../pages/AuthNew/LoginModal.jsx';
import RegisterModals from './RegisterModals.jsx';
import PetWarriorModal from '../../Modals/PetWarriorModal.jsx';
import ServiceProviderModal from '../../Modals/ServiceProviderModal.jsx';
import DeliveryPartnerModal from '../../Modals/DeliveryPartnerModal.jsx';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../reducers/AuthSlice';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import ModalsManager from './ModalsManager.jsx';
import VideoModal from './VideoModal.jsx';
import NewsModal from '../NewsModal/NewsModal.jsx';

import serviceUnavailableImage from "../../assets/imagesource/serviceUnavailable.png"

const Header = () => {
    const [displayVideo, setDisplayVideo] = useState(false);
    const [showNewsModal, setShowNewsModal] = useState(false);

    const location = useLocation();
    const [videoPath, setVideoPath] = useState('');
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [token, setToken] = useState(null);
    const [userLanguage, setUserLanguage] = useState(
        localStorage.getItem('userLanguage') || 'english'
    );

    const [activeMenuItem, setActiveMenuItem] = useState(null);
    const toggleRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [submenuOpen, setSubmenuOpen] = useState(false); // New state for category submenu

    const handleToggleClick = () => {
        setMenuOpen((prev) => !prev);
    };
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
        const handleStorageChange = () => {
            setUserLanguage(localStorage.getItem('userLanguage') || 'english');
        };

        // Listen for the custom storage event
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    // Show news modal on initial load (only once per session)
    useEffect(() => {
        const hasSeenNews = sessionStorage.getItem('hasSeenNewsModal');
        if (!hasSeenNews && location.pathname === '/') {
            const timer = setTimeout(() => {
                setShowNewsModal(true);
                sessionStorage.setItem('hasSeenNewsModal', 'true');
            }, 2000); // Show after 2 seconds

            return () => clearTimeout(timer);
        }
    }, [location.pathname]);

    const [isVisible, setIsVisible] = useState(true);

    const handleToggle = () => {
        setIsVisible(!isVisible);
    };
    // removed duplicate useNavigate, use `navigate`

    const [openLoginModal, setOpenLoginModal] = useState(false);
    const [openRegistrationModal, setOpenRegistrationModal] = useState(false);
    const [openPetDetailsModal, setOpenPetDetailsModal] = useState(false);
    const [formType, setFormType] = useState(false);

    const [openRegisterAsModal, setOpenRegisterAsModal] = useState(false);
    const [openRegisterAsServiceModal, setOpenRegisterAsServiceModal] = useState(false);
    const [openRegisterAsServiceItemModal, setOpenRegisterAsServiceItemModal] = useState(false);
    const [openPetWarriorModal, setOpenPetWarriorModal] = useState(false);
    const [openServiceProviderModal, setOpenServiceProviderModal] = useState(false);
    const [openDeliveryPartnerModal, setOpenDeliveryPartnerModal] = useState(false);
    const [serviceType, setServiceType] = useState('');

    const handleLogin = () => {
        setOpenRegistrationModal(false);
        setOpenLoginModal(true);
    };

    const handleSignup = (type) => {
        setOpenLoginModal(false);
        setOpenRegisterAsModal(false);
        
        if (type === 'WARRIOR') {
            // Open the dedicated Pet Warrior modal
            setOpenPetWarriorModal(true);
        } else if (type === 'DELIVERY_PARTNER') {
            // Open the dedicated Delivery Partner modal
            setOpenDeliveryPartnerModal(true);
        } else {
            // Open the generic registration modal for other types
            setOpenRegistrationModal(true);
            setFormType(type);
        }
    };

    // const handleLoginClose = () => {
    //   setOpenLoginModal(false);
    //   nevigate("/home");
    // };
    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
        setToken(null);
    };

    useEffect(() => {
        const token = localStorage.getItem('seneriToken');
        setToken(token);
    }, [token]);

    // console.log("Token", token);

    const handleGetStart = () => {
        if (token) {
            navigate('/home');
        } else {
            setOpenRegistrationModal(true);
        }
        setOpenRegisterAsModal(false);
    };

    const handleRegisterAsModal = () => {
        setOpenRegisterAsModal(true);
    };

    const handleRegisterAsServicesModal = () => {
        setOpenServiceProviderModal(true);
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
                    className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                        scrollingUp ? 'bg-transparent backdrop-blur-sm' : 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100/50'
                    }`}
                >
                    <div className="pt-3 pb-5 px-5 md:px-3 md:pt-4 flex max-w-6xl mx-auto">
                        <div className="w-full">
                            <div className="header_top flex justify-between items-center">
                                <div className="w-4/12 lg:w-auto">
                                    <Link to="/" className="transform hover:scale-105 transition-transform duration-300">
                                        <Logo src={logo} width={'200px'} noLink={true} />
                                    </Link>
                                </div>
                                <div className="menu_section pb-0">
                                    <div className="main_menu">
                                        <MainMenu />
                                    </div>
                                </div>
                                <HeaderActions onJoin={handleRegisterAsModal} />
                            </div>
                        </div>
                    </div>
                </div>
                {(() => {
                    const path = location.pathname;
                    // Home banner
                    if (path === '/') {
                        return (
                            <Banner
                                bannerShapes={{ topShape: banner_content_top_shape01 }}
                                onGetStarted={handleRegisterAsModal}
                                onWatchVideo={() => setDisplayVideo(true)}
                                videoBtnSrc={video_play_btn}
                                images={{ bird: bird02, cat: cat02, paw1: IoPawSharp_banner01, paw2: IoPawSharp_banner02, paw3: IoPawSharp_banner03 }}
                            />
                        );
                    }

                    // Simple page banners
                    const pageBannerMap = {
                        '/about-us': { title: 'About Us', description: "Welcome to Petjio!, the ideal pet care world that combines love, technology, and convenience. We are more than just another pet service; we are a comprehensive, one-stop shop for all your pet's needs.", rightImage: about_banner_img },
                        '/services': { title: 'Services', description: "At Petjio!, we make pet ownership effortless and enjoyable by bringing all essential pet care services to one digital platform. Whether you're a first-time pet parent or an experienced one, we've got you covered with reliable, top-quality solutions tailored to your pet's needs.", rightImage: service_banner_pic },
                        '/gallery': { title: 'Gallery', description: "At Petjio!, we celebrate the joy of pet parenting through moments captured with love. Explore our gallery to see happy pets, satisfied pet parents, and the exceptional care we provide.", rightImage: gallery_banner_pic },
                        '/contact-us': { title: 'Contact Us', description: "We'd love to hear from you! Whether you have questions, feedback, or need assistance, our team is here to help. Get in touch with Petjio! and let us know how we can make your pet care experience even better.", rightImage: service_banner_pic },
                        '/faq': { title: 'FAQ', description: "At Petjio!, we celebrate the joy of pet parenting through moments captured with love. Explore our gallery to see happy pets, satisfied pet parents, and the exceptional care we provide.", rightImage: gallery_banner_pic },
                        '/privacy-policy': { title: 'Privacy Policy', description: "At Petjio!, we value your trust and are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard your information when you interact with our website, services, and community.", rightImage: service_banner_pic },
                        '/register-service-provider': { title: 'Register as a Service Provider', description: "Join Petjio! as a trusted service provider and connect with pet parents who need your expertise. Whether you're a groomer, trainer, veterinarian, or pet sitter, our platform helps you reach a wider audience and grow your business. Register today and become a part of a community that prioritizes pet care and happiness!", rightImage: gallery_banner_pic },
                        '/dogs': { title: 'Blogs', description: "At Petjio!, we make pet ownership effortless and enjoyable by bringing all essential pet care services to one digital platform. Whether you're a first-time pet parent or an experienced one, we've got you covered with reliable, top-quality solutions tailored to your pet's needs.", rightImage: service_banner_pic },
                        '/cats': { title: 'Blogs', description: "At Petjio!, we make pet ownership effortless and enjoyable by bringing all essential pet care services to one digital platform. Whether you're a first-time pet parent or an experienced one, we've got you covered with reliable, top-quality solutions tailored to your pet's needs.", rightImage: service_banner_pic },
                        '/birds': { title: 'Blogs', description: "At Petjio!, we make pet ownership effortless and enjoyable by bringing all essential pet care services to one digital platform. Whether you're a first-time pet parent or an experienced one, we've got you covered with reliable, top-quality solutions tailored to your pet's needs.", rightImage: service_banner_pic },
                    };

                    if (pageBannerMap[path]) {
                        const cfg = pageBannerMap[path];
                        return <PageBanner title={cfg.title} description={cfg.description} rightImage={cfg.rightImage} />;
                    }

                    // Service-related pages that use the same layout
                    const servicePaths = ['/service-veterinary','/service-training','/service-grooming','/service-walking','/service-sitting','/service-boarding','/service-paravet','/service-transportation','/service-petmart','/service-petbreeder'];
                    if (servicePaths.includes(path)) {
                        return <PageBanner title={'Services'} description={"At Petjio!, we make pet ownership effortless and enjoyable by bringing all essential pet care services to one digital platform. Whether you're a first-time pet parent or an experienced one, we’ve got you covered with reliable, top-quality solutions tailored to your pet’s needs."} rightImage={service_banner_pic} />;
                    }

                    return null;
                })()}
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
                    setOpenRegisterAsModal={setOpenRegisterAsModal}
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
            <RegisterModals
                openRegisterAsModal={openRegisterAsModal}
                setOpenRegisterAsModal={setOpenRegisterAsModal}
                handleSignup={handleSignup}
                handleRegisterAsServicesModal={handleRegisterAsServicesModal}
                openRegisterAsServiceModal={openRegisterAsServiceModal}
                setOpenRegisterAsServiceModal={setOpenRegisterAsServiceModal}
                handleBackServiceRegisterModal={handleBackServiceRegisterModal}
                handleRegisterAsServicesItemModal={handleRegisterAsServicesItemModal}
                openRegisterAsServiceItemModal={openRegisterAsServiceItemModal}
                setOpenRegisterAsServiceItemModal={setOpenRegisterAsServiceItemModal}
                openRegistrationModal={openRegistrationModal}
                setOpenRegistrationModal={setOpenRegistrationModal}
                openLoginModal={openLoginModal}
                setOpenLoginModal={setOpenLoginModal}
                serviceType={serviceType}
                setServiceType={setServiceType}
                users_register_img={users_register}
                warrior_register_img={warrior_register}
                services_register_img={services_register}
            />

            <ModalsManager
                openPetDetailsModal={openPetDetailsModal}
                setOpenPetDetailsModal={setOpenPetDetailsModal}
                serviceType={serviceType}
                setServiceType={setServiceType}
                openRegistrationModal={openRegistrationModal}
            />

            <VideoModal displayVideo={displayVideo} setDisplayVideo={setDisplayVideo} />
            
            <NewsModal 
                isOpen={showNewsModal} 
                onClose={() => setShowNewsModal(false)} 
            />

            {/* Pet Warrior Modal */}
            <PetWarriorModal
                isOpen={openPetWarriorModal}
                onClose={() => setOpenPetWarriorModal(false)}
                onBack={() => {
                    setOpenPetWarriorModal(false);
                    setOpenRegisterAsModal(true);
                }}
            />

            {/* Service Provider Modal */}
            <ServiceProviderModal
                isOpen={openServiceProviderModal}
                onClose={() => setOpenServiceProviderModal(false)}
                onBack={() => {
                    setOpenServiceProviderModal(false);
                    setOpenRegisterAsModal(true);
                }}
            />

            {/* Delivery Partner Modal */}
            <DeliveryPartnerModal
                isOpen={openDeliveryPartnerModal}
                onClose={() => setOpenDeliveryPartnerModal(false)}
                onBack={() => {
                    setOpenDeliveryPartnerModal(false);
                    setOpenRegisterAsModal(true);
                }}
            />
            {/* Registration as Service Item Modal Ends here */}
        </>
    );
};

export default Header;
