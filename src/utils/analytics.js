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

// Visitor counter utilities - Hybrid implementation
// Uses localStorage to track if user was counted, but fetches display count from Google Analytics API
export class VisitorCounter {
    static STORAGE_KEYS = {
        SESSION_VISIT: 'petjio_session_visit',
        LAST_VISIT: 'petjio_last_visit',
        HAS_BEEN_COUNTED: 'petjio_has_been_counted'
    };

    static BASE_COUNT = 21076; // Starting base count (fallback only)
    static API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.petjio.com';
    static VISIT_COOLDOWN = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

    // Fetch current visitor count from Google Analytics via backend proxy
    static async fetchVisitorCountFromGA() {
        if (typeof window === 'undefined') return this.BASE_COUNT;

        try {
            // Call your backend which fetches from Google Analytics Reporting API
            const response = await fetch(`${this.API_BASE_URL}/analytics/ga-visitor-count`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const count = data.totalUsers || data.count || this.BASE_COUNT;
            console.log('✅ Fetched visitor count from Google Analytics:', count);
            return count;
        } catch (error) {
            console.error('❌ Error fetching visitor count from Google Analytics:', error);
            // Fallback to base count
            return this.BASE_COUNT;
        }
    }

    // Check if this visitor should be counted (using localStorage)
    static shouldCountVisitor() {
        if (typeof window === 'undefined') return false;

        try {
            // Check session storage first - prevents multiple counts in same session
            const sessionVisit = sessionStorage.getItem(this.STORAGE_KEYS.SESSION_VISIT);
            if (sessionVisit === 'true') {
                console.log('⏭️ Already counted in this session');
                return false;
            }

            // Check localStorage for last visit
            const lastVisit = localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT);
            const now = Date.now();

            if (!lastVisit) {
                // First-time visitor
                console.log('🆕 First-time visitor detected');
                return true;
            }

            // Check if cooldown period has passed
            const timeSinceLastVisit = now - parseInt(lastVisit);
            if (timeSinceLastVisit >= this.VISIT_COOLDOWN) {
                console.log('✅ Cooldown period expired, counting visitor');
                return true;
            }

            console.log(`⏰ Within cooldown period (${Math.round(timeSinceLastVisit / (1000 * 60 * 60))}h elapsed)`);
            return false;
        } catch (error) {
            console.error('Error checking visitor status:', error);
            return false;
        }
    }

    // Mark visitor as counted in localStorage
    static markVisitorAsCounted() {
        if (typeof window === 'undefined') return;

        try {
            const now = Date.now();
            localStorage.setItem(this.STORAGE_KEYS.LAST_VISIT, now.toString());
            localStorage.setItem(this.STORAGE_KEYS.HAS_BEEN_COUNTED, 'true');
            sessionStorage.setItem(this.STORAGE_KEYS.SESSION_VISIT, 'true');
            console.log('✅ Visitor marked as counted in localStorage');
        } catch (error) {
            console.error('Error marking visitor as counted:', error);
        }
    }

    // Send visitor event to backend (which then sends to Google Analytics)
    static async sendVisitorEvent() {
        if (typeof window === 'undefined') return;

        try {
            // Get visitor metadata
            const visitorData = {
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent,
                referrer: document.referrer || 'direct',
                language: navigator.language,
                screenResolution: `${window.screen.width}x${window.screen.height}`,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                pageUrl: window.location.href,
                pageTitle: document.title
            };

            // Send to backend which will track in Google Analytics
            const response = await fetch(`${this.API_BASE_URL}/analytics/track-visitor`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(visitorData),
            });

            if (response.ok) {
                console.log('✅ Visitor event sent to Google Analytics');
                // Also track locally in GA if gtag is available
                trackVisitorCount(await this.fetchVisitorCountFromGA());
            } else {
                console.warn('⚠️ Failed to send visitor event to backend');
            }
        } catch (error) {
            console.error('❌ Error sending visitor event:', error);
        }
    }

    // Initialize count - check localStorage and fetch from GA API
    static async initializeCount() {
        try {
            // Check if this visitor should be counted
            if (this.shouldCountVisitor()) {
                console.log('📊 Counting new visitor...');

                // Mark as counted in localStorage
                this.markVisitorAsCounted();

                // Send visitor event to backend/GA (fire and forget)
                this.sendVisitorEvent().catch(err =>
                    console.error('Error sending visitor event:', err)
                );
            } else {
                console.log('📊 Visitor already counted, skipping...');
                // Still mark session to prevent rechecking
                sessionStorage.setItem(this.STORAGE_KEYS.SESSION_VISIT, 'true');
            }

            // Always fetch and display count from Google Analytics
            const count = await this.fetchVisitorCountFromGA();
            console.log('📈 Displaying visitor count:', count);
            return count;
        } catch (error) {
            console.error('Error initializing visitor count:', error);
            return this.BASE_COUNT;
        }
    }

    static formatCount(count) {
        // Return exact count with comma separators (e.g., 21,001, 21,002, etc.)
        return count.toLocaleString();
    }

    // Get current count from Google Analytics
    static async getCurrentCount() {
        return await this.fetchVisitorCountFromGA();
    }

    // Refresh count from Google Analytics
    static async refreshCount() {
        console.log('🔄 Refreshing visitor count from Google Analytics...');
        return await this.fetchVisitorCountFromGA();
    }

    // Debug methods for testing
    static resetVisitorData() {
        if (typeof window === 'undefined') return;

        localStorage.removeItem(this.STORAGE_KEYS.LAST_VISIT);
        localStorage.removeItem(this.STORAGE_KEYS.HAS_BEEN_COUNTED);
        sessionStorage.removeItem(this.STORAGE_KEYS.SESSION_VISIT);
        console.log('🔄 Visitor data reset. Next visit will be counted as new.');
    }

    static async getDebugInfo() {
        if (typeof window === 'undefined') return {};

        const lastVisit = localStorage.getItem(this.STORAGE_KEYS.LAST_VISIT);
        const now = Date.now();
        const timeSinceLastVisit = lastVisit ? now - parseInt(lastVisit) : 0;
        const cooldownRemaining = lastVisit
            ? Math.max(0, this.VISIT_COOLDOWN - timeSinceLastVisit)
            : 0;

        return {
            currentCount: await this.fetchVisitorCountFromGA(),
            lastVisit: lastVisit ? new Date(parseInt(lastVisit)).toISOString() : 'Never',
            timeSinceLastVisit: timeSinceLastVisit,
            timeSinceLastVisitHours: Math.round(timeSinceLastVisit / (1000 * 60 * 60)),
            cooldownRemaining: cooldownRemaining,
            cooldownRemainingHours: Math.round(cooldownRemaining / (1000 * 60 * 60)),
            hasBeenCounted: localStorage.getItem(this.STORAGE_KEYS.HAS_BEEN_COUNTED),
            sessionVisit: sessionStorage.getItem(this.STORAGE_KEYS.SESSION_VISIT),
            willCountOnNextVisit: this.shouldCountVisitor(),
            apiBaseUrl: this.API_BASE_URL,
            timestamp: new Date().toISOString()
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