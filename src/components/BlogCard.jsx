import React from 'react';
import { Link } from 'react-router-dom';
import { FaPaw } from 'react-icons/fa';

const BlogCard = ({ blog, image, CategoryIcon, delay = 0 }) => {
    return (
        <Link
            to={`/${blog.slug}`}
            className="blog-card"
            data-aos="fade-up"
            data-aos-delay={delay}
        >
            {/* Card Image */}
            <div className="blog-card-image">
                {image ? (
                    <img src={image} alt={blog.title} />
                ) : (
                    <div className="blog-card-emoji">
                        {blog.imageEmoji}
                    </div>
                )}
                <div className="blog-card-overlay">
                    <span className="read-more-btn">Read Article ’</span>
                </div>
            </div>

            {/* Card Content */}
            <div className="blog-card-content">
                <div className="blog-card-category">
                    {CategoryIcon ? <CategoryIcon className="category-icon" /> : <FaPaw className="category-icon" />}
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
};

export default BlogCard;
