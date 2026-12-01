<div align="center">

  <a href="https://ecommerce5748.netlify.app/shop#">
    <img src="images/products/logo1.png" alt="BuyHive Logo" width="260" />
  </a>

  <h3><strong>BuyHive</strong> — Full-Stack Serverless E-Commerce Web Application</h3>

  <p>
    <em>Trade-in-offer &bull; Super value deals on all products &bull; Modern responsive storefront powered by Firebase</em>
  </p>

  <p>
    <a href="https://ecommerce5748.netlify.app/shop#">
      <img src="https://img.shields.io/badge/Live%20Demo-Netlify-088178?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES6+" />
    <img src="https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
    <img src="https://img.shields.io/badge/Hosting-Netlify%20%7C%20Firebase-041E42?style=for-the-badge" alt="Hosting" />
  </p>

  <p>
    <a href="https://ecommerce5748.netlify.app/shop#"><strong>View Live Website &raquo;</strong></a>
    &nbsp;&bull;&nbsp;
    <a href="https://github.com/Dineshkumar2006471/ecommerce-website-Cara"><strong>GitHub Repository &raquo;</strong></a>
  </p>

</div>

---

## Website Assets & Storefront Preview

A visual tour of the **BuyHive** storefront pages, branding assets, and end-to-end shopping workflow—from landing page discovery to product inspection and cart management.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="cara-1.png" alt="BuyHive Home Hero Section" width="100%" />
      <br />
      <strong>Home Page &amp; Hero Banner</strong>
      <br />
      <sub>Responsive header navigation, hero promotional banner, and primary CTA</sub>
    </td>
    <td align="center" width="50%">
      <img src="cara-2.png" alt="BuyHive Features and Featured Products" width="100%" />
      <br />
      <strong>Value Propositions &amp; Featured Catalogue</strong>
      <br />
      <sub>Six-card feature strip and responsive product grid layout</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="cara-3.png" alt="BuyHive Single Product Details Page" width="100%" />
      <br />
      <strong>Single Product Details (<code>s1product.html</code>)</strong>
      <br />
      <sub>Dynamic product view with size selector, quantity input, and Add to Cart</sub>
    </td>
    <td align="center" width="50%">
      <img src="cara-4.png" alt="BuyHive Shopping Cart Page" width="100%" />
      <br />
      <strong>Shopping Cart &amp; Totals (<code>cart.html</code>)</strong>
      <br />
      <sub>Live subtotal calculation, item removal, quantity updates, and checkout entry</sub>
    </td>
  </tr>
</table>

<details>
<summary><strong>Core Visual &amp; Brand Assets Included in Repository</strong></summary>

| Asset Category | Location | Purpose |
| :--- | :--- | :--- |
| **Brand Logo** | [`images/products/logo1.png`](images/products/logo1.png) | Primary BuyHive wordmark used across header and footer |
| **Hero & UI Graphics** | [`images/products/hero4.png`](images/products/hero4.png), [`button.png`](images/products/button.png) | Full-bleed hero showcase and custom brush-stroke CTA |
| **Product Catalogue** | [`images/products/f1.jpg`](images/products/f1.jpg)–`f8.jpg`, `n1.jpg`–`n8.jpg` | 16 featured and new-arrival product photographs |
| **Feature Illustrations** | [`images/features/f1.png`](images/features/f1.png)–`f6.png` | Free Shipping, Online Order, Save Money, Promotions, Happy Sell, 24/7 Support |
| **Promotional Banners** | [`images/banner/`](images/banner/) | Mid-page offers, seasonal sales, and newsletter backdrop |
| **Editorial & Team** | [`images/blog/`](images/blog/), [`images/about/`](images/about/), [`images/people/`](images/people/) | Blog lookbook imagery, brand story video (`1.mp4`), and contact profiles |
| **Payment & App Badges** | [`images/pay/`](images/pay/) | App Store, Google Play, and secured payment gateway badges |

</details>

---

## Table of Contents

