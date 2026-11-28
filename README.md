# React Login & Sign-Up App

A modern, responsive React authentication project focused exclusively on Login and Sign Up functionality.

## 🚀 Features

- **Sign In (Login)**:
  - Email & password validation
  - Show / hide password toggle
  - "Remember me" persistence using browser `localStorage`
  - "Forgot password?" reset dialog simulation
  - One-click demo credentials autofill
- **Sign Up (Registration)**:
  - Name, email, password, and confirm password fields
  - Real-time password match and length check
  - Terms of Service acceptance requirement
  - Duplicate account check
  - Instant transition to login upon creation
- **Authenticated Dashboard**:
  - Displays user profile badge (initials avatar), name, email, and joined date
  - Session state preserved across reloads if "Remember me" is checked
  - Sign out button that clears session and returns to login
- **Modern UI / UX**:
  - Glassmorphic card styling with floating animated glow
  - Mobile responsive and accessible layout
  - Clean error banners and feedback toasts
  - Zero external CSS dependencies

---

## 🛠️ Getting Started

### 1. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
```

---

## 🔑 Demo Credentials
For testing immediately without signing up:
- **Email:** `demo@example.com`
- **Password:** `Password123!`
*(Or click the **Auto-fill** button directly in the login screen)*

---

## 📁 Project Structure
```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx             # Main container & state management
    ├── main.jsx            # React root
    ├── index.css           # Styling & animations
    └── components/
        ├── Login.jsx       # Login form with validation
        ├── Signup.jsx      # Registration form
        └── Dashboard.jsx   # Post-login welcome screen
```
