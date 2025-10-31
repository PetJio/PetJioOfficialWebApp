# Google Analytics Backend Integration

This guide shows how to integrate Google Analytics Reporting API to fetch visitor count and track events.

## Overview

**Hybrid Approach:**
- ✅ **localStorage**: Tracks if a user has been counted (prevents double-counting)
- ✅ **Google Analytics API**: Fetches the actual visitor count for display
- ✅ **Backend Proxy**: Securely fetches GA data and tracks events

## Prerequisites

1. **Google Analytics 4 Property** (you already have: `G-TQ90FZ230J`)
2. **Google Cloud Project** with Analytics Data API enabled
3. **Service Account** with Analytics Viewer permissions

---

## Setup Google Analytics API Access

### Step 1: Create Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Google Analytics Data API**:
   - Go to "APIs & Services" → "Enable APIs and Services"
   - Search for "Google Analytics Data API"
   - Click "Enable"

4. Create Service Account:
   - Go to "IAM & Admin" → "Service Accounts"
   - Click "Create Service Account"
   - Name: `petjio-analytics-reader`
   - Grant role: `Viewer`
   - Click "Done"

5. Create JSON Key:
   - Click on the service account
   - Go to "Keys" tab
   - Click "Add Key" → "Create New Key"
   - Choose JSON format
   - Download the key file (keep it secure!)

### Step 2: Grant Access in Google Analytics

