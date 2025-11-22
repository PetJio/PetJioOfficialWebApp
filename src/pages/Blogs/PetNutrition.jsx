import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import {
    servicesCat,
    servicesDog,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaAppleAlt, FaHeart, FaBrain } from 'react-icons/fa';
import './EnhancedBlogs.css';

const PetNutrition = () => {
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
                        <FaAppleAlt /> Pet Nutrition
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="enhanced-blog-title"
                    >
                        The Ultimate Guide to <span className="gradient-word">Pet Nutrition</span>
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="enhanced-blog-description"
                    >
                        Proper nutrition is the foundation of your pet's health and longevity.
                        Discover how to make the best dietary choices for your furry, feathered, or scaly friend.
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
                                🍎
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="300">
                                <h4 className="enhanced-info-card-title">
                                    <FaHeart className="text-[#FD912F]" /> Did you know?
                                </h4>
                                <p className="enhanced-info-card-content">
                                    Proper nutrition can add 2-3 years to your pet's life expectancy
                                    and significantly improve their quality of life!
                                </p>
                            </div>
                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="400">
                                <h4 className="enhanced-info-card-title">
                                    <FaBrain className="text-[#58B9D0]" /> Nutrition Warning Signs
                                </h4>
                                <ul className="enhanced-health-list">
                                    <li>⚠️ Sudden weight changes</li>
                                    <li>🪮 Dull coat or feathers</li>
                                    <li>😔 Low energy levels</li>
                                    <li>🦴 Poor dental health</li>
                                </ul>
                            </div>
                        </div>

                        {/* Enhanced Article Content */}
                        <div className="enhanced-article-content">
                            <div className="enhanced-section-header" data-aos="fade-up">
                                <div className="enhanced-section-badge">
                                    <div className="enhanced-section-line"></div>
                                    <span className="enhanced-section-label">Nutrition Essentials</span>
                                </div>
                                <h2 className="enhanced-section-title">
                                    Understanding Pet Dietary Needs
                                </h2>
                                <p className="enhanced-intro-text">
                                    Every pet species has unique nutritional requirements. Providing balanced,
                                    species-appropriate nutrition is one of the most important responsibilities
                                    of pet ownership.
                                </p>
                            </div>

                            {/* Enhanced Content Points */}
                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="100">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🥩</div>
                                    Understanding Protein Requirements
                                </h3>
                                <p className="enhanced-point-content">
                                    Protein needs vary dramatically by species. Dogs and cats are carnivores requiring high-quality animal protein (25-30% for dogs, 35-45% for cats). Herbivorous pets like rabbits need plant-based proteins. Always check that protein sources are listed first in ingredient lists. Look for named meat sources (chicken, beef, fish) rather than generic "meat meal."
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="200">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🌾</div>
                                    The Role of Carbohydrates
                                </h3>
                                <p className="enhanced-point-content">
                                    While carnivorous pets don't require carbs, quality sources like sweet potatoes and brown rice can provide energy and fiber. Herbivores need complex carbohydrates from hay and vegetables. Avoid foods with excessive grain fillers, corn syrup, or artificial additives. Choose whole food sources when possible.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="300">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🥑</div>
                                    Essential Fats and Omega Fatty Acids
                                </h3>
                                <p className="enhanced-point-content">
                                    Healthy fats are crucial for skin, coat, brain function, and nutrient absorption. Look for omega-3 and omega-6 fatty acids from sources like fish oil, flaxseed, and chicken fat. Fat content should be 15-20% for dogs, 20-25% for cats. Deficiency can lead to dry skin, dull coat, and health issues.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="400">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">💊</div>
                                    Vitamins and Minerals
                                </h3>
                                <p className="enhanced-point-content">
                                    A complete pet food should provide all necessary vitamins (A, D, E, K, B-complex) and minerals (calcium, phosphorus, zinc, iron). Balanced calcium-to-phosphorus ratio is critical, especially for growing pets. Avoid over-supplementation which can be harmful. Consult your vet before adding supplements to a complete diet.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="500">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">⚖️</div>
                                    Portion Control and Weight Management
                                </h3>
                                <p className="enhanced-point-content">
                                    Obesity is a growing problem in pets. Follow feeding guidelines based on your pet's ideal weight, not current weight. Measure portions accurately and account for treats (should be less than 10% of daily calories). Adjust portions based on activity level, age, and body condition. Monitor weight monthly and adjust as needed.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="600">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">🍽️</div>
                                    Life Stage Nutrition
                                </h3>
                                <p className="enhanced-point-content">
                                    Nutritional needs change throughout life. Puppies and kittens need higher protein and calories for growth. Adult pets require maintenance formulas. Senior pets benefit from reduced calories, joint support, and easily digestible proteins. Pregnant or nursing pets have special requirements. Choose age-appropriate formulas.
                                </p>
                            </div>

                            <div className="enhanced-content-point" data-aos="fade-up" data-aos-delay="700">
                                <h3 className="enhanced-point-title">
                                    <div className="enhanced-point-icon">⚠️</div>
                                    Foods to Avoid
                                </h3>
                                <p className="enhanced-point-content">
                                    Many human foods are toxic to pets. Never feed: chocolate, grapes/raisins, onions, garlic, xylitol (artificial sweetener), alcohol, caffeine, avocado, or macadamia nuts. Cooked bones can splinter. Excessive salt is harmful. Raw diets require careful planning to avoid pathogens. Research thoroughly before offering any new food.
                                </p>
                            </div>

                            <div className="enhanced-quote-section" data-aos="fade-up" data-aos-delay="800">
                                <p className="enhanced-quote-text">
                                    At Petjio!, our nutrition experts can help you develop a personalized feeding plan for your pet. We consider breed, age, activity level, and health conditions to ensure optimal nutrition. Because a well-fed pet is a happy, healthy pet!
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
                                <span className="enhanced-tag">Nutrition</span>
                                <span className="enhanced-tag">Pet Health</span>
                                <span className="enhanced-tag">Diet</span>
                                <span className="enhanced-tag">Feeding</span>
                                <span className="enhanced-tag">Wellness</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="enhanced-blog-navigation" data-aos="fade-up">
                <Link
                    to="/fish"
                    className="enhanced-nav-button prev-button"
                >
                    <IoIosArrowBack className="enhanced-nav-icon" />
                    <span>Previous</span>
                </Link>

                <Link
                    to="/pet-training"
                    className="enhanced-nav-button next-button"
                >
                    <span>Next</span>
                    <IoIosArrowForward className="enhanced-nav-icon" />
                </Link>
            </div>
        </div>
    );
};

export default PetNutrition;
