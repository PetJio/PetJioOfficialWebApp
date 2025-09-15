# Google Analytics Setup Instructions for PetJio

## Overview
This implementation includes both local visitor counting and Google Analytics integration to track real visitor data on your PetJio website.

## Features Implemented

### 1. Local Visitor Counter
- **Unique visitor tracking**: Uses localStorage and sessionStorage to track unique visitors
- **24-hour cooldown**: Prevents counting the same visitor multiple times within 24 hours
- **Base count**: Starts from 2,000,000 visitors as requested
- **Persistent storage**: Visitor count persists across browser sessions
- **Formatted display**: Shows counts in user-friendly format (2M, 500K, etc.)

### 2. Google Analytics Integration
- **Event tracking**: Tracks page views, newsletter subscriptions, and errors
- **Custom events**: Newsletter signups, visitor count updates
- **Error handling**: Graceful fallbacks if GA fails to load
- **Performance optimized**: Scripts load asynchronously

## Setup Instructions

### Step 1: Get Your Google Analytics 4 (GA4) Measurement ID

1. Go to [Google Analytics](https://analytics.google.com/)
2. Create a new property for your website
3. Get your GA4 Measurement ID (format: `G-XXXXXXXXXX`)

### Step 2: Update the Configuration

Edit the file: `src/utils/analytics.js`

```javascript
// Replace this line:
export const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

// With your actual GA4 Measurement ID:
export const GA_MEASUREMENT_ID = 'G-ABC123DEF4';
```

### Step 3: Verify Implementation

1. **Test locally**: 
   - Open your website
   - Check browser console for "Google Analytics initialized successfully"
   - Visit count should increment on first visit

2. **Check Google Analytics**:
   - Go to your GA4 dashboard
   - Navigate to Reports > Real-time
   - You should see active users when testing

### Step 4: Additional Setup (Optional)

#### Enhanced Tracking
You can add more tracking throughout your app by importing the analytics utilities:

```javascript
import { trackEvent, trackPageView } from '../utils/analytics.js';

// Track custom events
trackEvent('button_click', {
  category: 'engagement',
  label: 'service_signup'
});

// Track page views
trackPageView('/services', 'Services Page');
```

#### Privacy Compliance
Consider adding a cookie consent banner for GDPR compliance:

```javascript
// Only initialize GA after user consent
if (userHasConsented) {
  initializeGA();
}
```

## Current Implementation Details

### Visitor Counter Logic
- **First visit**: Increments counter by 1
- **Return visits**: Only counts if more than 24 hours have passed
- **Session tracking**: Prevents multiple counts in same session
- **Storage keys**:
  - `petjio_visitor_count`: Total visitor count
  - `petjio_last_visit`: Timestamp of last visit
  - `petjio_session_visit`: Current session flag

### Events Being Tracked
1. **Page Views**: Footer component loads
2. **Newsletter Subscriptions**: Successful and failed attempts
3. **Visitor Count Updates**: When new visitors are counted
4. **Custom Events**: Can be extended for buttons, form submissions, etc.

### Analytics Data Available
- **Real-time visitors**: Current active users
- **Page views**: Total and unique page views
- **Events**: Newsletter signups, errors, custom interactions
- **Geographic data**: Where your visitors are from
- **Device data**: Mobile vs desktop usage
- **Traffic sources**: How visitors find your site

## Troubleshooting

### Common Issues

1. **Visitor count not updating**:
   - Check browser's localStorage
   - Clear storage and refresh to test
   - Ensure JavaScript is enabled

2. **Google Analytics not working**:
   - Verify your GA4 Measurement ID is correct
   - Check network tab for GA script loading
   - Ensure ad blockers aren't blocking GA

3. **Console errors**:
   - Check for browser compatibility issues
   - Verify all imports are correct

### Testing Commands

```javascript
// Test visitor counter in browser console
console.log(localStorage.getItem('petjio_visitor_count'));

// Test GA integration
window.gtag('event', 'test_event', { custom_parameter: 'test' });
```

## Security Notes

- **Client-side tracking**: Visitor count is client-side only and can be manipulated
- **Real analytics**: Use GA4 data for accurate visitor analytics
- **Privacy**: Consider implementing cookie consent for compliance
- **Data retention**: Configure GA4 data retention settings as needed

## Next Steps

1. **Replace the placeholder GA ID** with your real Measurement ID
2. **Test the implementation** on a staging environment
3. **Monitor GA4 dashboard** for incoming data
4. **Consider privacy compliance** requirements for your region
5. **Extend tracking** to other components as needed

## Support

For Google Analytics support:
- [GA4 Setup Guide](https://support.google.com/analytics/answer/9304153)
- [Event Tracking Documentation](https://developers.google.com/analytics/devguides/collection/ga4/events)

For implementation questions, refer to the analytics utility functions in `src/utils/analytics.js`.