# Agrolink-FullStack_Frontend_project
Agrolink FullStack Frontend Project
# 🌾 Agrolink

<div align="center">

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project/releases)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![Last Commit](https://img.shields.io/badge/last%20commit-December%202024-orange)](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project/commits/main)

**Connecting Farmers to Markets, Digitally.**

[Live Demo](https://agrolink-demo.vercel.app) · [Report Bug](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project/issues) · [Request Feature](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project/issues)

</div>

---

## 📋 Table of Contents

- [About The Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Integration](#api-integration)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [License](#license)
- [Contact](#contact)

---

## 🌱 About The Project

Agrolink is a comprehensive full-stack agriculture marketplace platform designed to bridge the gap between farmers, buyers, and suppliers. Our mission is to empower agricultural communities by providing a digital infrastructure for seamless trade, transparent pricing, and efficient supply chain management.

### Target Users
- **Farmers**: List produce, track inventory, and connect directly with buyers
- **Buyers**: Source fresh produce directly from farms with verified quality
- **Suppliers**: Manage agricultural inputs (seeds, fertilizers, equipment)
- **Administrators**: Oversee platform operations and user management

---

## ✨ Key Features

- 🔐 **Secure Authentication** - JWT-based auth with role-based access control
- 🛒 **Digital Marketplace** - Browse, search, and filter agricultural products
- 📊 **Real-time Dashboard** - Analytics for sales, inventory, and orders
- 💳 **Integrated Payments** - Secure payment gateway integration
- 📱 **Responsive Design** - Mobile-first approach for rural connectivity
- 🔔 **Smart Notifications** - Real-time updates on orders and market prices
- 🗺️ **Location Services** - GPS-based delivery tracking and regional filtering
- 📈 **Price Analytics** - Historical pricing data and market trends

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 18](https://reactjs.org/) - Component-based UI library
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) / Context API
- **Routing**: [React Router v6](https://reactrouter.com/) - Declarative routing
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **UI Components**: [Material-UI](https://mui.com/) / Headless UI
- **HTTP Client**: [Axios](https://axios-http.com/) - Promise-based HTTP client
- **Forms**: [React Hook Form](https://react-hook-form.com/) with Yup validation
- **Charts**: [Recharts](https://recharts.org/) - Data visualization

### Build Tools & Development
- **Bundler**: [Vite](https://vitejs.dev/) - Next generation frontend tooling
- **Linter**: ESLint with Airbnb configuration
- **Formatter**: Prettier
- **Testing**: Jest + React Testing Library
- **Type Checking**: PropTypes / TypeScript (optional)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- **Node.js** >= 16.0.0 (LTS recommended)
- **npm** >= 8.0.0 or **yarn** >= 1.22.0
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project.git
   cd Agrolink-FullStack_Frontend_project
   ```

   ```bash
   npm install
   # or
   yarn install
   ```

   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration (see [Environment Variables](#environment-variables))

   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The application will be available at `http://localhost:5173`

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_API_TIMEOUT=30000

# Authentication
VITE_JWT_SECRET=your_jwt_secret_key
VITE_TOKEN_EXPIRY=7d

# Third-party Services
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Payment Gateway (Razorpay/Stripe)
VITE_RAZORPAY_KEY_ID=rzp_test_your_key_id
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key

# Maps & Location
VITE_GOOGLE_MAPS_API_KEY=your_maps_api_key

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_MAINTENANCE_MODE=false
```

> ⚠️ **Security Note**: Never commit `.env` files to version control. The repository includes `.env.example` for reference only.

---

## ⚙️ Configuration

### API Endpoints

The application expects a REST API running at the configured `VITE_API_BASE_URL`. Key endpoints consumed:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/login` | POST | User authentication |
| `/auth/register` | POST | New user registration |
| `/products` | GET | Fetch product listings |
| `/products/:id` | GET | Product details |
| `/orders` | POST | Create new order |
| `/orders/:id` | GET | Order details |
| `/user/profile` | GET/PUT | User profile management |
| `/dashboard/stats` | GET | Analytics data |

### Authentication Flow

1. User submits credentials → Backend validates → Returns JWT
2. Token stored in `localStorage` (or secure httpOnly cookies if configured)
3. Axios interceptors attach token to subsequent requests
4. Protected routes verify token validity via `PrivateRoute` component

---

## 📸 Usage

### Dashboard Overview
![Dashboard Screenshot](docs/screenshots/dashboard.png)
*Real-time analytics showing sales trends, inventory levels, and recent orders*

### Product Marketplace
![Marketplace Screenshot](docs/screenshots/marketplace.png)
*Browse agricultural products with advanced filtering and search capabilities*

### Order Management
![Orders Screenshot](docs/screenshots/orders.png)
*Track order status from placement to delivery with real-time updates*

> 📁 **Note**: Place screenshots in `docs/screenshots/` directory. For GIF demonstrations, use `docs/demo/`.

---

## 🔌 API Integration

### Setup

The frontend uses Axios instance configured in `src/services/api.js`:

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: import.meta.env.VITE_API_TIMEOUT || 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### Error Handling

Global error handling is implemented via Axios response interceptors and React Error Boundaries. Common HTTP status codes:
- `401 Unauthorized`: Redirect to login
- `403 Forbidden`: Show permission denied message
- `500 Server Error`: Display user-friendly error message

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

This creates a `dist/` folder with optimized static assets.

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`
3. Or connect GitHub repository to Vercel for automatic deployments

### Deploy to Netlify

1. Build: `npm run build`
2. Deploy: `netlify deploy --prod --dir=dist`
3. Or drag `dist` folder to Netlify Drop

### Environment Variables in Production

Set environment variables in your hosting platform dashboard:
- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Build & Deploy → Environment
- **Firebase**: `firebase functions:config:set`

---

## 📁 Project Structure

```
Agrolink-FullStack_Frontend_project/
├── public/                 # Static assets
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── assets/            # Images, fonts, global styles
│   ├── components/        # Reusable UI components
│   │   ├── common/        # Buttons, Inputs, Cards
│   │   ├── layout/        # Header, Footer, Sidebar
│   │   └── forms/         # Form-specific components
│   ├── pages/             # Route-level components
│   │   ├── Home/
│   │   ├── Dashboard/
│   │   ├── Products/
│   │   ├── Orders/
│   │   └── Auth/
│   ├── hooks/             # Custom React hooks
│   ├── context/           # React Context providers
│   ├── redux/             # Redux store, slices, actions
│   ├── services/          # API calls and external services
│   ├── utils/             # Helper functions, validators
│   ├── constants/         # App constants, config
│   ├── routes/            # Route definitions
│   ├── styles/            # Global CSS, Tailwind config
│   ├── App.jsx
│   └── main.jsx
├── tests/                 # Test files
├── docs/                  # Documentation, screenshots
├── .env.example           # Environment template
├── .eslintrc.js
├── .prettierrc
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Branch Naming Convention
- `feature/description` - New features
- `bugfix/description` - Bug fixes
- `hotfix/description` - Critical production fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring

### Commit Message Standards
Follow [Conventional Commits](https://www.conventionalcommits.org/):
```
feat: add user authentication
fix: resolve dashboard loading issue
style: format code with prettier
refactor: optimize product listing query
test: add unit tests for auth hook
```

### Pull Request Process
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request with detailed description
6. Ensure CI checks pass and request review from maintainers

---

## 🛠️ Troubleshooting

### Common Issues

#### CORS Errors
**Problem**: `Access-Control-Allow-Origin` errors when calling API
**Solution**: 
- Ensure backend has CORS enabled for your frontend URL
- Check `VITE_API_BASE_URL` points to correct backend URL
- For development, backend should allow `http://localhost:5173`

#### Environment Variables Not Loading
**Problem**: `import.meta.env` returns undefined
**Solution**:
- Variables must start with `VITE_` prefix
- Restart dev server after editing `.env`
- Check `.env` file is in project root (not src/)

#### Build Failures
**Problem**: `npm run build` fails with memory errors
**Solution**:
```bash
export NODE_OPTIONS="--max-old-space-size=4096"
```

#### Module Not Found Errors
**Problem**: Cannot resolve components or paths
**Solution**:
- Check `jsconfig.json` or `vite.config.js` for path aliases
- Ensure case sensitivity matches (Linux is case-sensitive)
- Run `npm install` to ensure dependencies are installed

#### Authentication Issues
**Problem**: Token not persisting or 401 errors
**Solution**:
- Check browser LocalStorage in DevTools → Application
- Verify JWT secret matches between frontend and backend
- Check token expiry time in environment variables

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📞 Contact

**Ankush** - [@Ankush321](https://github.com/Ankush321-collab) - ankush@example.com

Project Link: [https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project)

### Support

- 💬 [Discussions](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project/discussions) - General questions and ideas
- 🐛 [Issues](https://github.com/Ankush321-collab/Agrolink-FullStack_Frontend_project/issues) - Bug reports and feature requests
- 📧 Email: support@agrolink.com

---

<div align="center">

**[⬆ Back to Top](#-agrolink)**

Made with ❤️ and 🌾 by the Agrolink Team

</div>
