# Frontend - Intern Dashboard React Application

A modern React.js frontend application for the Intern Dashboard project, featuring authentication, dashboard analytics, and leaderboard functionality.

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Components Documentation](#components-documentation)
- [Routing](#routing)
- [State Management](#state-management)
- [Styling](#styling)
- [API Integration](#api-integration)
- [Development Guidelines](#development-guidelines)
- [Building for Production](#building-for-production)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## 🎯 Overview

The frontend is a single-page application (SPA) built with React.js that provides an intuitive interface for interns to:
- View their fundraising dashboard with personal statistics
- Track their referral codes and donations raised
- Monitor rewards and achievement progress
- Compare performance on the leaderboard
- Manage their profile and account settings

## ✨ Features

### 🔐 Authentication System
- **Login Page**: Simple email-based login with demo account options
- **Signup Page**: User registration with form validation
- **Persistent Sessions**: Automatic login state persistence using localStorage
- **Quick Demo Access**: One-click login for testing purposes

### 📊 Dashboard Analytics
- **Personal Stats Cards**: Visual display of key metrics
- **Donation Tracking**: Real-time donation amount display with currency formatting
- **Referral Code System**: Prominent display of unique referral codes
- **Progress Indicators**: Goal progress with percentage calculations
- **Rewards Visualization**: Interactive rewards cards with unlock status

### 🏆 Leaderboard System
- **Top 3 Podium**: Special highlighting for top performers with medal icons
- **Full Rankings Table**: Complete sortable leaderboard with all participants
- **Statistics Overview**: Total participants, amounts raised, and averages
- **Real-time Updates**: Dynamic data fetching and display

### 🎨 User Experience
- **Responsive Design**: Mobile-first approach with tablet and desktop optimization
- **Modern UI**: Clean interface with gradient designs and smooth transitions
- **Loading States**: User-friendly loading indicators for all async operations
- **Error Handling**: Graceful error messages and fallback content
- **Navigation**: Intuitive routing with active state indicators

## 🛠️ Tech Stack

### Core Technologies
- **React** (v18.2.0): UI library for building user interfaces
- **React DOM** (v18.2.0): React renderer for web
- **React Router DOM** (v6.8.1): Client-side routing and navigation
- **JavaScript (ES6+)**: Modern JavaScript features

### HTTP & Data
- **Axios** (v1.6.0): Promise-based HTTP client for API calls
- **Local Storage**: Browser storage for session persistence

### Development Tools
- **React Scripts** (v5.0.1): Build tools and development server
- **Create React App**: Project bootstrapping and configuration
- **ESLint**: Code linting and style enforcement
- **Web Vitals**: Performance monitoring

### Styling
- **CSS3**: Modern CSS with Flexbox and Grid
- **Custom CSS**: Component-specific styling
- **Responsive Design**: Mobile-first media queries

## 🔧 Prerequisites

### System Requirements
- **Node.js**: Version 14.0 or higher
- **npm**: Version 6.0 or higher (comes with Node.js)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge

### Development Environment
- **Code Editor**: VS Code (recommended) with React extensions
- **Git**: For version control (optional)
- **Browser DevTools**: For debugging and testing

### Recommended VS Code Extensions
```
- ES7+ React/Redux/React-Native snippets
- Bracket Pair Colorizer
- Auto Rename Tag
- Prettier - Code formatter
- Simple React Snippets
```

## 📦 Installation

### Quick Setup
```bash
# Navigate to frontend directory
cd frontend

# Install all dependencies
npm install

# Verify installation
npm list --depth=0
```

### Manual Dependency Installation
```bash
# Core React dependencies
npm install react react-dom react-scripts

# Routing
npm install react-router-dom

# HTTP client
npm install axios

# Testing utilities (included with create-react-app)
npm install @testing-library/react @testing-library/jest-dom @testing-library/user-event

# Performance monitoring
npm install web-vitals
```

### Dependency Verification
Check that these packages are installed:
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.8.1",
  "axios": "^1.6.0",
  "react-scripts": "5.0.1"
}
```

## 🚀 Running the Application

### Development Server
```bash
# Start development server
npm start

# Alternative start command
npm run start
```

**Server Details:**
- **URL**: http://localhost:3000
- **Auto-reload**: Enabled (watches for file changes)
- **Port**: 3000 (configurable via PORT environment variable)

### Production Build
```bash
# Create optimized production build
npm run build

# Serve production build locally
npx serve -s build
```

### Testing
```bash
# Run test suite
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watchAll
```

### Code Quality
```bash
# Lint code
npm run lint

# Format code (if Prettier is configured)
npm run format
```

## 📁 Project Structure

```
frontend/
├── 📂 public/                    # Static assets
│   ├── 📄 index.html            # Main HTML template
│   ├── 📄 favicon.ico           # App icon
│   └── 📄 manifest.json         # PWA manifest
├── 📂 src/                      # Source code
│   ├── 📄 index.js              # App entry point
│   ├── 📄 index.css             # Global styles
│   ├── 📄 App.js                # Main app component
│   ├── 📄 App.css               # App-specific styles
│   ├── 📂 components/           # React components
│   │   ├── 📄 Navbar.js         # Navigation component
│   │   ├── 📄 Login.js          # Login page component
│   │   ├── 📄 Signup.js         # Registration component
│   │   ├── 📄 Dashboard.js      # Main dashboard
│   │   └── 📄 Leaderboard.js    # Rankings page
│   ├── 📂 hooks/                # Custom React hooks (future)
│   ├── 📂 utils/                # Utility functions (future)
│   ├── 📂 services/             # API service layer (future)
│   └── 📂 assets/               # Images, icons (future)
├── 📄 package.json              # Dependencies and scripts
├── 📄 package-lock.json         # Locked dependency versions
└── 📄 README.md                 # This file
```

### File Naming Conventions
- **Components**: PascalCase (e.g., `Dashboard.js`)
- **Utilities**: camelCase (e.g., `apiHelpers.js`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.js`)
- **Styles**: kebab-case (e.g., `component-name.css`)

## 🧩 Components Documentation

### App.js
**Purpose**: Main application component with routing logic

**Key Features**:
- User authentication state management
- Route protection and navigation
- localStorage integration for session persistence

**State**:
```javascript
const [user, setUser] = useState(null); // Current authenticated user
```

**Methods**:
- `handleLogin(userData)`: Stores user data and session
- `handleLogout()`: Clears user session and redirects

### Login.js
**Purpose**: User authentication interface

**Features**:
- Email-based login form
- Quick demo login buttons
- Form validation and error handling
- Loading states during authentication

**Props**: 
- `onLogin`: Function called on successful login

**Demo Accounts**:
```javascript
const demoAccounts = [
  { name: "John Doe", email: "john@example.com" },
  { name: "Jane Smith", email: "jane@example.com" },
  { name: "Sarah Wilson", email: "sarah@example.com" }
];
```

### Signup.js
**Purpose**: New user registration

**Features**:
- Multi-field registration form
- Password confirmation validation
- Real-time form validation
- Automatic login after signup

**Form Fields**:
- Full Name (required)
- Email (required, validated)
- Password (required)
- Confirm Password (required, must match)

### Dashboard.js
**Purpose**: Main user dashboard with analytics

**Features**:
- Personal statistics display
- Donation tracking with currency formatting
- Referral code highlighting
- Rewards system with visual progress
- Goal progress calculations

**Key Functions**:
```javascript
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};
```

### Leaderboard.js
**Purpose**: Rankings and competition display

**Features**:
- Top 3 podium with special styling
- Full rankings table
- Statistics calculations
- Rank-based styling and icons
- Real-time data updates

**Ranking Logic**:
```javascript
const getRankEmoji = (rank) => {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';  
  if (rank === 3) return '🥉';
  return `#${rank}`;
};
```

### Navbar.js
**Purpose**: Navigation and user controls

**Features**:
- Responsive navigation menu
- User welcome message
- Logout functionality
- Active route highlighting

## 🛣️ Routing

### Route Configuration
```javascript
// Protected routes (require authentication)
<Route path="/dashboard" element={<Dashboard user={user} />} />
<Route path="/leaderboard" element={<Leaderboard />} />

// Public routes (redirect if authenticated)
<Route path="/login" element={<Login onLogin={handleLogin} />} />
<Route path="/signup" element={<Signup onLogin={handleLogin} />} />

// Default redirect
<Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
```

### Navigation Guards
- **Authenticated Routes**: Redirect to login if no user session
- **Public Routes**: Redirect to dashboard if already logged in
- **Default Route**: Smart redirect based on authentication state

### Route Parameters
```javascript
// Future implementation for user-specific routes
<Route path="/dashboard/:userId" element={<Dashboard />} />
<Route path="/profile/:userId" element={<Profile />} />
```

## 🏪 State Management

### Local State (useState)
```javascript
// Authentication state in App.js
const [user, setUser] = useState(null);

// Loading states in components
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

// Form states
const [formData, setFormData] = useState({});
```

### Local Storage
```javascript
// Session persistence
localStorage.setItem('user', JSON.stringify(userData));
const savedUser = localStorage.getItem('user');

// Settings persistence (future)
localStorage.setItem('preferences', JSON.stringify(settings));
```

### Future State Management
For larger applications, consider:
- **Context API**: For global state without external libraries
- **Redux Toolkit**: For complex state management
- **Zustand**: Lightweight state management
- **React Query**: For server state management

## 🎨 Styling

### CSS Architecture
```css
/* Global styles in index.css */
body { /* Base styles */ }
.container { /* Layout container */ }
.card { /* Reusable card component */ }
.btn { /* Button styles */ }

/* Component-specific styles */
.dashboard-stats { /* Dashboard specific */ }
.leaderboard-table { /* Leaderboard specific */ }
```

### Responsive Design
```css
/* Mobile-first approach */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

/* Tablet and desktop */
@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }
}
```

### Design System
- **Colors**: Primary (#007bff), Success (#28a745), Warning (#ffc107), Danger (#dc3545)
- **Typography**: System fonts with fallbacks
- **Spacing**: 4px base unit (8px, 12px, 16px, 20px, 24px)
- **Border Radius**: 4px for buttons, 8px for cards
- **Shadows**: Subtle box-shadows for depth

### CSS Custom Properties
```css
:root {
  --primary-color: #007bff;
  --success-color: #28a745;
  --warning-color: #ffc107;
  --danger-color: #dc3545;
  --border-radius: 8px;
  --box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
```

## 🔌 API Integration

### API Service Configuration
```javascript
// Base URL configuration in development
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Axios configuration
import axios from 'axios';
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});
```

### API Endpoints
```javascript
// Authentication
POST /api/login
POST /api/signup

// Dashboard data
GET /api/dashboard/:userId

// Leaderboard
GET /api/leaderboard

// Health check
GET /api/health
```

### Error Handling
```javascript
const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    console.error('API Error:', error.response.data);
  } else if (error.request) {
    // Network error
    console.error('Network Error:', error.request);
  } else {
    // Other error
    console.error('Error:', error.message);
  }
};
```

### Loading States
```javascript
const [loading, setLoading] = useState(false);

