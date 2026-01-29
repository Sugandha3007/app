# GreenBit Landing Page - Product Requirements Document

**Last Updated:** January 29, 2025

---

## Original Problem Statement

Design a modern, responsive landing page for **GreenBit**, a green technology startup focused on reducing the carbon footprint of digital storage and internet data waste.

### Core Vision
- Clean, minimal, eco-tech, futuristic design
- Professional startup aesthetic
- Soft gradients, rounded cards, subtle shadows, smooth animations
- Match brand colors from logo

---

## User Personas

**Primary Target:** Environmentally conscious individuals and organizations looking to reduce their digital carbon footprint

**Secondary Target:** 
- Tech-savvy users interested in sustainability
- Companies seeking eco-friendly digital practices
- Climate-conscious consumers

---

## Core Requirements (Static)

### Brand & Design
- ✅ Green technology theme
- ✅ Logo integration
- ✅ Green accent color system (#8FEC78, #81DD67)
- ✅ Clean, minimal, professional layout
- ✅ Responsive design (mobile + desktop)
- ✅ Smooth scroll animations

### Landing Page Sections
1. ✅ Navigation Header (sticky, floating style)
2. ✅ Hero Section with gradient background
3. ✅ Live Impact Statistics with animated counters
4. ✅ How GreenBit Works (3-step process)
5. ✅ Environmental Benefits Section
6. ✅ Call-to-Action Section
7. ✅ Footer with links and social media

### Interactive Elements
- ✅ Animated stat counters
- ✅ Floating particles (digital bits → green leaves)
- ✅ Smooth scroll navigation
- ✅ Hover effects on buttons and cards
- ✅ Mobile responsive menu

---

## What's Been Implemented

### Phase 1: Frontend with Mock Data (Completed - Jan 29, 2025)

**Components Created:**
- `ParticleBackground.jsx` - Canvas animation transforming digital bits to leaves
- `AnimatedCounter.jsx` - Intersection observer-based counter animation
- `Header.jsx` - Sticky navigation with mobile menu
- `HeroSection.jsx` - Hero section with gradient background
- `ImpactStats.jsx` - 4 animated stat cards (CO₂, Energy, Data, Users)
- `HowItWorks.jsx` - 3-step process cards
- `BenefitSection.jsx` - Split layout with benefits and illustration
- `CTASection.jsx` - Call-to-action with gradient background
- `Footer.jsx` - Footer with brand, links, social icons
- `mockData.js` - Mock data for all sections

**Design System Applied:**
- Green AI design guidelines implemented
- Custom CSS variables for colors and typography
- Responsive breakpoints and spacing system
- Button styles (primary gradient, secondary outline)
- Card components with hover effects

**Assets:**
- ✅ Logo integrated (greenbit-logo.jpg)
- ✅ Lucide-react icons used throughout

**Technical:**
- ✅ React functional components
- ✅ Smooth scroll behavior
- ✅ Intersection Observer API
- ✅ Canvas API for particles
- ✅ ESLint warning resolved

---

## Prioritized Backlog

### P0 - Backend Development (Next Phase)

**Database Models:**
- User model (name, email, password, created_at)
- Impact stats model (co2_saved, energy_saved, data_cleaned, user_count)
- User activity model (user_id, action_type, data_size, timestamp)

**API Endpoints:**
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/stats` - Fetch real-time impact statistics
- `GET /api/stats/user/:userId` - Fetch user-specific impact
- `POST /api/activity` - Log user cleanup activity
- `GET /api/user/profile` - Get user profile

**Frontend-Backend Integration:**
- Remove mock data from components
- Connect stats to real API
- Implement authentication flow
- Add loading states and error handling

### P1 - Authentication Pages
- Login page with form validation
- Signup page with email verification
- Password reset flow
- Dashboard route protection

### P2 - Dashboard & Features
- User dashboard showing personal impact
- File scanning interface
- Data cleanup functionality
- Progress tracking
- History of cleanup activities

---

## Next Tasks

1. **Backend Development:**
   - Set up MongoDB models for User, Stats, Activity
   - Create authentication endpoints (signup/login with JWT)
   - Build impact statistics endpoints
   - Implement activity logging API

2. **Frontend-Backend Integration:**
   - Connect impact stats to backend API
   - Remove mock data and add API calls
   - Add loading states and error messages
   - Implement real-time stat updates

3. **Authentication Flow:**
   - Create Login/Signup pages
   - Implement JWT token management
   - Add protected routes
   - Session persistence

4. **Testing:**
   - End-to-end testing with testing agent
   - API testing for all endpoints
   - Frontend integration testing
   - Mobile responsiveness verification

---

## Technical Stack

**Frontend:**
- React 19
- Tailwind CSS
- Lucide-react icons
- Canvas API
- Intersection Observer API

**Backend:**
- FastAPI
- MongoDB (Motor async driver)
- JWT authentication

**Design System:**
- Green AI design guidelines
- Custom CSS variables
- System fonts for performance
- Responsive grid layout

---

## Success Metrics

- ✅ Fully responsive landing page
- ✅ Smooth animations and interactions
- ✅ Professional eco-tech aesthetic
- ⏳ Backend API integration
- ⏳ User authentication
- ⏳ Real-time statistics
