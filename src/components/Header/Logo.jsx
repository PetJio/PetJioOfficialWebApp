import React from 'react';
import PropTypes from 'prop-types';

const Logo = ({ src, alt = 'Logo', styleClass = 'my-0', width, noLink = false }) => (
    <div className="mr-2">
        {noLink ? (
            <img src={src} className={styleClass} alt={alt} style={width ? { width } : undefined} />
        ) : (
            <a href="/">
                <img src={src} className={styleClass} alt={alt} style={width ? { width } : undefined} />
            </a>
        )}
    </div>
);

Logo.propTypes = {
    src: PropTypes.string.isRequired,
    alt: PropTypes.string,
    styleClass: PropTypes.string,
    width: PropTypes.string,
    noLink: PropTypes.bool,
};

export default Logo;
