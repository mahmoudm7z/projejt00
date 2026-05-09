# PDFAI - AI-Powered PDF & Tools Platform

A production-ready SaaS platform for PDF processing and AI-powered document automation, with full Arabic/English support, modern design, and enterprise features.

![Platform](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Node](https://img.shields.io/badge/Node-18%2B-green)
![React](https://img.shields.io/badge/React-18-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎯 Features

### PDF Tools
- **Conversions**: PDF↔Word, PDF↔JPG, PDF↔PNG, PDF↔Excel, PDF↔PowerPoint, HTML→PDF, PDF→Text
- **Editing**: Merge, Split, Compress, Rotate, Watermark, Unlock, Protect, Delete Pages, Reorder, Crop, Sign
- **OCR**: Arabic & English text extraction from PDFs and images

### AI Tools
- **Document**: PDF Summarizer, Chat with PDF, Resume Analyzer
- **Content**: Article Summarizer, Content Writer, Prompt Generator
- **Utilities**: CV Generator, Cover Letter Generator, AI Translator
- **Media**: Background Remover, Image Enhancer, Image to Cartoon

### Platform Features
- ✅ **Bilingual**: Full Arabic/English support with RTL
- ✅ **Authentication**: JWT + Google & GitHub OAuth
- ✅ **Dashboard**: User profile, file history, storage management
- ✅ **Admin Panel**: Analytics, user management, payment handling
- ✅ **Subscriptions**: Free, Premium, Enterprise plans
- ✅ **Payments**: Stripe, PayPal, Egyptian payment gateways
- ✅ **File Management**: Drag-drop upload, cloud storage, sharing
- ✅ **SEO**: Next.js SSR, sitemaps, structured data, mobile-first
- ✅ **Performance**: Optimized for 90+ PageSpeed score
- ✅ **Security**: JWT, HTTPS, rate limiting, file validation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Cloudinary account (optional, for file storage)
- Stripe account (for payments)

### Frontend Setup
```bash
# Clone repository
git clone <repo>
cd projejt00

# Install dependencies
npm install

# Setup environment
cp .env.local.example .env.local
# Edit .env.local with your API URL

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

### Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your credentials

# Run development server
npm run dev

# Build for production
npm start
```

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js 15 app router
├── components/             # Reusable React components
├── store/                  # Zustand state management
├── lib/                    # Utilities and API client
└── public/                 # Static assets

backend/
├── src/
│   ├── models/            # MongoDB schemas
│   ├── routes/            # Express endpoints
│   ├── middleware/        # Auth & error handling
│   ├── config/            # Database connection
│   └── index.js           # Server entry
```

## 🔧 Configuration

### Environment Variables

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=PDFAI
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Backend (.env)**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-pdf-tools

JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d

CLOUDINARY_NAME=your_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret

STRIPE_SECRET_KEY=your_stripe_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret

OPENROUTER_API_KEY=your_openrouter_key
HUGGINGFACE_API_KEY=your_huggingface_key
```

## 📚 API Documentation

### Authentication
```bash
# Register
POST /api/auth/register
Body: { username, email, password, confirmPassword }

# Login
POST /api/auth/login
Body: { email, password }

# Google OAuth
POST /api/auth/google
Body: { idToken }
```

### User Management
```bash
# Get Profile
GET /api/user/profile
Header: Authorization: Bearer <token>

# Update Profile
PUT /api/user/profile
Body: { username, profileImage }

# Get Files
GET /api/user/files

# Get Storage Info
GET /api/user/storage

# Get Subscription
GET /api/user/subscription
```

### Tools
```bash
# List PDF Tools
GET /api/pdf-tools/tools

# List AI Tools
GET /api/ai-tools/tools

# Process Tool
POST /api/pdf-tools/process
Body: { tool, options, file }
```

### Payments
```bash
# Get Plans
GET /api/payment/plans

# Create Payment
POST /api/payment/create
Body: { plan, paymentMethod }

# Get History
GET /api/payment/history
```

### Admin
```bash
# Get Stats
GET /api/admin/stats
Header: Authorization: Bearer <admin_token>

# List Users
GET /api/admin/users

# List Payments
GET /api/admin/payments

# Get Analytics
GET /api/admin/analytics
```

## 🎨 Design System

### Colors
- **Primary**: #2563eb (Brand Blue)
- **Secondary**: #0f172a (Dark)
- **Accent**: #06b6d4 (Cyan)

### Components
- **Button**: Multiple variants (default, outline, secondary)
- **Card**: Glassmorphism effect with soft shadow
- **Input**: Rounded with focus states
- **Navbar**: Sticky with responsive mobile menu
- **Footer**: Multi-column with contact info

### Animations
- Smooth page transitions (Framer Motion)
- Loading skeleton screens
- Progress bars for uploads
- Toast notifications

## 🚢 Deployment

### Frontend (Vercel)
```bash
# Push to GitHub
git push origin main

# Connect to Vercel
# - Select Next.js framework
# - Configure environment variables
# - Enable SEO optimization
```

### Backend (Railway/Render)
```bash
# Push to GitHub
git push origin main

# Deploy to Railway/Render
# - Select Node.js runtime
# - Add environment variables
# - Configure MongoDB connection
# - Set up webhooks for auto-deploy
```

## 📊 Performance Targets

- ✅ **PageSpeed**: 90+ score
- ✅ **Core Web Vitals**: All green
- ✅ **Mobile Friendly**: 100%
- ✅ **SEO Score**: 95+
- ✅ **Load Time**: < 2 seconds

## 🔐 Security

- JWT token-based authentication
- OAuth 2.0 integration
- HTTPS/SSL encryption
- Rate limiting (15 requests/15min)
- File validation and scanning
- CORS protection
- Helmet.js security headers
- Password hashing (bcrypt)

## 📱 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: All modern versions

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🆘 Support

- **Email**: support@pdfai.com
- **Issues**: GitHub Issues
- **Documentation**: See PROJECT_STRUCTURE.md

## 🙏 Acknowledgments

- Next.js team for amazing framework
- Tailwind CSS for utility-first design
- Framer Motion for smooth animations
- MongoDB for reliable database
- All contributors and supporters

---

**Made with ❤️ by the PDFAI Team**