const fetchData = async () => {
  setLoading(true);
  try {
    const response = await api.get('/api/data');
    setData(response.data);
  } catch (error) {
    handleApiError(error);
  } finally {
    setLoading(false);
  }
};
```

## 📝 Development Guidelines

### Code Style
```javascript
// Use functional components with hooks
const Dashboard = ({ user }) => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetchDashboardData();
  }, [user]);
  
  return (
    <div className="dashboard">
      {/* Component JSX */}
    </div>
  );
};

export default Dashboard;
```

### Component Best Practices
1. **Single Responsibility**: Each component should have one clear purpose
2. **Props Validation**: Use PropTypes or TypeScript for type checking
3. **Default Props**: Provide sensible defaults
4. **Consistent Naming**: Use descriptive, consistent names
5. **Extraction**: Extract reusable logic into custom hooks

### File Organization
```javascript
// Component file structure
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ComponentName.css'; // Component styles

const ComponentName = ({ prop1, prop2 }) => {
  // Hooks and state
  // Event handlers
  // Effects
  // Render logic
};

export default ComponentName;
```

### Performance Optimization
```javascript
// Memoization for expensive calculations
const expensiveValue = useMemo(() => {
  return calculateExpensiveValue(data);
}, [data]);

// Callback memoization
const handleClick = useCallback(() => {
  // Handle click
}, [dependency]);

