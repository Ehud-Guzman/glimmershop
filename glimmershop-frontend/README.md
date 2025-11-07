# 🛍️ GlimmerShop - Premium E-commerce Frontend

A sophisticated, super-responsive e-commerce frontend built with React, Tailwind CSS, and Framer Motion. Features premium design, subtle animations, and excellent user experience.

## 🚀 Quick Start

```bash
cd "C:\Users\nyamu\Desktop\Websites\glimmershop\glimmershop-frontend"
npm install
npm run dev
```

## 🎯 Features

### 🎨 Premium Design
- **Sophisticated color palette** with deep blues and warm accents
- **Dark/Light mode** support with smooth transitions
- **Mobile-first responsive design** that works perfectly on all devices
- **Subtle animations** using Framer Motion for premium feel
- **Clean, minimalist interface** with plenty of whitespace

### 🛒 E-commerce Features
- **Product catalog** with advanced filtering and sorting
- **Product details** with image gallery and specifications
- **Shopping cart** with persistent storage
- **User authentication** with JWT tokens
- **Wishlist functionality**
- **Order management**
- **Search functionality**

### ⚡ Technical Excellence
- **Code splitting** for optimal performance
- **Lazy loading** of images and components
- **Accessibility** focused (WCAG 2.1 compliant)
- **SEO optimized** with structured data
- **PWA ready** setup

## 📁 Project Structure

```
GlimmerShop-Frontend/
├─ public/
│   └─ assets/            # logos, images, icons
├─ src/
│   ├─ api/               # axios setup, API functions
│   ├─ components/
│   │   ├─ common/        # buttons, modals, loaders
│   │   ├─ layout/        # navbar, footer
│   │   └─ shop/          # product cards, cart items
│   ├─ context/           # auth, cart, theme contexts
│   ├─ pages/
│   │   ├─ Home.jsx
│   │   ├─ Products.jsx
│   │   ├─ ProductDetails.jsx
│   │   ├─ Cart.jsx
│   │   ├─ Checkout.jsx
│   │   ├─ Orders.jsx
│   │   ├─ Login.jsx
│   │   └─ Register.jsx
│   ├─ routes/
│   │   └─ AppRoutes.jsx
│   ├─ utils/             # helpers: formatCurrency, etc.
│   ├─ styles/            # global Tailwind overrides
│   └─ App.jsx
└─ package.json
```

## 🎨 Design System

### Color Palette
- **Primary Blue**: #002B5B (Confident, trustworthy)
- **Secondary Blue**: #00509E (Hover states, accents)
- **Accent Yellow**: #FFC107 (CTAs, highlights)
- **Neutral Grays**: Clean, professional background colors

### Typography
- **Primary Font**: Inter (Clean, modern, highly readable)
- **System font fallbacks** for performance

### Components
- **Consistent spacing** using 8px grid system
- **Subtle shadows** for depth hierarchy
- **Smooth transitions** (200-300ms duration)
- **Focus states** for accessibility

## 🔧 State Management

### Context Providers
- **AuthContext**: User authentication and session management
- **CartContext**: Shopping cart state with localStorage persistence
- **ThemeContext**: Dark/Light mode with system preference detection

### API Integration
- **Axios instance** with request/response interceptors
- **JWT token** automatic attachment
- **Error handling** for common scenarios
- **Mock data** for development

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column layout)
- **Tablet**: 641px - 1024px (2-3 column layout)
- **Desktop**: 1025px+ (3-4 column layout)

## 🚀 Performance Features

- **Image optimization** with lazy loading
- **Component lazy loading** with React.Suspense
- **CSS purging** with Tailwind
- **Bundle splitting** for vendor and animation code
- **Efficient re-renders** with proper React patterns

## 🛡️ Security & Accessibility

- **Input validation** on all forms
- **XSS protection** with sanitized inputs
- **Keyboard navigation** support
- **Screen reader** friendly markup
- **Focus management** for modals and navigation

## 🌙 Dark Mode

- **System preference** detection
- **Manual toggle** in navigation
- **Persistent preference** in localStorage
- **Smooth transitions** between modes

## 📈 SEO & Analytics Ready

- **Structured data** markup
- **Meta tags** optimization
- **Social sharing** readiness
- **Google Analytics** integration points

## 🔄 Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🎪 Advanced Features

### Micro-interactions
- **Button hover/active states** with scale transforms
- **Card hover effects** with subtle elevation
- **Loading states** with graceful skeletons
- **Page transitions** with fade and slide effects

### User Experience
- **Persistent cart** across sessions
- **Quick add to cart** from product cards
- **Wishlist functionality** with heart icons
- **Search with debouncing**
- **Filtering without page reload**

### Code Quality
- **ESLint configuration** for consistent code
- **Component documentation**
- **Reusable utility functions**
- **TypeScript ready** structure

---

*Built with attention to detail and user experience* ✨