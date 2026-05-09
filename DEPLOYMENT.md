# DEPLOYMENT GUIDE

This guide walks you through deploying PDFAI to production.

## 🔑 Prerequisites

- GitHub account
- Vercel account (frontend)
- Railway/Render account (backend)
- MongoDB Atlas account
- Cloudinary account
- Stripe account

## 📋 Pre-Deployment Checklist

### Security
- [ ] Change all default credentials
- [ ] Set strong JWT_SECRET
- [ ] Enable HTTPS everywhere
- [ ] Configure CORS properly
- [ ] Enable rate limiting
- [ ] Set up firewall rules
- [ ] Review API endpoint security

### Performance
- [ ] Optimize images
- [ ] Enable gzip compression
- [ ] Set up CDN
- [ ] Configure caching headers
- [ ] Minify CSS/JS
- [ ] Test page speed (90+ target)
- [ ] Enable lazy loading

### Content & SEO
- [ ] Update sitemap.xml
- [ ] Configure robots.txt
- [ ] Add meta descriptions
- [ ] Test OpenGraph tags
- [ ] Verify canonical URLs
- [ ] Check mobile responsiveness
- [ ] Test social sharing

### Testing
- [ ] Run all tests
- [ ] Test API endpoints
- [ ] Verify email sending
- [ ] Test payment flow
- [ ] Check file uploads
- [ ] Test OAuth flows
- [ ] Cross-browser testing

## 🚀 Frontend Deployment (Vercel)

### Step 1: Prepare Code
```bash
# Ensure all code is committed
git add .
git commit -m "Final production build"
git push origin main
```

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select Next.js as framework

### Step 3: Configure Environment
In Vercel dashboard:
1. Go to Settings → Environment Variables
2. Add variables:
```
NEXT_PUBLIC_API_URL=https://api.pdfai.com/api
NEXT_PUBLIC_APP_NAME=PDFAI
NEXT_PUBLIC_SITE_URL=https://pdfai.com
```

### Step 4: Optimize Build
```
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

### Step 5: Deploy
1. Click "Deploy"
2. Wait for build to complete
3. Verify deployment at provided URL

## 🔧 Backend Deployment (Railway)

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project

### Step 2: Add MongoDB Service
1. Click "Add MongoDB"
2. Accept defaults
3. Copy connection string

### Step 3: Add Node.js Service
1. Click "Add Service"
2. Create "Empty Service"
3. Connect GitHub repository
4. Set root directory: `backend`

### Step 4: Configure Environment
In Railway dashboard:
```
PORT=5000
NODE_ENV=production
MONGODB_URI=<copied_connection_string>

JWT_SECRET=<strong_secret_key>
JWT_EXPIRE=7d

CLOUDINARY_NAME=<your_name>
CLOUDINARY_KEY=<your_key>
CLOUDINARY_SECRET=<your_secret>

STRIPE_SECRET_KEY=<your_stripe_key>
STRIPE_WEBHOOK_SECRET=<webhook_secret>

OPENROUTER_API_KEY=<your_key>
HUGGINGFACE_API_KEY=<your_key>

FRONTEND_URL=https://pdfai.com
```

### Step 5: Build Settings
```
Build Command: npm install
Start Command: npm start
```

### Step 6: Monitor Logs
1. Click "Deployments"
2. Check build logs
3. Verify service is running

## 📦 Database (MongoDB Atlas)

### Step 1: Create Cluster
1. Go to [mongodb.com/cloud](https://mongodb.com/cloud)
2. Create new cluster
3. Choose free tier or paid plan

### Step 2: Configure Access
1. Create database user
2. Add IP address to whitelist
3. Generate connection string

### Step 3: Connect Backend
1. Copy connection string
2. Add to Railway environment as MONGODB_URI
3. Test connection

## 📸 Cloud Storage (Cloudinary)

### Step 1: Create Account
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Verify email
3. Complete profile

### Step 2: Get Credentials
1. Go to Dashboard
2. Copy Cloud Name
3. Generate API Key and Secret
4. Keep these secure!

### Step 3: Configure Backend
Add to environment:
```
CLOUDINARY_NAME=<your_cloud_name>
CLOUDINARY_KEY=<your_api_key>
CLOUDINARY_SECRET=<your_api_secret>
```

## 💳 Payment Setup (Stripe)

### Step 1: Create Stripe Account
1. Sign up at [stripe.com](https://stripe.com)
2. Verify business info
3. Complete setup

### Step 2: Get API Keys
1. Go to Dashboard
2. Click "Developers"
3. Copy Secret Key and Publishable Key

### Step 3: Add Webhook
1. Go to Webhooks
2. Add endpoint: `https://api.pdfai.com/api/webhooks/stripe`
3. Select events: `charge.succeeded`, `charge.failed`
4. Copy signing secret

### Step 4: Configure Backend
```
STRIPE_SECRET_KEY=<secret_key>
STRIPE_WEBHOOK_SECRET=<webhook_secret>
```

## 🌐 Domain Setup

### Step 1: Buy Domain
- Namecheap, GoDaddy, or Cloudflare

### Step 2: Connect to Vercel
1. In Vercel Dashboard
2. Go to Project Settings
3. Click "Domains"
4. Add your domain
5. Follow DNS setup instructions

### Step 3: SSL/HTTPS
- Vercel auto-generates SSL certificate
- Wait for DNS propagation (24-48 hours)

## 📊 Monitoring & Analytics

### Google Analytics
1. Create property
2. Add tracking code to frontend
3. Monitor user behavior

### Sentry (Error Tracking)
1. Create account
2. Create project
3. Add SDK to backend and frontend
4. Monitor errors in real-time

### Better Stack (Uptime)
1. Create uptime checks
2. Monitor API endpoints
3. Get alerts on downtime

## 🔄 CI/CD Pipeline

### GitHub Actions Setup
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## 🧪 Post-Deployment Testing

### Functionality Tests
- [ ] Register new account
- [ ] Log in with email
- [ ] Test Google OAuth
- [ ] Upload file
- [ ] Process file with tool
- [ ] Make payment
- [ ] Access dashboard
- [ ] Admin panel

### Performance Tests
- [ ] Run Google PageSpeed
- [ ] Check Core Web Vitals
- [ ] Test load time
- [ ] Mobile responsiveness
- [ ] API response time

### Security Tests
- [ ] HTTPS on all pages
- [ ] CSP headers present
- [ ] No exposed secrets
- [ ] Rate limiting works
- [ ] CORS configured

## 📈 Scaling

### Frontend Scaling
- Vercel handles auto-scaling
- Monitor usage metrics
- Upgrade plan if needed

### Backend Scaling
- Use horizontal scaling on Railway
- Add more Node.js instances
- Monitor CPU/memory usage
- Consider load balancing

### Database Scaling
- MongoDB auto-scaling
- Monitor connections
- Optimize indexes
- Consider sharding for large data

## 🚨 Disaster Recovery

### Backups
```bash
# MongoDB backup
mongodump --uri "mongodb+srv://..." --out ./backup

# Restore
mongorestore --uri "mongodb+srv://..." ./backup
```

### Health Checks
- Set up uptime monitoring
- Configure alerts
- Test failover procedures
- Document recovery steps

## 📞 Support

For issues:
1. Check Railway/Vercel logs
2. Review Sentry error tracking
3. Test locally first
4. Contact support teams

---

**Deployment Complete! Your PDFAI platform is live! 🎉**
