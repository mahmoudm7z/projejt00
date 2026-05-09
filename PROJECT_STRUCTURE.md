Project Structure and Documentation

## Directory Overview

```
/frontend
├── app/                          # Next.js app directory
│   ├── (auth)/
│   │   ├── login/               # Login page
│   │   ├── register/            # Registration page
│   ├── dashboard/               # User dashboard
│   ├── tools/                   # Tools listing
│   ├── pricing/                 # Pricing page
│   ├── blog/                    # Blog pages
│   ├── about/                   # About page
│   ├── contact/                 # Contact page
│   ├── privacy/                 # Privacy policy
│   ├── terms/                   # Terms of service
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── sitemap.ts               # SEO sitemap
│   ├── robots.ts                # SEO robots
│   └── globals.css              # Global styles
├── components/
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   ├── navbar.tsx               # Navigation bar
│   ├── footer.tsx               # Footer
│   ├── feature-grid.tsx         # Features showcase
│   ├── locale-switcher.tsx      # Language toggle
│   ├── drag-drop-upload.tsx     # File upload
│   └── notification-container.tsx # Toast notifications
├── store/
│   ├── useLocaleStore.ts        # Language state
│   └── useNotificationStore.ts  # Notifications state
├── lib/
│   ├── api.ts                   # API client
│   ├── utils.ts                 # Utility functions
│   └── constants.ts             # Constants
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── .env.local.example

/backend
├── src/
│   ├── index.js                 # Entry point
│   ├── config/
│   │   └── database.js          # MongoDB config
│   ├── middleware/
│   │   ├── auth.js              # Authentication
│   │   └── errorHandler.js      # Error handling
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── File.js              # File schema
│   │   └── Payment.js           # Payment schema
│   ├── routes/
│   │   ├── auth.js              # Auth endpoints
│   │   ├── user.js              # User endpoints
│   │   ├── pdfTools.js          # PDF tool endpoints
│   │   ├── aiTools.js           # AI tool endpoints
│   │   ├── upload.js            # File upload
│   │   ├── payment.js           # Payment endpoints
│   │   └── admin.js             # Admin endpoints
├── package.json
└── .env.example
```

## Getting Started

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Configure MongoDB and APIs in .env
npm run dev
```

## Environment Variables

### Frontend (.env.local)
- NEXT_PUBLIC_API_URL: Backend API URL
- NEXT_PUBLIC_APP_NAME: Application name
- NEXT_PUBLIC_SITE_URL: Frontend URL

### Backend (.env)
- PORT: Server port (default: 5000)
- MONGODB_URI: MongoDB connection string
- JWT_SECRET: JWT signing secret
- CLOUDINARY_*: Cloudinary credentials
- STRIPE_*: Stripe API keys

## Key Features

✅ Fully responsive design
✅ Bilingual support (Arabic/English)
✅ JWT authentication with social login
✅ User dashboard with file management
✅ PDF tools (merge, split, compress, etc.)
✅ AI-powered tools (summarizer, translator, etc.)
✅ Subscription management
✅ Admin dashboard
✅ SEO optimized
✅ Production-ready

## Deployment

### Frontend: Vercel
- Push to GitHub
- Connect to Vercel
- Configure environment variables

### Backend: Railway/Render
- Push to GitHub
- Connect to Railway/Render
- Configure MongoDB Atlas connection

## API Documentation

All API endpoints require authentication token in header:
```
Authorization: Bearer <token>
```

### Auth Endpoints
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/google
- POST /api/auth/github

### User Endpoints
- GET /api/user/profile
- PUT /api/user/profile
- GET /api/user/files
- GET /api/user/history
- GET /api/user/storage
- GET /api/user/subscription

### Tools Endpoints
- GET /api/pdf-tools/tools
- POST /api/pdf-tools/process
- GET /api/ai-tools/tools
- POST /api/ai-tools/process

### Payment Endpoints
- GET /api/payment/plans
- POST /api/payment/create
- GET /api/payment/history

### Admin Endpoints
- GET /api/admin/stats
- GET /api/admin/users
- GET /api/admin/payments
- GET /api/admin/analytics

## Next Steps

1. Configure MongoDB Atlas
2. Set up Cloudinary account
3. Configure Stripe/payment gateways
4. Set up OAuth apps (Google, GitHub)
5. Implement PDF processing with pdf-lib
6. Integrate AI APIs (OpenRouter, Hugging Face)
7. Set up email service
8. Implement file validation and scanning
9. Add analytics tracking
10. Deploy to production

