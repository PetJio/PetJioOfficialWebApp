import React, { useEffect } from 'react';
import { useParams, Link, Navigate, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
    servicesCat,
    servicesDog,
    Ways_Your_Dog_Says_img,
    Surprising_Ways_Cats_img,
    Bird_Happy_img,
} from '../../assets/images/images';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaPaw, FaHeart, FaBrain, FaFeatherAlt, FaFish, FaAppleAlt } from 'react-icons/fa';
import './EnhancedBlogs.css';
import blogsData from '../../data/blogsData.json';

const BlogPost = () => {
    const location = useLocation();
    // Extract slug from pathname (e.g., "/dogs" -> "dogs")
    const slug = location.pathname.replace('/', '');

    useEffect(() => {
        AOS.init({
            once: true,
            duration: 1000,
        });
    }, []);

    // Find the current blog post
    const currentBlogIndex = blogsData.blogs.findIndex(blog => blog.slug === slug);
    const blog = blogsData.blogs[currentBlogIndex];

    // If blog not found, redirect to first blog or 404
    if (!blog) {
        return <Navigate to="/dogs" replace />;
    }

    // Get previous and next blogs for navigation
    const prevBlog = currentBlogIndex > 0 ? blogsData.blogs[currentBlogIndex - 1] : null;
    const nextBlog = currentBlogIndex < blogsData.blogs.length - 1 ? blogsData.blogs[currentBlogIndex + 1] : null;

    // Map icon names to actual icon components
    const iconMap = {
        FaPaw: FaPaw,
        FaFeatherAlt: FaFeatherAlt,
        FaFish: FaFish,
        FaAppleAlt: FaAppleAlt,
        FaBrain: FaBrain,
    };

    // Map image names to actual images
    const imageMap = {
        Ways_Your_Dog_Says_img: Ways_Your_Dog_Says_img,
        Surprising_Ways_Cats_img: Surprising_Ways_Cats_img,
        Bird_Happy_img: Bird_Happy_img,
    };

    const CategoryIcon = iconMap[blog.categoryIcon] || FaPaw;
    const blogImage = blog.image ? imageMap[blog.image] : null;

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
                        <CategoryIcon /> {blog.category}
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="enhanced-blog-title"
                        dangerouslySetInnerHTML={{
                            __html: blog.title.replace(
                                /"([^"]+)"/g,
                                '<span class="gradient-word">"$1"</span>'
                            ).replace(
                                /\b(Love You|Cats|Happy|Rabbit Care|Aquarium|Pet Nutrition|Pet Training)\b/g,
                                '<span class="gradient-word">$1</span>'
                            )
                        }}
                    />
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="enhanced-blog-description"
                    >
                        {blog.description}
                    </p>
                </div>
            </div>

            {/* Enhanced Main Content */}
            <div className="container mx-auto px-4 relative z-20">
                <div className="enhanced-blog-content" data-aos="fade-up">
                    <div className="enhanced-content-layout">
                        {/* Enhanced Sidebar */}
                        <div className="enhanced-sidebar">
                            {blogImage ? (
                                <img
                                    src={blogImage}
                                    alt={blog.title}
                                    className="enhanced-main-image"
                                    data-aos="zoom-in"
                                    data-aos-delay="200"
                                />
                            ) : (
                                <div
                                    className="enhanced-main-image bg-gradient-to-br from-[#58B9D0]/20 to-[#ff59d8]/20 flex items-center justify-center text-6xl"
                                    data-aos="zoom-in"
                                    data-aos-delay="200"
                                >
                                    {blog.imageEmoji}
                                </div>
                            )}

                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="300">
                                <h4 className="enhanced-info-card-title">
                                    <FaHeart className="text-[#FD912F]" /> Did you know?
                                </h4>
                                <p className="enhanced-info-card-content">
                                    {blog.didYouKnow}
                                </p>
                            </div>

                            <div className="enhanced-info-card" data-aos="fade-up" data-aos-delay="400">
                                <h4 className="enhanced-info-card-title">
                                    <FaBrain className="text-[#58B9D0]" /> Health Signs to Watch
                                </h4>
                                <ul className="enhanced-health-list">
                                    {blog.healthSigns.map((sign, index) => (
                                        <li key={index}>{sign}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Enhanced Article Content */}
                        <div className="enhanced-article-content">
                            <div className="enhanced-section-header" data-aos="fade-up">
                                <div className="enhanced-section-badge">
                                    <div className="enhanced-section-line"></div>
                                    <span className="enhanced-section-label">{blog.sectionLabel}</span>
                                </div>
                                <h2 className="enhanced-section-title">
                                    {blog.sectionTitle}
                                </h2>
                                <p className="enhanced-intro-text">
                                    {blog.introText}
                                </p>
                            </div>

                            {/* Enhanced Content Points */}
                            {blog.contentPoints.map((point, index) => (
                                <div
                                    key={index}
                                    className="enhanced-content-point"
                                    data-aos="fade-up"
                                    data-aos-delay={100 * (index + 1)}
                                >
                                    <h3 className="enhanced-point-title">
                                        <div className="enhanced-point-icon">{point.icon}</div>
                                        {point.title}
                                    </h3>
                                    <p className="enhanced-point-content">
                                        {point.content}
                                    </p>
                                </div>
                            ))}

                            <div
                                className="enhanced-quote-section"
                                data-aos="fade-up"
                                data-aos-delay={100 * (blog.contentPoints.length + 1)}
                            >
                                <p className="enhanced-quote-text">
                                    {blog.quote}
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
                                {blog.tags.map((tag, index) => (
                                    <span key={index} className="enhanced-tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="enhanced-blog-navigation" data-aos="fade-up">
                {prevBlog ? (
                    <Link
                        to={`/${prevBlog.slug}`}
                        className="enhanced-nav-button prev-button"
                    >
                        <IoIosArrowBack className="enhanced-nav-icon" />
                        <span>Previous</span>
                    </Link>
                ) : (
                    <button
                        disabled
                        className="enhanced-nav-button prev-button"
                    >
                        <IoIosArrowBack className="enhanced-nav-icon" />
                        <span>Previous</span>
                    </button>
                )}

                {nextBlog ? (
                    <Link
                        to={`/${nextBlog.slug}`}
                        className="enhanced-nav-button next-button"
                    >
                        <span>Next</span>
                        <IoIosArrowForward className="enhanced-nav-icon" />
                    </Link>
                ) : (
                    <button
                        disabled
                        className="enhanced-nav-button next-button"
                    >
                        <span>Next</span>
                        <IoIosArrowForward className="enhanced-nav-icon" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default BlogPost;
