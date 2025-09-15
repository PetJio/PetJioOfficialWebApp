import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import {
    servicesCat,
    servicesDog,
    Surprising_Ways_Cats_img,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaPaw, FaHeart, FaBrain } from 'react-icons/fa';
import './EnhancedBlogs.css';

const Cats = () => {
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
                        <FaPaw /> Cat Behavior
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="enhanced-blog-title"
                    >
                        5 Surprising Ways <span className="gradient-word">Cats</span> Show Affection
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="enhanced-blog-description"
                    >
                        Cats have their own unique ways of expressing love. Learn to recognize these
                        subtle signs and strengthen your bond with your feline friend.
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
                                src={Surprising_Ways_Cats_img}
                                alt="Surprising Ways Cats Show Affection"
                                className="enhanced-main-image"
                                data-aos="zoom-in"
                                data-aos-delay="200"
                            />
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="300">
                                <h4 className="enhanced-info-card-title">
                                    <FaHeart className="text-[#FD912F]" /> Did you know?
                                </h4>
                                <p className="enhanced-info-card-content">
                                    Cats only meow at humans, not other cats. This special vocalization
                                    evolved specifically to communicate with us!
                                </p>
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="400">
                                <h4 className="enhanced-info-card-title">
                                    <FaBrain className="text-[#58B9D0]" /> Cat Health Signs
                                </h4>
                                <ul className="enhanced-health-list">
                                    <li>🐾 Active grooming</li>
                                    <li>👀 Clear, bright eyes</li>
                                    <li>🎯 Curious behavior</li>
                                    <li>🍽️ Regular eating</li>
                                </ul>
                            </div>
                        </div>

                        {/* Enhanced Article Content */}
                        <div className="enhanced-article-content">
                            <div className="enhanced-section-header" data-aos="fade-up">
                                <div className="enhanced-section-badge">
                                    <div className="enhanced-section-line"></div>
                                    <span className="enhanced-section-label">Feline Love</span>
                                </div>
                                <h2 className="enhanced-section-title">
                                    Understanding Your Cat's Affection
                                </h2>
                                <p className="enhanced-intro-text">
                                    Cats express their love differently than dogs, often in subtle and sophisticated
                                    ways. Learning to recognize these signs will help you appreciate your cat's unique
                                    personality and deepen your relationship.
                                </p>
                            </div>

                            {/* Enhanced Content Points */}
                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="100">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">😽</div>
                                    Slow Blinking
                                </h3>
                                <p className="enhanced-point-content">
                                    When your cat looks at you and slowly closes and opens their eyes, they're giving you a "cat kiss." This is one of the highest forms of feline affection, showing they trust you completely and feel safe in your presence.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="200">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🐾</div>
                                    Kneading with Paws
                                </h3>
                                <p className="enhanced-point-content">
                                    When your cat pushes their paws against you in a rhythmic motion, they're displaying behavior from kittenhood when they kneaded their mother's belly. This shows they see you as a source of comfort and safety.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="300">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🎵</div>
                                    Purring and Head Butts
                                </h3>
                                <p className="enhanced-point-content">
                                    A cat's purr is like a hug in sound form. Combined with gentle head butts or cheek rubs, they're marking you with their scent and claiming you as part of their family. This is their way of saying "you belong to me."
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="400">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🐈</div>
                                    Bringing You "Gifts"
                                </h3>
                                <p className="enhanced-point-content">
                                    Whether it's a toy mouse or something they've caught, when cats bring you presents, they're sharing their hunting success with you. It's their way of contributing to the household and showing care for their human family.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="500">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🛌</div>
                                    Sleeping Near You
                                </h3>
                                <p className="enhanced-point-content">
                                    Cats are most vulnerable when sleeping. If your cat chooses to sleep on your bed, beside you, or even on your laptop while you work, they're showing ultimate trust. They feel safest when you're nearby.
                                </p>
                            </div>

                            <div className="enhanced-quote-section" data-aos="fade-up" data-aos-delay="600">
                                <p className="enhanced-quote-text">
                                    At Petjio!, we understand the unique bond between cats and their humans. Our specialized cat care services help maintain your feline friend's health and happiness, so they can continue showing you love in their special way.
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
                                <span className="enhanced-tag">Cats</span>
                                <span className="enhanced-tag">Pet Care</span>
                                <span className="enhanced-tag">Behavior</span>
                                <span className="enhanced-tag">Affection</span>
                                <span className="enhanced-tag">Feline</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="enhanced-blog-navigation" data-aos="fade-up">
                <Link
                    to="/dogs"
                    className="enhanced-nav-button prev-button"
                >
                    <IoIosArrowBack className="enhanced-nav-icon" />
                    <span>Previous</span>
                </Link>

                <Link
                    to="/birds"
                    className="enhanced-nav-button next-button"
                >
                    <span>Next</span>
                    <IoIosArrowForward className="enhanced-nav-icon" />
                </Link>
            </div>
        </div>
    );
};

export default Cats;