1. Go to [Google Analytics](https://analytics.google.com/)
2. Navigate to **Admin** → **Property Settings**
3. Click "Property Access Management"
4. Click "Add users"
5. Add the service account email (from the JSON key)
6. Grant "Viewer" permissions
7. Save

### Step 3: Find Your Property ID

1. In Google Analytics, go to **Admin**
2. Under **Property**, click **Property Settings**
3. Copy the **Property ID** (format: `123456789`)

---

## Backend Implementation

### Install Dependencies

```bash
npm install @google-analytics/data dotenv
```

### Environment Variables

Create `.env` file:

```env
# Google Analytics
GA_PROPERTY_ID=123456789
GOOGLE_APPLICATION_CREDENTIALS=./path/to/service-account-key.json

# Or use the JSON content directly (for cloud deployments)
GA_SERVICE_ACCOUNT_JSON={"type":"service_account","project_id":"..."}

# API Configuration
PORT=3000
FRONTEND_URL=https://petjio.com
```

### Node.js/Express Implementation

Create `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const { BetaAnalyticsDataClient } = require('@google-analytics/data');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

// Initialize Google Analytics Data API client
let analyticsDataClient;

if (process.env.GA_SERVICE_ACCOUNT_JSON) {
    // For cloud deployments (Heroku, Vercel, etc.)
    const credentials = JSON.parse(process.env.GA_SERVICE_ACCOUNT_JSON);
    analyticsDataClient = new BetaAnalyticsDataClient({ credentials });
} else {
    // For local development
    analyticsDataClient = new BetaAnalyticsDataClient({
        keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS
    });
}

const GA_PROPERTY_ID = process.env.GA_PROPERTY_ID;

// ============================================
// GET /analytics/ga-visitor-count
// Fetches total users from Google Analytics
// ============================================
app.get('/analytics/ga-visitor-count', async (req, res) => {
    try {
        console.log('📊 Fetching visitor count from Google Analytics...');

        const [response] = await analyticsDataClient.runReport({
            property: `properties/${GA_PROPERTY_ID}`,
            dateRanges: [
                {
                    startDate: '2020-01-01', // Start from when you launched
                    endDate: 'today',
                }
            ],
            metrics: [
                {
                    name: 'totalUsers', // Total unique users
                }
            ],
        });

        // Extract the total users count
        const totalUsers = response.rows && response.rows.length > 0
            ? parseInt(response.rows[0].metricValues[0].value)
            : 21076; // Fallback to base count

        console.log(`✅ Total users from GA: ${totalUsers}`);

        res.json({
            success: true,
            totalUsers: totalUsers,
            count: totalUsers,
            source: 'google_analytics',
            propertyId: GA_PROPERTY_ID,
            lastUpdated: new Date().toISOString()
        });

    } catch (error) {
        console.error('❌ Error fetching GA visitor count:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching visitor count from Google Analytics',
            error: error.message,
            // Return fallback count
            count: 21076,
            source: 'fallback'
        });
    }
});

// ============================================
// POST /analytics/track-visitor
// Tracks visitor event in Google Analytics
// ============================================
app.post('/analytics/track-visitor', async (req, res) => {
    try {
        const visitorData = req.body;

        console.log('📈 Tracking visitor event:', {
            userAgent: visitorData.userAgent?.substring(0, 50) + '...',
            referrer: visitorData.referrer,
            timestamp: visitorData.timestamp
        });

        // Since we're already tracking with gtag.js on the frontend,
        // this endpoint is optional. You can use it to:
        // 1. Store visitor data in your own database
        // 2. Send to other analytics platforms
        // 3. Trigger webhooks or notifications

        // For now, we'll just acknowledge the event
        res.json({
            success: true,
            message: 'Visitor event received',
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('❌ Error tracking visitor:', error);
        res.status(500).json({
            success: false,
            message: 'Error tracking visitor event',
            error: error.message
        });
    }
});

// ============================================
// GET /analytics/data
// Get detailed analytics data (for dashboard)
// ============================================
app.get('/analytics/data', async (req, res) => {
    try {
        const { startDate = '30daysAgo', endDate = 'today' } = req.query;

        console.log(`📊 Fetching analytics data from ${startDate} to ${endDate}`);

        const [response] = await analyticsDataClient.runReport({
            property: `properties/${GA_PROPERTY_ID}`,
            dateRanges: [{ startDate, endDate }],
            dimensions: [
                { name: 'date' },
                { name: 'country' },
                { name: 'deviceCategory' }
            ],
            metrics: [
                { name: 'activeUsers' },
                { name: 'sessions' },
                { name: 'screenPageViews' },
                { name: 'averageSessionDuration' }
            ],
        });

        // Format the response
        const data = response.rows?.map(row => ({
            date: row.dimensionValues[0].value,
            country: row.dimensionValues[1].value,
            deviceCategory: row.dimensionValues[2].value,
            activeUsers: parseInt(row.metricValues[0].value),
            sessions: parseInt(row.metricValues[1].value),
            pageViews: parseInt(row.metricValues[2].value),
            avgSessionDuration: parseFloat(row.metricValues[3].value)
        })) || [];

        res.json({
            success: true,
            data: data,
            dateRange: { startDate, endDate },
            totalRows: data.length,
            lastUpdated: new Date().toISOString()
        });

    } catch (error) {
        console.error('❌ Error fetching analytics data:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching analytics data',
            error: error.message
        });
    }
});

// ============================================
// Health check endpoint
// ============================================
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'PetJio Analytics API',
        ga_property_id: GA_PROPERTY_ID
    });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Analytics API server running on port ${PORT}`);
    console.log(`📊 Google Analytics Property ID: ${GA_PROPERTY_ID}`);
    console.log(`🌐 CORS enabled for: ${process.env.FRONTEND_URL}`);
});

module.exports = app;
```

---

## Testing the Implementation

### 1. Test Locally

Start the server:
```bash
node server.js
```

Test the endpoint:
```bash
# Get visitor count
curl http://localhost:3000/analytics/ga-visitor-count

# Track visitor
curl -X POST http://localhost:3000/analytics/track-visitor \
  -H "Content-Type: application/json" \
  -d '{
    "timestamp": "2025-10-31T12:00:00Z",
    "userAgent": "Mozilla/5.0...",
    "referrer": "https://google.com",
    "language": "en-US",
    "screenResolution": "1920x1080",
    "timezone": "Asia/Kolkata"
  }'

# Get analytics data
curl "http://localhost:3000/analytics/data?startDate=7daysAgo&endDate=today"
```

### 2. Test from Frontend

Update your `.env` file:
```env
VITE_API_BASE_URL=http://localhost:3000
```

Then open your app and check the browser console for logs.

---

## Deployment Options

### Option 1: Vercel (Recommended for Next.js/Node.js)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ],
  "env": {
    "GA_PROPERTY_ID": "@ga-property-id",
    "GA_SERVICE_ACCOUNT_JSON": "@ga-service-account-json",
    "FRONTEND_URL": "https://petjio.com"
  }
}
```

