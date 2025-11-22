import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
    servicesCat,
    servicesDog,
    Ways_Your_Dog_Says_img,
    Surprising_Ways_Cats_img,
    Bird_Happy_img,
} from '../../assets/images/images';
import { FaPaw, FaFeatherAlt, FaFish, FaAppleAlt, FaBrain } from 'react-icons/fa';
import blogsData from '../../data/blogsData.json';
import './BlogsIndex.css';

const BlogsIndex = () => {
    useEffect(() => {
        AOS.init({
            once: true,
            duration: 1000,
        });
    }, []);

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

    return (
        <div className="blogs-index-bg">
            {/* Decorative Elements */}
            <div className="blogs-index-decorations">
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

            {/* Hero Section */}
            <div className="blogs-index-hero">
                <div className="container mx-auto px-4 relative z-10">
                    <div
                        data-aos="fade-down"
                        className="blogs-index-badge"
                    >
                        📚 Pet Care Blog
                    </div>
                    <h1
                        data-aos="fade-up"
                        className="blogs-index-title"
                    >
                        Discover Expert <span className="gradient-word">Pet Care</span> Tips & Insights
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="blogs-index-description"
                    >
                        Explore our comprehensive guides on pet care, training, nutrition, and more.
                        Everything you need to keep your beloved pets happy and healthy.
                    </p>
                </div>
            </div>

            {/* Blog Cards Grid */}
            <div className="container mx-auto px-4 py-16 relative z-20">
                <div className="blogs-grid">
                    {blogsData.blogs.map((blog, index) => {
                        const CategoryIcon = iconMap[blog.categoryIcon] || FaPaw;
                        const blogImage = blog.image ? imageMap[blog.image] : null;

                        return (
                            <Link
                                to={`/${blog.slug}`}
                                key={blog.id}
                                className="blog-card"
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                {/* Card Image */}
                                <div className="blog-card-image">
                                    {blogImage ? (
                                        <img src={blogImage} alt={blog.title} />
                                    ) : (
                                        <div className="blog-card-emoji">
                                            {blog.imageEmoji}
                                        </div>
                                    )}
                                    <div className="blog-card-overlay">
                                        <span className="read-more-btn">Read Article →</span>
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="blog-card-content">
                                    <div className="blog-card-category">
                                        <CategoryIcon className="category-icon" />
                                        <span>{blog.category}</span>
                                    </div>

                                    <h3 className="blog-card-title">
                                        {blog.title.replace(/"/g, '')}
                                    </h3>

                                    <p className="blog-card-description">
                                        {blog.description}
                                    </p>

                                    <div className="blog-card-tags">
                                        {blog.tags.slice(0, 3).map((tag, tagIndex) => (
                                            <span key={tagIndex} className="blog-tag">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Call to Action */}
            <div className="blogs-cta-section">
                <div className="container mx-auto px-4">
                    <div className="blogs-cta-card" data-aos="fade-up">
                        <h2 className="blogs-cta-title">
                            Ready to Give Your Pet the Best Care?
                        </h2>
                        <p className="blogs-cta-description">
                            Join thousands of pet parents who trust Petjio! for comprehensive pet care services.
                        </p>
                        <Link to="/register" className="blogs-cta-button">
                            Get Started Today
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogsIndex;