// Component memoization
export default React.memo(ComponentName);
```

## 🏗️ Building for Production

### Build Process
```bash
# Create production build
npm run build

# Output location: build/
# Contains optimized and minified files
```

### Build Optimization
- **Code Splitting**: Automatic with React.lazy()
- **Tree Shaking**: Removes unused code
- **Minification**: CSS and JavaScript compression
- **Asset Optimization**: Image and font optimization

### Environment Variables
```bash
# .env.production
REACT_APP_API_URL=https://your-api-domain.com
REACT_APP_VERSION=1.0.0
```

### Deployment Options
1. **Netlify**: Drag and drop build folder
2. **Vercel**: Git-based deployment
3. **GitHub Pages**: Static hosting
4. **AWS S3**: Cloud storage hosting
5. **Firebase Hosting**: Google's hosting service

### Build Analysis
```bash
# Analyze bundle size
npm install -g source-map-explorer
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

## 🐛 Troubleshooting

### Common Development Issues

#### Port Already in Use
```bash
# Error: Something is already running on port 3000
# Solution: Use different port
PORT=3001 npm start

# Or kill process on port 3000
npx kill-port 3000
```

#### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force
```

#### Build Failures
```bash
# Increase memory limit for large builds
NODE_OPTIONS="--max-old-space-size=4096" npm run build

