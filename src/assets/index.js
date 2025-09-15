// Centralized asset exports

// Images
export * from './images/images.jsx';

// Icons
export * from './icons/index.jsx';

// Asset categories for better organization
export const AssetCategories = {
    SERVICES: 'services',
    USER_INTERFACE: 'ui',
    BRANDING: 'branding',
    ILLUSTRATIONS: 'illustrations',
    GALLERY: 'gallery',
    TESTIMONIALS: 'testimonials',
    BLOG: 'blog',
};

// Common image configurations
export const ImageConfigs = {
    AVATAR: {
        sizes: {
            small: { width: 32, height: 32 },
            medium: { width: 64, height: 64 },
            large: { width: 128, height: 128 },
        },
        fallback: '/assets/images/defaultImage.png'
    },
    BANNER: {
        sizes: {
            mobile: { width: 375, height: 200 },
            tablet: { width: 768, height: 300 },
            desktop: { width: 1200, height: 400 },
        }
    },
    GALLERY: {
        sizes: {
            thumbnail: { width: 150, height: 150 },
            medium: { width: 400, height: 300 },
            large: { width: 800, height: 600 },
        }
    }
};

// Video configurations
export const VideoConfigs = {
    FORMATS: ['mp4', 'webm', 'ogg'],
    QUALITIES: {
        LOW: '480p',
        MEDIUM: '720p',
        HIGH: '1080p',
    },
    AUTOPLAY_SETTINGS: {
        MUTED: true,
        CONTROLS: true,
        LOOP: false,
    }
};