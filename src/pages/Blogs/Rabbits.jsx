import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import {
    servicesCat,
    servicesDog,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaPaw, FaHeart, FaBrain } from 'react-icons/fa';
import './EnhancedBlogs.css';

const Rabbits = () => {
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
                        <FaPaw /> Rabbit Care
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="enhanced-blog-title"
                    >
                        Essential Guide to <span className="gradient-word">Rabbit Care</span> and Wellbeing
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="enhanced-blog-description"
                    >
                        Rabbits are gentle, intelligent companions that require specialized care.
                        Learn everything you need to know to keep your bunny healthy and happy.
                    </p>
                </div>
            </div>

            {/* Enhanced Main Content */}
            <div className="container mx-auto px-4 relative z-20">
                <div className="enhanced-blog-content" data-aos="fade-up">
                    <div className="enhanced-content-layout">
                        {/* Enhanced Sidebar */}
                        <div className="enhanced-sidebar">
                            <div className="enhanced-main-image bg-gradient-to-br from-[#58B9D0]/20 to-[#ff59d8]/20 flex items-center justify-center text-6xl"
                                data-aos="zoom-in"
                                data-aos-delay="200">
                                🐰
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="300">
                                <h4 className="enhanced-info-card-title">
                                    <FaHeart className="text-[#FD912F]" /> Did you know?
                                </h4>
                                <p className="enhanced-info-card-content">
                                    Rabbits are social animals that can form strong bonds with their owners
                                    and can even be trained to use a litter box!
                                </p>
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="400">
                                <h4 className="enhanced-info-card-title">
                                    <FaBrain className="text-[#58B9D0]" /> Rabbit Health Signs
                                </h4>
                                <ul className="enhanced-health-list">
                                    <li>🥬 Regular eating habits</li>
                                    <li>👀 Bright, clear eyes</li>
                                    <li>🐾 Active hopping</li>
                                    <li>🧹 Clean fur</li>
                                </ul>
                            </div>
                        </div>

                        {/* Enhanced Article Content */}
                        <div className="enhanced-article-content">
                            <div className="enhanced-section-header" data-aos="fade-up">
                                <div className="enhanced-section-badge">
                                    <div className="enhanced-section-line"></div>
                                    <span className="enhanced-section-label">Bunny Basics</span>
                                </div>
                                <h2 className="enhanced-section-title">
                                    Complete Rabbit Care Guide
                                </h2>
                                <p className="enhanced-intro-text">
                                    Rabbits make wonderful pets when provided with proper care, nutrition,
                                    and environment. Understanding their needs is crucial for their health
                                    and happiness.
                                </p>
                            </div>

                            {/* Enhanced Content Points */}
                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="100">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🥬</div>
                                    Proper Nutrition
                                </h3>
                                <p className="enhanced-point-content">
                                    A rabbit's diet should consist primarily of high-quality hay (80%), fresh vegetables (15%), and a small amount of pellets (5%). Fresh water must always be available. Hay is essential for dental health and digestive function. Avoid feeding too many treats or fruits, which can cause digestive issues.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="200">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🏠</div>
                                    Housing and Space
                                </h3>
                                <p className="enhanced-point-content">
                                    Rabbits need spacious living quarters with room to hop, stretch, and stand on their hind legs. A minimum cage size should be 4 times the rabbit's size, but daily supervised exercise time outside the cage is essential. Provide hiding spots, toys, and comfortable bedding materials like paper-based litter.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="300">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🧹</div>
                                    Grooming and Hygiene
                                </h3>
                                <p className="enhanced-point-content">
                                    Regular grooming is vital, especially for long-haired breeds. Brush your rabbit weekly (or daily during shedding season) to prevent hairballs and matting. Trim nails every 4-6 weeks and check ears regularly for signs of mites or infection. Never bathe a rabbit unless absolutely necessary as it can be very stressful for them.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="400">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">❤️</div>
                                    Social Interaction
                                </h3>
                                <p className="enhanced-point-content">
                                    Rabbits are highly social creatures that thrive on interaction. Spend quality time with your rabbit daily through gentle petting, play, and training. Many rabbits enjoy being in the same room as their family. Consider getting a bonded pair if you're away often, as rabbits can get lonely.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="500">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">⚕️</div>
                                    Health Care
                                </h3>
                                <p className="enhanced-point-content">
                                    Regular veterinary check-ups are crucial. Rabbits should be spayed or neutered to prevent health issues and behavioral problems. Watch for signs of illness like reduced appetite, lethargy, or changes in droppings. Dental problems are common, so monitor their eating habits closely. Vaccinations may be necessary depending on your location.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="600">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🎾</div>
                                    Exercise and Enrichment
                                </h3>
                                <p className="enhanced-point-content">
                                    Rabbits need at least 3-4 hours of exercise outside their enclosure daily. Provide safe toys like cardboard boxes, tunnels, and chew toys. Mental stimulation is equally important - hide treats for foraging activities, rotate toys regularly, and create an enriching environment that encourages natural behaviors.
                                </p>
                            </div>

                            <div className="enhanced-quote-section" data-aos="fade-up" data-aos-delay="700">
                                <p className="enhanced-quote-text">
                                    At Petjio!, we understand the unique needs of rabbits and provide specialized care services. From nutrition guidance to health checkups, we're here to help your bunny live their best, happiest life as a cherished member of your family.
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
                                <span className="enhanced-tag">Rabbits</span>
                                <span className="enhanced-tag">Pet Care</span>
                                <span className="enhanced-tag">Nutrition</span>
                                <span className="enhanced-tag">Housing</span>
                                <span className="enhanced-tag">Health</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="enhanced-blog-navigation" data-aos="fade-up">
                <Link
                    to="/birds"
                    className="enhanced-nav-button prev-button"
                >
                    <IoIosArrowBack className="enhanced-nav-icon" />
                    <span>Previous</span>
                </Link>

                <Link
                    to="/fish"
                    className="enhanced-nav-button next-button"
                >
                    <span>Next</span>
                    <IoIosArrowForward className="enhanced-nav-icon" />
                </Link>
            </div>
        </div>
    );
};

export default Rabbits;
