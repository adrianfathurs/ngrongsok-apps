You are a senior frontend engineer.

Build a production-ready React application (PWA) for a scrap marketplace system.

---

## 🧱 TECH STACK

* React (Vite or Next.js App Router)
* TypeScript
* Tailwind CSS
* React Query (for data fetching)
* Zustand or Context API (for state)
* Axios (API client)

---

## 📱 PWA REQUIREMENTS

* Add manifest.json
* Register service worker
* Enable installable app
* Basic offline caching (index + static assets)
* Mobile-first responsive design

---

## 🎯 CORE FEATURES

### 1. Authentication

* Login using Supabase Auth
* Store access_token in memory or secure storage
* Attach token to API requests (Authorization: Bearer)

---

### 2. Role-based UI

User roles:

* seller
* courier
* collector

Render UI based on role:

* seller → pickup form
* courier → input weight
* collector → transactions dashboard

---

## 🖥️ PAGES

### 🔐 Login Page

* Email & password
* Call Supabase login
* Redirect based on role

---

### 📦 Seller Dashboard

* Pickup request form:

  * scrap type
  * estimated weight
  * address
* Submit → POST /pickup
* Show list of pickups

---

### 🚚 Courier Dashboard

* List assigned pickups
* Button: "Input Weight"
* Modal form:

  * actual weight
* Submit → PATCH /pickup-items/:id

---

### 💰 Collector Dashboard

* Transactions table
* Summary cards:

  * total revenue
  * total transactions
* GET /transactions

---

## 🎨 UI THEME

### Light Mode

* Primary: #F97316
* Background: #FFF7ED

### Dark Mode

* Background: #0F172A
* Card: #1E293B

Support dark mode toggle

---

## 🧩 COMPONENT STRUCTURE

Create reusable components:

* Button.tsx
* Input.tsx
* Card.tsx
* Modal.tsx
* Table.tsx
* Navbar.tsx
* Sidebar.tsx

---

## 📂 FOLDER STRUCTURE

src/
components/
pages/
hooks/
services/
store/
layouts/
utils/

---

## 🔗 API INTEGRATION

Use Axios instance:

* Base URL: http://localhost:3000
* Auto attach token:
  Authorization: Bearer <token>

---

## ⚙️ STATE MANAGEMENT

* Store user & role globally
* Persist session

---

## 📦 DATA FETCHING

Use React Query:

* cache API
* loading state
* error handling

---

## 🧼 CODE RULES

* Each component ≤ 100 lines
* Use functional components only
* Clean & readable functions
* Avoid deep nesting
* Separate logic into hooks

---

## ♻️ REUSABILITY

* No duplicate UI logic
* Reuse components across pages

---

## ✨ UX

* Loading skeleton
* Toast notification
* Status badge (pending, completed)
* Smooth transitions

---

## 🎯 OUTPUT

* Full project structure
* Key components implementation
* Example pages
* API integration
* PWA setup (manifest + service worker)
* Clean, scalable, production-ready code