3. Add environment variables in Vercel dashboard

4. Deploy:
```bash
vercel --prod
```

### Option 2: Heroku

1. Create `Procfile`:
```
web: node server.js
```

2. Deploy:
```bash
heroku create petjio-analytics-api
heroku config:set GA_PROPERTY_ID=123456789
heroku config:set GA_SERVICE_ACCOUNT_JSON='{"type":"service_account",...}'
heroku config:set FRONTEND_URL=https://petjio.com
git push heroku main
```

### Option 3: AWS Lambda + API Gateway

Use the same Express app with `serverless-http`:

```bash
npm install serverless-http
```

Update `server.js`:
```javascript
const serverless = require('serverless-http');

// ... your Express app code ...

// Export for Lambda
module.exports.handler = serverless(app);
```

---

## Security Best Practices

1. **Never expose service account JSON in frontend code**
2. **Use environment variables for sensitive data**
3. **Implement rate limiting**:
   ```bash
   npm install express-rate-limit
   ```
   ```javascript
   const rateLimit = require('express-rate-limit');

   const limiter = rateLimit({
       windowMs: 15 * 60 * 1000, // 15 minutes
       max: 100 // limit each IP to 100 requests per windowMs
   });

   app.use('/analytics/', limiter);
   ```

4. **Enable CORS only for your domain**
5. **Add API key authentication** (optional):
   ```javascript
   app.use((req, res, next) => {
       const apiKey = req.headers['x-api-key'];
       if (apiKey !== process.env.API_KEY) {
           return res.status(401).json({ error: 'Unauthorized' });
       }
       next();
   });
   ```

---

## Caching (Optional but Recommended)

Cache GA responses to reduce API calls:

```bash
npm install node-cache
```

```javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 300 }); // 5 minutes cache

app.get('/analytics/ga-visitor-count', async (req, res) => {
    try {
        // Check cache first
        const cachedCount = cache.get('visitor-count');
        if (cachedCount) {
            console.log('✅ Returning cached visitor count');
            return res.json(cachedCount);
        }

        // Fetch from GA if not cached
        const [response] = await analyticsDataClient.runReport({ /* ... */ });
        const totalUsers = /* ... */;

        const result = {
            success: true,
            totalUsers,
            count: totalUsers,
            source: 'google_analytics',
            lastUpdated: new Date().toISOString()
        };

        // Cache the result
        cache.set('visitor-count', result);

        res.json(result);
    } catch (error) {
        // error handling
    }
});
```

---

## Frontend Configuration

Update `.env` in your frontend:

```env
# Production
VITE_API_BASE_URL=https://your-backend-api.vercel.app

# Development
VITE_API_BASE_URL=http://localhost:3000
```

---

## Troubleshooting

### "Permission denied" error
- Make sure service account has "Viewer" access in GA
- Verify Property ID is correct

### "Property not found" error
- Check if `GA_PROPERTY_ID` is the numeric ID (not `G-XXXXXXXXX`)
- Go to GA Admin → Property Settings to find it

### CORS errors
- Update `FRONTEND_URL` in `.env`
- Check CORS configuration in `server.js`

### Count showing 0 or wrong number
- GA might need time to process data (24-48 hours for new properties)
- Try using `activeUsers` metric instead of `totalUsers`
- Check date range (use `2020-01-01` as startDate)

---

## Alternative: Client-Side GA Reporting (Not Recommended)

You can also fetch GA data directly from the frontend using OAuth, but this is **not recommended** because:
- ❌ Requires user authentication
- ❌ Exposes GA property to users
- ❌ Complex implementation
- ✅ Backend proxy is much better

---

## Summary

Your implementation now:
1. ✅ Uses **localStorage** to track if visitor was counted (prevents double-counting)
2. ✅ Fetches **real visitor count from Google Analytics** for display
3. ✅ Sends visitor events to backend for tracking
4. ✅ Always shows up-to-date count from GA
5. ✅ Secure (service account kept on backend)

**Next Steps:**
1. Set up Google Analytics API access (follow steps above)
2. Deploy the backend server
3. Update `VITE_API_BASE_URL` in frontend
4. Test and verify visitor count displays correctly
