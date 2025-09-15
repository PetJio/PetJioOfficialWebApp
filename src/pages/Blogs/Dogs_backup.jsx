import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import {
    Pet_Boarding_secrices,
    services_box_left_shape01,
    servicesCat,
    servicesDog,
    veterinary_img,
    Ways_Your_Dog_Says_img,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaPaw, FaHeart, FaShieldAlt, FaUserMd, FaStar, FaBrain } from 'react-icons/fa';
import './EnhancedBlogs.css';

const Dogs = () => {
    useEffect(() => {
        AOS.init({
            once: true,
            duration: 1000,
        });
    }, []);

    return (
        <div className="enhanced-blog-bg">
            <div className="enhanced-service-decorations">
                <div className="service_dog_box">
                    <img
                        src={servicesDog}
                        alt="servicesDog"
                        className="transition-transform hover:scale-105 duration-700"
                    />
                </div>
                <div className="service_cat_box">
                    <img
                        src={servicesCat}
                        alt="servicesCat"
                        className="transition-transform hover:scale-105 duration-700"
                    />
                </div>
            </div>

            {/* Enhanced Hero Section */}
            <div className="enhanced-blog-hero">
                <div className="container mx-auto px-4 relative z-10">
                    <div
                        data-aos="fade-down"
                        className="enhanced-category-badge text-center justify-center"
                    >
                        <FaPaw /> Dog Behavior
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="enhanced-blog-title"
                    >
                        7 Ways Your Dog Says <span className="gradient-word">"I Love You"</span> Without Words
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="enhanced-blog-description"
                    >
                        Understanding your dog's body language can strengthen your bond and help
                        you become a better pet parent. Let's decode their love language!
                    </p>
                </div>
            </div>

            {/* Enhanced Main Content */}
            <div className="container mx-auto px-4 relative z-20">
                <div className="enhanced-blog-content" data-aos="fade-up">
                    <div className="enhanced-content-layout">
                        {/* Enhanced Sidebar */}
                        <div className="enhanced-sidebar">
                            <img
                                src={Ways_Your_Dog_Says_img}
                                alt="Ways Your Dog Shows Love"
                                className="enhanced-main-image"
                                data-aos="zoom-in"
                                data-aos-delay="200"
                            />
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="300">
                                <h4 className="enhanced-info-card-title">
                                    <FaHeart className="text-[#FD912F]" /> Did you know?
                                </h4>
                                <p className="enhanced-info-card-content">
                                    Dogs release the same "love hormone" (oxytocin) when
                                    they look at you that humans do when gazing at
                                    someone they love.
                                </p>
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="400">
                                <h4 className="enhanced-info-card-title">
                                    <FaBrain className="text-[#58B9D0]" /> Health Signs to Watch
                                </h4>
                                <ul className="enhanced-health-list">
                                    <li>🐾 Regular tail wagging</li>
                                    <li>👀 Bright, alert eyes</li>
                                    <li>🎾 Playful behavior</li>
                                    <li>🏃 Good appetite</li>
                                </ul>
                            </div>
                        </div>

                        {/* Enhanced Article Content */}
                        <div className="enhanced-article-content">
                            <div className="enhanced-section-header" data-aos="fade-up">
                                <div className="enhanced-section-badge">
                                    <div className="enhanced-section-line"></div>
                                    <span className="enhanced-section-label">Understanding Love</span>
                                </div>
                                <h2 className="enhanced-section-title">
                                    Decode Your Dog's Love Language
                                </h2>
                                <p className="enhanced-intro-text">
                                    Dogs communicate their love in many wonderful ways. Understanding these
                                    subtle and not-so-subtle signs can deepen the bond between you and your
                                    furry best friend.
                                </p>
                            </div>

                                <div className="lg:w-7/12">
                                    <div
                                        data-aos="fade-up"
                                        className="section_title_area w-full pb-6"
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="h-1 w-10 bg-[#FD912F] rounded-full"></div>
                                            <p className="font-medium text-base lg:text-xl text-[#FD912F]">
                                                Dogs
                                            </p>
                                        </div>
                                        <h2 className="text-[#003041] text-[25px] leading-[35px] lg:text-[36px] lg:leading-[46px] font-bold">
                                            Understanding Your Dog's Love Language
                                        </h2>
                                    </div>

                            {/* Enhanced Content Points */}
                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="100">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">👁️</div>
                                    The Soft Stare
                                </h3>
                                <p className="enhanced-point-content">
                                    When your dog gazes at you with warm, relaxed eyes, it's not just a look—it's a love letter. Dogs release oxytocin, the 'love hormone,' when they make eye contact with their humans. This gentle gaze creates a beautiful bonding moment between you and your furry companion.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="200">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🐕</div>
                                    The Tail Wag Tells a Story
                                </h3>
                                <p className="enhanced-point-content">
                                    A loose, happy wag means excitement, while a slow wag with a tilted head says, 'I trust you'. Pay attention to their tail—it speaks volumes! Each wag pattern communicates different emotions and intentions.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="300">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🤗</div>
                                    The Lean-In
                                </h3>
                                <p className="enhanced-point-content">
                                    When your dog leans against you, it's their way of saying, 'You're my safe space.' This physical closeness shows they trust you completely and see you as their source of comfort and security.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="400">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🚶</div>
                                    Following You Everywhere
                                </h3>
                                <p className="enhanced-point-content">
                                    Whether you're heading to the kitchen or the bathroom, if your pup is your shadow, it means they love being close to you. This behavior shows they see you as their pack leader and most important family member.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="500">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🎾</div>
                                    Bringing You Their Favorite Toy
                                </h3>
                                <p className="enhanced-point-content">
                                    This isn't just playtime; it's a sign of deep trust. Sharing their most prized possession is their way of showing affection. It's like offering you their most precious gift because you mean the world to them.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="600">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">💤</div>
                                    The Sleep Snuggles
                                </h3>
                                <p className="enhanced-point-content">
                                    If your dog chooses to sleep near you, they see you as family. In the wild, only the closest pack members sleep together. This shows ultimate trust and love in their most vulnerable state.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="700">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">⚡</div>
                                    Happy Zoomies
                                </h3>
                                <p className="enhanced-point-content">
                                    If your dog bursts into playful running after seeing you, they're simply overflowing with joy! These bursts of energy are pure expressions of happiness and excitement at being with you.
                                </p>
                            </div>

                            <div className="enhanced-quote-section" data-aos="fade-up" data-aos-delay="800">
                                <p className="enhanced-quote-text">
                                    At Petjio!, we believe in strengthening the love between you and your pet. From training to health checkups, we ensure your dog stays happy and healthy—so they can keep showing you love every single day.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Tags Section */}
                <div className="enhanced-tags-section" data-aos="fade-up">
                    <div className="enhanced-tags-container">
                        <div className="enhanced-tags-group">
                            <span className="enhanced-tags-label">Tags:</span>
                            <div className="enhanced-tags-list">
                                <span className="enhanced-tag">Dogs</span>
                                <span className="enhanced-tag">Pet Care</span>
                                <span className="enhanced-tag">Behavior</span>
                                <span className="enhanced-tag">Love</span>
                                <span className="enhanced-tag">Training</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="enhanced-blog-navigation" data-aos="fade-up">
                <button
                    disabled
                    className="enhanced-nav-button"
                    style={{ opacity: 0.6, cursor: 'not-allowed' }}
                >
                    <IoIosArrowBack className="enhanced-nav-icon" />
                    <span>Previous</span>
                </button>

                <Link
                    to="/cats"
                    className="enhanced-nav-button"
                >
                    <span>Next</span>
                    <IoIosArrowForward className="enhanced-nav-icon" />
                </Link>
            </div>
        </div>
    );
};

export default Dogs;
