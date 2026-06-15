# Titan Watch Store - Premium React.js E-Commerce Website

A complete, clean, professional, and responsive React.js e-commerce website for a Titan Watch Store. Designed with high-end, human-crafted aesthetics, featuring a standard light theme, clean typography, minimal micro-interactions, and a fully functional Cart State using the React Context API.

## 🛠️ Tech Stack & Features

- **React.js** (Vite-powered environment)
- **React Router** for clean single-page navigation
- **Plain CSS** (modular, responsive design system without Tailwind or preprocessors)
- **React Context API** for robust shopping cart state management
- **Local Storage Integration** to persist user's cart between page reloads
- **High-Quality Watch Assets** (custom product studio photography)
- **Responsive Layout** (optimized for mobile, tablet, and desktop viewports)

---

## 📂 Project Directory Structure

The project was cleaned of boilerplate code and reorganized into a professional frontend structure:

```text
src/
├── assets/         # High-resolution Titan watch images
├── components/     # Reusable layout elements (Navbar, Footer, ProductCard)
├── context/        # Cart Context state managers (CartContext.jsx)
├── data/           # Product database catalog of 10 watches (products.js)
├── pages/          # Core pages (Home, Products, Cart, About, Contact, NotFound)
├── App.jsx         # Root router configuration and scroll reset
├── main.jsx        # App mounting point
└── index.css       # Core typography, design tokens, and global styling rules
```

---

## 🚀 Step-by-Step Run Instructions

Follow these instructions to start the project locally:

### 1. Install Dependencies
Navigate to the root directory and install npm packages:
```bash
npm install
```

### 2. Start the Development Server
Launch the local Vite server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
To build and optimize the assets for deployment:
```bash
npm run build
```

---

## 🎨 Design System Specifications

- **Typography**: Imports and utilizes *Outfit* for modern luxury headings and *Inter* for crisp body readability.
- **Color Palette**:
  - Primary Accent: Luxury Gold (`#8a704c`)
  - Secondary Accent: Off-white Canvas (`#fcfbfa`)
  - Typography: Solid Charcoal (`#121212`)
- **Animations**: Standard micro-hover transitions (`translateY` lift for cards, background transitions for buttons) to prevent heavy "AI-generated template" visual fatigue.
