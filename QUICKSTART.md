# QUICK START GUIDE

Get PDFAI running in 5 minutes!

## Prerequisites
- Node.js 18+
- MongoDB Atlas free account
- Git

## 1️⃣ Frontend Setup (2 minutes)

```bash
# Navigate to project
cd projejt00

# Install dependencies
npm install

# Create .env.local
cp .env.local.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 2️⃣ Backend Setup (3 minutes)

```bash
# Navigate to backend


# Install dependencies

# Create .env
cp .env.example .env

# Add to .env:
# - MongoDB connection string
# - JWT secret key
# - API keys (optional for now)

# Start backend server
npm run dev
```

Server runs on [http://localhost:5000](http://localhost:5000)

## 3️⃣ Verify Setup

### Test Frontend
- [ ] Visit http://localhost:3000
- [ ] Toggle language (EN/AR)
- [ ] Click navigation links
- [ ] Scroll through page

### Test Backend
```bash
curl http://localhost:5000/api/health
```

Expected: `{"status":"ok","timestamp":"..."}`

## 🔧 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your-secret-key
```

## 📱 Features Available

- ✅ Bilingual interface (EN/AR)
- ✅ Responsive design
- ✅ Navigation menu
- ✅ Tools listing
- ✅ Pricing page
- ✅ Blog page
- ✅ Contact form
- ✅ Login/Register pages

## 🚀 Next Steps

1. **Configure MongoDB**
   - Create free cluster at mongodb.com
   - Add IP whitelist
   - Copy connection string
   - Update .env

2. **Add Features**
   - Implement file upload
   - Connect payment gateway
   - Setup email sending
   - Add authentication

3. **Deploy**
   - Push to GitHub
   - Deploy frontend to Vercel
   - Deploy backend to Railway
   - See DEPLOYMENT.md

## 📚 Documentation

- `README.md` - Full project overview
- `PROJECT_STRUCTURE.md` - Directory structure
- `DEPLOYMENT.md` - Production deployment
- `PRODUCTION_CHECKLIST.md` - Launch checklist

## 🆘 Troubleshooting

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Backend won't connect
```bash
# Check MongoDB connection
# Update MONGODB_URI in .env
# Verify IP is whitelisted in MongoDB Atlas
```

### Port already in use
```bash
# Frontend on different port
npm run dev -- -p 3001

# Backend on different port
PORT=5001 npm run dev
```

## 💡 Tips

- Use Chrome DevTools for frontend debugging
- Check terminal logs for backend errors
- Enable dark mode in browser to test design
- Test mobile view with Chrome DevTools

## ✨ Ready to Build!

You now have a working SaaS platform scaffold. Start customizing and building your features!

For detailed info, see the main README.md

**Happy coding! 🎉**
