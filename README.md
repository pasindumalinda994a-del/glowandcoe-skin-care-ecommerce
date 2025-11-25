# Valcena E-commerce Platform

A modern, luxury skincare e-commerce platform built with React, Vite, and Firebase.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
# Edit .env.local with your Firebase credentials

# Start development server
npm run dev
```

## 📚 Documentation

For setup instructions, refer to the Firebase Console documentation.

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS
- **Database:** Firebase Firestore + Storage
- **Auth:** Firebase Authentication
- **Animations:** GSAP, Lenis
- **Icons:** Lucide React, React Icons

## 📦 Project Structure

```
Project7-Valcena/
├── src/
│   ├── components/       # UI components
│   ├── pages/           # Page components
│   ├── services/        # Firebase services
│   ├── context/         # React contexts
│   ├── data/            # Sample/fallback data
│   └── assets/          # Images, fonts, etc.
├── public/              # Static assets
└── README.md           # Documentation
```

## ⚡ Features

- ✅ Product catalog with categories
- ✅ Shopping cart functionality
- ✅ Admin dashboard for product management
- ✅ Firebase authentication
- ✅ Image upload/management
- ✅ Responsive design
- ✅ Smooth animations

## 🔐 Environment Variables

### Frontend (.env.local)
```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

## 🎯 Current Status

**Database:** ✅ Configured and ready
**Frontend:** ✅ Production-ready
**Security:** ✅ Configured

## 🚀 Deployment

### Quick Deploy to Hostinger

1. **Build production files:**
   ```bash
   npm run build
   ```

2. **Upload to Hostinger:**
   - Upload ALL contents from `dist/` folder to `public_html/`
   - `.htaccess` file is already included
   - No backend server needed!

3. **Configure Firebase:**
   - Add your domain to Firebase Authorized Domains
   - Set security rules in Firebase Console

**That's it! Your site is live!** 🎉

## 📝 License

Private project - M ZONE PC Solutions
