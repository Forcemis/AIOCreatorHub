# Creator Hub — Vercel Ready App

Creator Hub is a Vite + React frontend prototype for a creator campaign platform.

## ✨ Features

- 🎯 Creator campaign marketplace
- 📋 Proof submission board
- 🏆 Creator leaderboard
- 📊 Dashboard stats
- 📱 Responsive landing page
- ⚡ Vite for fast dev experience
- ⬇️ SPA routing via `vercel.json`

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn

### Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev
```

## 🏗️ Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

The `dist/` folder is ready for deployment.

## 🌐 Deploy to Vercel

### Automatic Deployment (Recommended)

1. Push this repository to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click **Add New** → **Project**
4. Import your GitHub repository
5. Vercel auto-detects Vite and sets:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Click **Deploy**

### Manual Deployment with Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from project root
vercel
```

Follow the prompts to deploy.

### Environment Variables

If your app needs environment variables:

1. Create `.env.local` locally (git-ignored)
2. Add your variables
3. In Vercel Dashboard: **Settings** → **Environment Variables**
4. Add the same variables there
5. Redeploy for changes to take effect

## 🔧 Vite Configuration

The `vite.config.js` is set up for optimal production builds:

```js
- React plugin enabled
- ESNext target for modern browsers
- Terser minification
```

## 📁 Project Structure

```
.
├── index.html          # HTML entry point
├── package.json        # Dependencies
├── vite.config.js      # Vite config
├── vercel.json         # SPA rewrite rules
├── src/
│   ├── main.jsx       # React entry
│   ├── App.jsx        # Main app component
│   └── styles.css     # Global styles
└── dist/              # Build output (generated)
```

## 📦 Dependencies

- **React 18**: UI library
- **Vite**: Build tool & dev server
- **lucide-react**: Icon library

## 🎨 Next Steps

This is a clean frontend prototype. To extend:

- Connect **Supabase** for creator/brand accounts
- Add campaign CRUD dashboard
- Implement proof upload with storage
- Build review/approve workflow
- Integrate wallet login for rewards
- Add analytics tracking

## 📚 Learn More

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [Vercel Docs](https://vercel.com/docs)
- [Lucide React](https://lucide.dev/)

## 📝 License

MIT