- [Website Assets & Storefront Preview](#website-assets--storefront-preview)
- [Overview](#overview)
- [Key Features](#key-features)
- [How It Is Built (Tech Stack)](#how-it-is-built-tech-stack)
- [System Architecture](#system-architecture)
- [Simple Explanation of How Everything Connects](#simple-explanation-of-how-everything-connects)
- [Project Structure](#project-structure)
- [Setting Up the Environment](#setting-up-the-environment)
- [Firebase Configuration](#firebase-configuration)
- [Deployment](#deployment)
- [Author & Repository](#author--repository)

---

## Overview

**BuyHive** is a responsive multi-page e-commerce web application built with **HTML5, CSS3, and modular ES6+ JavaScript**, paired with a serverless **Firebase** backend for user authentication and order persistence.

The application lets customers browse curated apparel, footwear, and accessories, inspect individual product details, manage a persistent shopping cart via browser `localStorage`, authenticate securely with Email/Password, and submit checkout orders directly to **Cloud Firestore**.

- **Live Deployed Storefront:** [https://ecommerce5748.netlify.app/shop#](https://ecommerce5748.netlify.app/shop#)
- **Source Repository:** [https://github.com/Dineshkumar2006471/ecommerce-website-Cara](https://github.com/Dineshkumar2006471/ecommerce-website-Cara)

---

## Key Features

- **Multi-Page Responsive Storefront:** Dedicated pages for Home (`index.html`), Shop Catalogue (`shop.html`), Single Product Details (`s1product.html`), Shopping Cart (`cart.html`), Checkout (`checkout.html`), Order Confirmation (`orderconfirmation.html`), Login/Signup (`login.html`), Blog (`blog.html`), About (`about.html`), and Contact (`contact.html`).
- **Dynamic Product Inspection:** Clicking any item on the shop page stores the selected product metadata (`id`, `name`, `brand`, `price`, `img`) in `localStorage` and renders `s1product.html` with size selection and quantity controls.
- **Persistent Shopping Cart:** Cart items—including product size and quantity—are persisted in `localStorage` with instant subtotal recalculation, quantity editing, and item removal.
- **Firebase Authentication:** Full Sign Up and Login flows via Firebase Auth v10.12.0 (`createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, `updateProfile`, `onAuthStateChanged`, and `signOut`), plus automatic user profile storage in the Firestore `users` collection.
- **Authenticated Checkout & Order Persistence:** Protects `checkout.html` behind Firebase Auth state, displays a live order summary, validates shipping inputs, writes structured order documents (`userId`, `shipping`, `items`, `total`, `status`, `createdAt`) to Firestore's `orders` collection, clears the cart, and redirects to `orderconfirmation.html`.
- **Responsive Mobile Navigation:** Sticky header with slide-out mobile drawer navigation (`script.js`) and responsive CSS breakpoints (`799px` tablet and `477px` mobile).

---

## How It Is Built (Tech Stack)

| Layer | Technology | Role in BuyHive |
| :--- | :--- | :--- |
| **Structure** | HTML5 | Semantic multi-page layout across 11 storefront and utility pages |
| **Styling** | CSS3 (`style.css`) + Google Fonts (`Spartan`) + Font Awesome 5 | Custom flexbox/grid layouts, hover transitions, sticky header, and responsive media queries |
| **Interactivity** | Vanilla JavaScript (ES6+ & ES Modules) | Mobile navbar toggle, product handoff, `localStorage` cart CRUD, and DOM updates |
| **Authentication** | Firebase Authentication (`v10.12.0`) | Email/password signup, sign-in, session persistence, and display name updates |
| **Database** | Cloud Firestore (`v10.12.0`) | Serverless NoSQL storage for `users` profiles and `orders` records |
| **Analytics** | Firebase Analytics (`v10.12.0`) | Client telemetry initialized via `measurementId` in `js/firebase-config.js` |
| **Hosting** | Netlify & Firebase Hosting (`firebase.json`) | Static edge delivery with zero server maintenance |

---

## System Architecture

BuyHive follows a **JAMstack / Serverless Static Frontend + BaaS (Backend-as-a-Service)** architecture. No traditional Node/Python backend server is required: the browser executes ES modules directly and communicates securely with Firebase over HTTPS.

```mermaid
flowchart LR
    subgraph Client["Client Layer (Browser)"]
        UI["HTML5 + CSS3 Storefront<br/>(index, shop, s1product, cart, checkout, login)"]
        JS["Vanilla JS &amp; ES Modules<br/>(script.js, inline page modules)"]
        LS[("Browser localStorage<br/>selectedProduct &amp; cart")]
    end

    subgraph Firebase["Serverless Backend (Firebase v10.12.0)"]
        AUTH["Firebase Authentication<br/>(Email / Password Sessions)"]
        FS[("Cloud Firestore<br/>collections: users, orders")]
        ANA["Firebase Analytics"]
    end

    subgraph Hosting["Static Edge Hosting"]
        NET["Netlify / Firebase Hosting"]
    end

    NET -->|Serves static files| UI
    UI <--> JS
    JS <--> LS
    JS -->|js/firebase-utils.js| AUTH
    JS -->|js/firebase-utils.js| FS
    JS -->|js/firebase-config.js| ANA
```

---

## Simple Explanation of How Everything Connects

1. **Browsing & Selecting a Product (`shop.html` &rarr; `s1product.html`):**
   When a shopper clicks a product card on `shop.html`, JavaScript reads its `data-*` attributes (`data-id`, `data-name`, `data-brand`, `data-price`, `data-img`), saves them under `localStorage.selectedProduct`, and navigates to `s1product.html`, which hydrates the product image, brand breadcrumb, price, and description.
2. **Managing the Cart (`s1product.html` &rarr; `cart.html`):**
   Selecting a size and quantity and clicking **Add To Cart** appends or merges the item inside `localStorage.cart`. Opening `cart.html` reads `localStorage.cart` to render the table and compute live line totals and cart subtotals.
3. **Authentication (`login.html` &harr; `js/firebase-utils.js`):**
   `registerWithEmail()` creates a Firebase Auth user, sets their `displayName`, and writes a user document in Firestore (`users/{uid}`). `loginWithEmail()` signs them in, and `onAuthChange()` updates the navbar account state across pages.
4. **Placing an Order (`checkout.html` &rarr; `orderconfirmation.html`):**
   `checkout.html` verifies `onAuthChange()`, renders the order summary from `localStorage.cart`, collects shipping fields, and calls `createOrder(shipping, cart)`. Once Cloud Firestore confirms the write in the `orders` collection, `localStorage.cart` is cleared and the shopper lands on `orderconfirmation.html`.

---

## Project Structure

```text
ECOMMERCE/
├── index.html                 # Home page (hero, feature boxes, featured & new arrival sections)
├── shop.html                  # Full 16-product catalogue with product detail handoff
├── s1product.html             # Single product detail page (size, quantity, Add to Cart)
├── cart.html                  # Shopping cart table, quantity update, remove item & totals
├── checkout.html              # Authenticated shipping form & Firestore order submission
├── orderconfirmation.html     # Post-checkout confirmation screen
├── login.html                 # Login & Sign Up page wired to Firebase Auth
├── about.html                 # Brand story, promotional video, and feature highlights
├── blog.html                  # Fashion editorial blog listing
├── contact.html               # Office address, embedded Google Map, inquiry form & team
├── 404.html                   # Firebase Hosting fallback Not Found page
├── style.css                  # Global stylesheet and tablet/mobile responsive rules
├── script.js                  # Mobile navigation drawer toggle logic
├── firebase.json              # Firebase Hosting configuration (public: ".")
├── .firebaserc                # Default Firebase project alias (ecommerce-bd1bd)
├── cara-1.png                 # Storefront screenshot: Home hero banner
├── cara-2.png                 # Storefront screenshot: Features & featured products
├── cara-3.png                 # Storefront screenshot: Single product details
├── cara-4.png                 # Storefront screenshot: Shopping cart & totals
├── js/
│   ├── firebase-config.js     # Firebase App, Analytics, Auth, Firestore & serverTimestamp exports
│   └── firebase-utils.js      # Auth helpers (register, login, logout) & createOrder/computeTotal
└── images/
    ├── about/                 # About banner, showcase images, and promo video (1.mp4)
    ├── banner/                # Hero & promotional banners
    ├── blog/                  # Blog article thumbnails
    ├── features/              # Six feature card illustrations
    ├── pay/                   # App Store, Google Play & payment gateway badges
    ├── people/                # Contact page team avatars
    └── products/              # BuyHive logo (logo1.png), hero4.png, and product photos (f1–f8, n1–n8)
```

---

## Setting Up the Environment

> **Important:** Because `js/firebase-config.js` and `js/firebase-utils.js` use native **ES Modules** (`<script type="module">`), you should run the site over a local HTTP server (`http://localhost`) rather than opening HTML files via `file://` (browsers block ES module imports on `file://` due to CORS).

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, or Safari)
- **Git** installed locally
- Any local static server—for example:
  - **VS Code Live Server** extension *(recommended)*, **or**
  - **Python 3** (built-in `http.server`), **or**
  - **Node.js** (`npx serve` or `firebase-tools`)

### Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dineshkumar2006471/ecommerce-website-Cara.git
   cd ecommerce-website-Cara
   ```

2. **Start a local development server (choose one option):**
   - **Option A — VS Code Live Server:**
     Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
   - **Option B — Python 3:**
     ```bash
     python -m http.server 5500
     ```
   - **Option C — Node.js:**
     ```bash
     npx serve -l 5500 .
     ```

3. **Open in your browser:**
   Navigate to `http://localhost:5500/index.html` (or `http://localhost:5500/shop.html`).

---

## Firebase Configuration

The repository comes pre-wired to Firebase SDK `v10.12.0` in [`js/firebase-config.js`](js/firebase-config.js). If you want to connect your own Firebase project:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable **Authentication &rarr; Sign-in method &rarr; Email/Password**.
3. Create a **Cloud Firestore** database (collections used: `users` and `orders`).
4. Register a **Web App** in Project Settings and copy your `firebaseConfig` object into `js/firebase-config.js`:
   ```js
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```
5. Update `.firebaserc` with your project ID if deploying to your own Firebase Hosting instance.

---

## Deployment

### Option 1: Netlify (Currently Live)
1. Push your repository to GitHub.
2. Connect the repository in [Netlify](https://app.netlify.com/) with:
   - **Build command:** *(leave blank — static site)*
   - **Publish directory:** `.` (repository root)
3. Deploy and access your live storefront (e.g., [https://ecommerce5748.netlify.app/shop#](https://ecommerce5748.netlify.app/shop#)).

### Option 2: Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase deploy --only hosting
```

---

## Author & Repository

- **Author:** Dinesh Kumar Bingi
- **GitHub:** [@Dineshkumar2006471](https://github.com/Dineshkumar2006471)
- **Live Storefront:** [https://ecommerce5748.netlify.app/shop#](https://ecommerce5748.netlify.app/shop#)
