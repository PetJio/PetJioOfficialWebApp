import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import {
    servicesCat,
    servicesDog,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaFish, FaHeart, FaBrain } from 'react-icons/fa';
import './EnhancedBlogs.css';

const Fish = () => {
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
                        <FaFish /> Aquarium Care
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="enhanced-blog-title"
                    >
                        Creating the Perfect <span className="gradient-word">Aquarium</span> for Your Fish
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="enhanced-blog-description"
                    >
                        Setting up and maintaining a healthy aquarium requires knowledge and dedication.
                        Learn how to create a thriving underwater environment for your aquatic pets.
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
                                🐠
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="300">
                                <h4 className="enhanced-info-card-title">
                                    <FaHeart className="text-[#FD912F]" /> Did you know?
                                </h4>
                                <p className="enhanced-info-card-content">
                                    Fish can recognize their owners and some species can even be trained
                                    to perform tricks and respond to feeding schedules!
                                </p>
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="400">
                                <h4 className="enhanced-info-card-title">
                                    <FaBrain className="text-[#58B9D0]" /> Healthy Fish Signs
                                </h4>
                                <ul className="enhanced-health-list">
                                    <li>🏊 Active swimming</li>
                                    <li>👀 Clear, bright eyes</li>
                                    <li>🍽️ Good appetite</li>
                                    <li>✨ Vibrant colors</li>
                                </ul>
                            </div>
                        </div>

                        {/* Enhanced Article Content */}
                        <div className="enhanced-article-content">
                            <div className="enhanced-section-header" data-aos="fade-up">
                                <div className="enhanced-section-badge">
                                    <div className="enhanced-section-line"></div>
                                    <span className="enhanced-section-label">Aquatic Life</span>
                                </div>
                                <h2 className="enhanced-section-title">
                                    Complete Aquarium Setup Guide
                                </h2>
                                <p className="enhanced-intro-text">
                                    A well-maintained aquarium is not just beautiful—it's essential for the
                                    health and happiness of your fish. Follow these guidelines to create
                                    an optimal aquatic environment.
                                </p>
                            </div>

                            {/* Enhanced Content Points */}
                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="100">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🏠</div>
                                    Tank Size and Setup
                                </h3>
                                <p className="enhanced-point-content">
                                    Choose a tank size appropriate for your fish species—bigger is always better! A 20-gallon tank is a good starting point for beginners. Position it away from direct sunlight and heating vents. Use a proper filtration system, heater (for tropical fish), and adequate lighting. Never use tap water without treating it first with dechlorinator.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="200">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🌡️</div>
                                    Water Quality Management
                                </h3>
                                <p className="enhanced-point-content">
                                    Water quality is crucial for fish health. Test water parameters weekly (pH, ammonia, nitrite, nitrate). Perform 25% water changes every 1-2 weeks. Maintain appropriate temperature for your species (usually 75-80°F for tropical fish). The nitrogen cycle must be established before adding fish—this takes 4-6 weeks.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="300">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🍽️</div>
                                    Feeding and Nutrition
                                </h3>
                                <p className="enhanced-point-content">
                                    Feed fish small amounts 1-2 times daily—only what they can consume in 2-3 minutes. Overfeeding is a common mistake that pollutes water and harms fish health. Provide varied diet including flakes, pellets, frozen, and live foods depending on species. Remove uneaten food promptly to maintain water quality.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="400">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🐟</div>
                                    Compatible Tank Mates
                                </h3>
                                <p className="enhanced-point-content">
                                    Research fish compatibility before mixing species. Consider adult size, temperament, water parameter requirements, and swimming levels. Avoid overcrowding—follow the "one inch of fish per gallon" rule as a starting point. Introduce new fish gradually using the quarantine method to prevent disease spread.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="500">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🌿</div>
                                    Plants and Decoration
                                </h3>
                                <p className="enhanced-point-content">
                                    Live plants provide oxygen, absorb nitrates, and create natural hiding spots. Choose easy-care plants like Java Fern, Anubias, or Amazon Sword for beginners. Provide appropriate substrate, rocks, and driftwood to mimic natural habitats. Ensure decorations have no sharp edges and are aquarium-safe.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="600">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">⚕️</div>
                                    Disease Prevention
                                </h3>
                                <p className="enhanced-point-content">
                                    Prevent disease through proper maintenance and quarantine procedures. Watch for signs of illness: white spots (ich), clamped fins, lethargy, or unusual swimming. Maintain stable water conditions and avoid stress. Keep a hospital tank ready for treating sick fish. Always quarantine new fish for 2-4 weeks before adding to main tank.
                                </p>
                            </div>

                            <div className="enhanced-quote-section" data-aos="fade-up" data-aos-delay="700">
                                <p className="enhanced-quote-text">
                                    At Petjio!, we offer expert guidance on aquarium setup and maintenance. From water testing to fish health consultations, our aquatic specialists are here to help you create a beautiful, thriving underwater world for your fish.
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
                                <span className="enhanced-tag">Fish</span>
                                <span className="enhanced-tag">Aquarium</span>
                                <span className="enhanced-tag">Water Quality</span>
                                <span className="enhanced-tag">Pet Care</span>
                                <span className="enhanced-tag">Aquatic Life</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="enhanced-blog-navigation" data-aos="fade-up">
                <Link
                    to="/rabbits"
                    className="enhanced-nav-button prev-button"
                >
                    <IoIosArrowBack className="enhanced-nav-icon" />
                    <span>Previous</span>
                </Link>

                <Link
                    to="/pet-nutrition"
                    className="enhanced-nav-button next-button"
                >
                    <span>Next</span>
                    <IoIosArrowForward className="enhanced-nav-icon" />
                </Link>
            </div>
        </div>
    );
};

export default Fish;