# Clean build cache
rm -rf build node_modules/.cache
npm run build
```

#### CORS Issues in Development
```javascript
// Add proxy to package.json
{
  "name": "frontend",
  "proxy": "http://localhost:5000",
  "dependencies": {...}
}
```

### Performance Issues
```javascript
// Debugging slow renders
import { Profiler } from 'react';

const onRenderCallback = (id, phase, actualDuration) => {
  console.log('Render performance:', { id, phase, actualDuration });
};

<Profiler id="Dashboard" onRender={onRenderCallback}>
  <Dashboard />
</Profiler>
```

### Debugging Tools
- **React Developer Tools**: Browser extension for React debugging
- **Redux DevTools**: State management debugging
- **Network Tab**: Monitor API calls
- **Console Logging**: Strategic console.log placement
- **Error Boundaries**: Catch and handle React errors

## 🤝 Contributing

### Development Workflow
1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/new-feature`
3. **Follow coding standards**
4. **Write tests** for new functionality
5. **Update documentation**
6. **Submit pull request**

### Code Review Checklist
- [ ] Code follows project style guidelines
- [ ] Components are properly documented
- [ ] No console errors or warnings
- [ ] Responsive design tested
- [ ] Accessibility considerations included
- [ ] Performance impact assessed

### Testing Guidelines
```javascript
// Component testing example
import { render, screen, fireEvent } from '@testing-library/react';
import Login from './Login';

test('renders login form', () => {
  render(<Login onLogin={jest.fn()} />);
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});

test('calls onLogin when form is submitted', () => {
  const mockLogin = jest.fn();
  render(<Login onLogin={mockLogin} />);
  
  fireEvent.click(screen.getByText(/login/i));
  expect(mockLogin).toHaveBeenCalled();
});
```

---

## 📞 Support

For frontend-specific issues:

1. **Check the browser console** for error messages
2. **Verify API connectivity** using Network tab
3. **Test in different browsers** for compatibility
4. **Check React DevTools** for component state
5. **Review this documentation** for configuration help

## 🎉 Next Steps

### Immediate Improvements
- Add PropTypes or TypeScript for type safety
- Implement error boundaries for better error handling
- Add loading skeletons for better UX
- Implement proper form validation

### Feature Enhancements
- Add user profile management
- Implement real-time notifications
- Add data visualization charts
- Create admin dashboard
- Add mobile app version

### Performance Optimizations
- Implement virtual scrolling for large lists
- Add service worker for offline functionality
- Optimize images and assets
- Implement proper caching strategies

---

**Made with ❤️ using React.js**

*For backend documentation, see `../backend/README.md`*
*For full project setup, see `../README.md`*
