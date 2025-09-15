// Google Analytics utilities for PetJio
// Replace 'G-XXXXXXXXXX' with your actual Google Analytics 4 Measurement ID

export const GA_MEASUREMENT_ID = 'G-TQ90FZ230J'; // TODO: Replace with actual GA4 ID

// Initialize Google Analytics
export const initializeGA = (measurementId = GA_MEASUREMENT_ID) => {
    if (typeof window === 'undefined') return;
    
    // Prevent multiple initializations
    if (window.gtag) return;
    
    try {
        // Add Google Analytics gtag script
        const script1 = document.createElement('script');
        script1.async = true;
        script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.appendChild(script1);

        // Add gtag configuration script
        const script2 = document.createElement('script');
        script2.innerHTML = `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}', {
                page_title: 'PetJio - Pet Care Platform',
                page_location: window.location.href,
                cookie_flags: 'SameSite=None;Secure'
            });
        `;
        document.head.appendChild(script2);
        
        // Make gtag available globally
        window.gtag = function() {
            window.dataLayer.push(arguments);
        };
        
        console.log('Google Analytics initialized successfully');
    } catch (error) {
        console.error('Error initializing Google Analytics:', error);
    }
};

// Track page views
export const trackPageView = (pagePath, pageTitle) => {
    if (typeof window === 'undefined' || !window.gtag) return;
    
    try {
        window.gtag('event', 'page_view', {
            page_title: pageTitle || document.title,
            page_location: window.location.href,
            page_path: pagePath || window.location.pathname
        });
    } catch (error) {
        console.error('Error tracking page view:', error);
    }
};

// Track custom events
export const trackEvent = (eventName, parameters = {}) => {
    if (typeof window === 'undefined' || !window.gtag) return;
    
    try {
        window.gtag('event', eventName, {
            event_category: parameters.category || 'engagement',
            event_label: parameters.label || '',
            value: parameters.value || 0,
            ...parameters
        });
    } catch (error) {
        console.error('Error tracking event:', error);
    }
};

// Track newsletter subscriptions
export const trackNewsletterSubscription = (success = true, email = '') => {
    const eventName = success ? 'newsletter_subscription' : 'newsletter_subscription_error';
    trackEvent(eventName, {
        category: success ? 'engagement' : 'error',
        label: 'footer_newsletter',
        custom_parameter: success ? 'newsletter_signup_success' : 'newsletter_signup_error'
    });
};

// Track visitor count updates
export const trackVisitorCount = (count) => {
    trackEvent('visitor_count_update', {
        category: 'analytics',
        label: 'visitor_counter',
        value: count,
        custom_parameter: 'visitor_count_increment'
    });
};

// Visitor counter utilities
export class VisitorCounter {
    static STORAGE_KEYS = {
        COUNT: 'petjio_visitor_count',
        LAST_VISIT: 'petjio_last_visit',
        SESSION_VISIT: 'petjio_session_visit'
    };
    
    static BASE_COUNT = 21000; // Starting base count
    static VISIT_COOLDOWN = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
    
    static initializeCount() {
        if (typeof window === 'undefined') return this.BASE_COUNT;

        try {
            const savedCount = localStorage.getItem(this.STORAGE_KEYS.COUNT);
            const lastVisit = localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT);
            const sessionVisit = sessionStorage.getItem(this.STORAGE_KEYS.SESSION_VISIT);

            let currentCount = savedCount ? parseInt(savedCount) : this.BASE_COUNT;

            // Reset if the saved count is from the old 2M system (anything above 1M)
            if (currentCount > 1000000) {
                console.log('Resetting visitor count from old system...');
                currentCount = this.BASE_COUNT;
                localStorage.setItem(this.STORAGE_KEYS.COUNT, currentCount.toString());
                localStorage.removeItem(this.STORAGE_KEYS.LAST_VISIT);
                sessionStorage.removeItem(this.STORAGE_KEYS.SESSION_VISIT);
            }

            const now = Date.now();
            const hasSessionVisit = sessionVisit === 'true';

            // Don't count if already visited in this session
            if (hasSessionVisit) {
                console.log('Already counted in this session. Current count:', currentCount);
                return currentCount;
            }

            // Check if this is a new visitor (first time) or returning after cooldown
            const isFirstTime = !lastVisit;
            const isCooldownExpired = lastVisit && (now - parseInt(lastVisit)) > this.VISIT_COOLDOWN;

            if (isFirstTime || isCooldownExpired) {
                currentCount += 1;
                localStorage.setItem(this.STORAGE_KEYS.COUNT, currentCount.toString());
                localStorage.setItem(this.STORAGE_KEYS.LAST_VISIT, now.toString());
                sessionStorage.setItem(this.STORAGE_KEYS.SESSION_VISIT, 'true');

                // Track the visitor count update
                trackVisitorCount(currentCount);

                console.log(`${isFirstTime ? 'First-time' : 'Returning'} visitor counted. Total visitors:`, currentCount);
            } else {
                // Mark as visited in session even if not counted (within cooldown)
                sessionStorage.setItem(this.STORAGE_KEYS.SESSION_VISIT, 'true');
                console.log('Visitor within cooldown period. Current count:', currentCount);
            }

            return currentCount;
        } catch (error) {
            console.error('Error initializing visitor count:', error);
            return this.BASE_COUNT;
        }
    }
    
    static formatCount(count) {
        // Return exact count with comma separators (e.g., 21,001, 21,002, etc.)
        return count.toLocaleString();
    }
    
    static getCurrentCount() {
        if (typeof window === 'undefined') return this.BASE_COUNT;

        const savedCount = localStorage.getItem(this.STORAGE_KEYS.COUNT);
        return savedCount ? parseInt(savedCount) : this.BASE_COUNT;
    }

    // Debug methods for testing
    static resetVisitorData() {
        if (typeof window === 'undefined') return;

        localStorage.removeItem(this.STORAGE_KEYS.COUNT);
        localStorage.removeItem(this.STORAGE_KEYS.LAST_VISIT);
        sessionStorage.removeItem(this.STORAGE_KEYS.SESSION_VISIT);
        console.log('Visitor data reset. Next visit will be counted as new.');
    }

    static forceIncrementCount() {
        if (typeof window === 'undefined') return this.BASE_COUNT;

        const currentCount = this.getCurrentCount();
        const newCount = currentCount + 1;
        localStorage.setItem(this.STORAGE_KEYS.COUNT, newCount.toString());
        localStorage.setItem(this.STORAGE_KEYS.LAST_VISIT, Date.now().toString());
        sessionStorage.setItem(this.STORAGE_KEYS.SESSION_VISIT, 'true');

        console.log('Visitor count manually incremented to:', newCount);
        return newCount;
    }

    static getDebugInfo() {
        if (typeof window === 'undefined') return {};

        return {
            count: localStorage.getItem(this.STORAGE_KEYS.COUNT),
            lastVisit: localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT),
            sessionVisit: sessionStorage.getItem(this.STORAGE_KEYS.SESSION_VISIT),
            lastVisitDate: localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT)
                ? new Date(parseInt(localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT))).toString()
                : 'Never',
            timeSinceLastVisit: localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT)
                ? Date.now() - parseInt(localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT))
                : 0,
            cooldownRemaining: localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT)
                ? Math.max(0, this.VISIT_COOLDOWN - (Date.now() - parseInt(localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT))))
                : 0
        };
    }
}

// Export default configuration
export default {
    GA_MEASUREMENT_ID,
    initializeGA,
    trackPageView,
    trackEvent,
    trackNewsletterSubscription,
    trackVisitorCount,
    VisitorCounter
};