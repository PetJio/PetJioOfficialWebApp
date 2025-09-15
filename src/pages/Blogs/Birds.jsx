import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import {
    servicesCat,
    servicesDog,
    Bird_Happy_img,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaFeatherAlt, FaHeart, FaBrain } from 'react-icons/fa';
import './EnhancedBlogs.css';

const Birds = () => {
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
                        <FaFeatherAlt /> Bird Care
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="enhanced-blog-title"
                    >
                        Signs of a <span className="gradient-word">Happy</span> and Healthy Bird
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="enhanced-blog-description"
                    >
                        Birds express their emotions through various behaviors and physical signs.
                        Learn to recognize when your feathered friend is thriving and content.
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
                                src={Bird_Happy_img}
                                alt="Happy and Healthy Bird"
                                className="enhanced-main-image"
                                data-aos="zoom-in"
                                data-aos-delay="200"
                            />
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="300">
                                <h4 className="enhanced-info-card-title">
                                    <FaHeart className="text-[#FD912F]" /> Did you know?
                                </h4>
                                <p className="enhanced-info-card-content">
                                    Birds can live 10-100+ years depending on species, making them
                                    wonderful long-term companions when properly cared for.
                                </p>
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="400">
                                <h4 className="enhanced-info-card-title">
                                    <FaBrain className="text-[#58B9D0]" /> Bird Health Essentials
                                </h4>
                                <ul className="enhanced-health-list">
                                    <li>🪶 Smooth, clean feathers</li>
                                    <li>👀 Bright, alert eyes</li>
                                    <li>🎵 Active vocalizations</li>
                                    <li>🥬 Good appetite</li>
                                </ul>
                            </div>
                        </div>

                        {/* Enhanced Article Content */}
                        <div className="enhanced-article-content">
                            <div className="enhanced-section-header" data-aos="fade-up">
                                <div className="enhanced-section-badge">
                                    <div className="enhanced-section-line"></div>
                                    <span className="enhanced-section-label">Avian Wellness</span>
                                </div>
                                <h2 className="enhanced-section-title">
                                    Understanding Bird Happiness
                                </h2>
                                <p className="enhanced-intro-text">
                                    Birds are intelligent, social creatures with complex emotional lives.
                                    Recognizing the signs of a happy, healthy bird helps ensure they live
                                    their best life in your care.
                                </p>
                            </div>

                            {/* Enhanced Content Points */}
                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="100">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🎵</div>
                                    Singing and Vocalizing
                                </h3>
                                <p className="enhanced-point-content">
                                    Happy birds are chatty birds! Regular singing, chirping, or talking indicates contentment and good health. Each species has its own vocal patterns, from gentle chirps to elaborate songs. A quiet bird may be stressed or unwell.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="200">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🪶</div>
                                    Preening and Grooming
                                </h3>
                                <p className="enhanced-point-content">
                                    Regular preening is essential for feather health and indicates a content bird. Watch for smooth, organized grooming sessions. Over-preening or plucking feathers can signal stress, boredom, or health issues that need attention.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="300">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🎾</div>
                                    Active and Playful Behavior
                                </h3>
                                <p className="enhanced-point-content">
                                    Healthy birds are naturally curious and playful. They'll explore their environment, play with toys, and show interest in new objects. Active movement, climbing, and foraging behaviors indicate good physical and mental health.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="400">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🍎</div>
                                    Good Appetite and Eating Habits
                                </h3>
                                <p className="enhanced-point-content">
                                    A healthy bird maintains a consistent eating routine and shows enthusiasm for food. They should have regular meal times and enjoy a variety of safe fruits, vegetables, and appropriate seeds or pellets for their species.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="500">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">😴</div>
                                    Regular Sleep Patterns
                                </h3>
                                <p className="enhanced-point-content">
                                    Birds need 10-12 hours of uninterrupted sleep each night. A content bird will settle into a comfortable sleeping position, often on one foot with their head tucked under a wing. Consistent sleep patterns are crucial for their wellbeing.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="600">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🤝</div>
                                    Social Interaction
                                </h3>
                                <p className="enhanced-point-content">
                                    Happy birds show interest in their human family and may seek attention, respond to their name, or enjoy gentle interaction. They're alert to their surroundings and may show excitement when their favorite people are nearby.
                                </p>
                            </div>

                            <div className="enhanced-quote-section" data-aos="fade-up" data-aos-delay="700">
                                <p className="enhanced-quote-text">
                                    At Petjio!, we specialize in avian care and understand the unique needs of birds. Our experienced team helps ensure your feathered friend stays healthy, happy, and enjoys a quality life filled with joy and companionship.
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
                                <span className="enhanced-tag">Birds</span>
                                <span className="enhanced-tag">Pet Care</span>
                                <span className="enhanced-tag">Avian Health</span>
                                <span className="enhanced-tag">Happiness</span>
                                <span className="enhanced-tag">Wellness</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="enhanced-blog-navigation" data-aos="fade-up">
                <Link
                    to="/cats"
                    className="enhanced-nav-button prev-button"
                >
                    <IoIosArrowBack className="enhanced-nav-icon" />
                    <span>Previous</span>
                </Link>

                <button
                    disabled
                    className="enhanced-nav-button next-button"
                >
                    <span>Next</span>
                    <IoIosArrowForward className="enhanced-nav-icon" />
                </button>
            </div>
        </div>
    );
};

export default Birds;