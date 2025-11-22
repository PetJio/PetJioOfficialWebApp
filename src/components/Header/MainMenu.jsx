import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { GiHamburgerMenu } from '../../assets/icons';
import { IoClose } from 'react-icons/io5';
import PropTypes from 'prop-types';

const MainMenu = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const menuRef = useRef(null);

    const toggleMenu = () => {
        if (isMenuOpen) {
            setIsAnimating(true);
            setTimeout(() => {
                setIsMenuOpen(false);
                setIsAnimating(false);
                  document.getElementsByClassName('header-section')[0].style.display = 'block';
            }, 300);
        } else {
            setIsMenuOpen(true);
            document.getElementsByClassName('header-section')[0].style.display = 'none';
        }
    };

    const closeMenu = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setIsMenuOpen(false);
            setIsAnimating(false);
            document.getElementsByClassName('header-section')[0].style.display = 'block';
        }, 300);
    };

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    // Handle click outside to close menu
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isMenuOpen && menuRef.current && !menuRef.current.contains(event.target)) {
                closeMenu();
            }
        };

        if (isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]);

    return (
        <div className="relative">
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
                <NavLink
                    className={({ isActive }) =>
                        `relative block px-4 py-2 rounded-full font-medium transition-all duration-300 hover:text-[#58B9D0] ${
                            isActive
                                ? 'text-[#58B9D0] bg-[#58B9D0]/10'
                                : 'text-[#003041] hover:bg-[#58B9D0]/5'
                        }`
                    }
                    to="/"
                >
                    Home
                </NavLink>
                <NavLink
                    className={({ isActive }) =>
                        `relative block px-4 py-2 rounded-full font-medium transition-all duration-300 hover:text-[#58B9D0] ${
                            isActive
                                ? 'text-[#58B9D0] bg-[#58B9D0]/10'
                                : 'text-[#003041] hover:bg-[#58B9D0]/5'
                        }`
                    }
                    to="/about-us"
                >
                    About Us
                </NavLink>
                <NavLink
                    className={({ isActive }) =>
                        `relative block px-4 py-2 rounded-full font-medium transition-all duration-300 hover:text-[#58B9D0] ${
                            isActive
                                ? 'text-[#58B9D0] bg-[#58B9D0]/10'
                                : 'text-[#003041] hover:bg-[#58B9D0]/5'
                        }`
                    }
                    to="/services"
                >
                    Services
                </NavLink>
                <NavLink
                    className={({ isActive }) =>
                        `relative block px-4 py-2 rounded-full font-medium transition-all duration-300 hover:text-[#58B9D0] ${
                            isActive
                                ? 'text-[#58B9D0] bg-[#58B9D0]/10'
                                : 'text-[#003041] hover:bg-[#58B9D0]/5'
                        }`
                    }
                    to="/gallery"
                >
                    Gallery
                </NavLink>
                <NavLink
                    className={({ isActive }) =>
                        `relative block px-4 py-2 rounded-full font-medium transition-all duration-300 hover:text-[#58B9D0] ${
                            isActive
                                ? 'text-[#58B9D0] bg-[#58B9D0]/10'
                                : 'text-[#003041] hover:bg-[#58B9D0]/5'
                        }`
                    }
                    to="/blogs"
                >
                    Blogs
                </NavLink>
                <NavLink
                    className={({ isActive}) =>
                        `relative block px-4 py-2 rounded-full font-medium transition-all duration-300 hover:text-[#58B9D0] ${
                            isActive
                                ? 'text-[#58B9D0] bg-[#58B9D0]/10'
                                : 'text-[#003041] hover:bg-[#58B9D0]/5'
                        }`
                    }
                    to="/contact-us"
                >
                    Contact Us
                </NavLink>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
                <button
                    onClick={toggleMenu}
                    className="group p-3 rounded-full hover:bg-[#ff59d8]/10 transition-all duration-300 focus:outline-none"
                >
                    {isMenuOpen ? (
                        <IoClose className="text-2xl text-[#ff59d8] group-hover:scale-110 transition-transform duration-300" />
                    ) : (
                        <GiHamburgerMenu className="text-2xl text-[#ff59d8] group-hover:scale-110 transition-transform duration-300" />
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] md:hidden "
                        onClick={closeMenu}
                    ></div>

                    {/* Mobile Menu Content */}
                    <div
                        ref={menuRef}
                        className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-[9999] md:hidden transform translate-x-0"
                        style={{ minWidth: '320px', maxWidth: '85vw' }}
                    >
                        <div className="flex flex-col h-full bg-white">
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] rounded-lg flex items-center justify-center">
                                        <div className="w-3 h-3 bg-white rounded-sm"></div>
                                    </div>
                                    <h2 className="text-xl font-bold text-[#003041]">Menu</h2>
                                </div>
                                <button
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                    className="p-3 rounded-full hover:bg-white/50 transition-colors duration-200 border border-gray-200"
                                >
                                    <IoClose className="text-xl text-[#003041]" />
                                </button>
                            </div>

                            {/* Menu Items */}
                            <div className="flex-1 p-4 space-y-4 bg-white">
                                <NavLink
                                    className={({ isActive }) =>
                                        `group flex items-center gap-4 px-6 py-5 rounded-xl font-semibold text-xl transition-all duration-300 ${
                                            isActive
                                                ? 'text-white bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] shadow-lg'
                                                : 'text-[#003041] hover:bg-[#58B9D0]/10 hover:text-[#58B9D0]'
                                        }`
                                    }
                                    to="/"
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#58B9D0]/20 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-[#58B9D0]"></div>
                                    </div>
                                    Home
                                </NavLink>

                                <NavLink
                                    className={({ isActive }) =>
                                        `group flex items-center gap-4 px-6 py-5 rounded-xl font-semibold text-xl transition-all duration-300 ${
                                            isActive
                                                ? 'text-white bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] shadow-lg'
                                                : 'text-[#003041] hover:bg-[#ff59d8]/10 hover:text-[#ff59d8]'
                                        }`
                                    }
                                    to="/about-us"
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#ff59d8]/20 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-[#ff59d8]"></div>
                                    </div>
                                    About Us
                                </NavLink>

                                <NavLink
                                    className={({ isActive }) =>
                                        `group flex items-center gap-4 px-6 py-5 rounded-xl font-semibold text-xl transition-all duration-300 ${
                                            isActive
                                                ? 'text-white bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] shadow-lg'
                                                : 'text-[#003041] hover:bg-[#FD912F]/10 hover:text-[#FD912F]'
                                        }`
                                    }
                                    to="/services"
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#FD912F]/20 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-[#FD912F]"></div>
                                    </div>
                                    Services
                                </NavLink>

                                <NavLink
                                    className={({ isActive }) =>
                                        `group flex items-center gap-4 px-6 py-5 rounded-xl font-semibold text-xl transition-all duration-300 ${
                                            isActive
                                                ? 'text-white bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] shadow-lg'
                                                : 'text-[#003041] hover:bg-[#3F892E]/10 hover:text-[#3F892E]'
                                        }`
                                    }
                                    to="/gallery"
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#3F892E]/20 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-[#3F892E]"></div>
                                    </div>
                                    Gallery
                                </NavLink>

                                <NavLink
                                    className={({ isActive }) =>
                                        `group flex items-center gap-4 px-6 py-5 rounded-xl font-semibold text-xl transition-all duration-300 ${
                                            isActive
                                                ? 'text-white bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] shadow-lg'
                                                : 'text-[#003041] hover:bg-[#ff59d8]/10 hover:text-[#ff59d8]'
                                        }`
                                    }
                                    to="/blogs"
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#ff59d8]/20 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-[#ff59d8]"></div>
                                    </div>
                                    Blogs
                                </NavLink>

                                <NavLink
                                    className={({ isActive }) =>
                                        `group flex items-center gap-4 px-6 py-5 rounded-xl font-semibold text-xl transition-all duration-300 ${
                                            isActive
                                                ? 'text-white bg-gradient-to-r from-[#58B9D0] to-[#ff59d8] shadow-lg'
                                                : 'text-[#003041] hover:bg-[#58B9D0]/10 hover:text-[#58B9D0]'
                                        }`
                                    }
                                    to="/contact-us"
                                    onClick={() => {
                                        closeMenu();
                                    }}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#58B9D0]/20 flex items-center justify-center">
                                        <div className="w-4 h-4 rounded-full bg-[#58B9D0]"></div>
                                    </div>
                                    Contact Us
                                </NavLink>
                            </div>

                            {/* Footer */}
                            <div className="p-6 border-t border-gray-200 bg-white">
                                <div className="text-center">
                                    <p className="text-sm text-gray-600 mb-2">Connect with us</p>
                                    <div className="flex justify-center gap-2">
                                        <div className="w-2 h-2 bg-[#58B9D0] rounded-full animate-pulse"></div>
                                        <div className="w-2 h-2 bg-[#ff59d8] rounded-full animate-pulse delay-100"></div>
                                        <div className="w-2 h-2 bg-[#FD912F] rounded-full animate-pulse delay-200"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

MainMenu.propTypes = {};

export default MainMenu;