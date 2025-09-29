# 🛍️ E-Commerce Web App

A simple **e-commerce web application** built with **HTML, CSS, and JavaScript**, connected to **Firebase** for Authentication, Firestore Database, and Hosting.

---

## 🚀 Features
- User Authentication (Sign up / Login with Firebase Auth)
- Add to Cart (using LocalStorage)
- Place Orders (saved in Firebase Firestore)
- Order Confirmation Page
- Firebase Hosting Deployment
- Clean & Responsive UI

---

## 🛠️ Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend (Serverless):** Firebase
  - Firebase Authentication
  - Firebase Firestore
  - Firebase Hosting
- **Version Control:** Git & GitHub

---

## 📂 Project Structure
ecommerce-project/
│── index.html # Home page
│── login.html # Login / Signup page
│── checkout.html # Checkout page
│── orderconfirmation.html # Order placed confirmation
│── style.css # Global styling
│── js/
│ ├── config.js # Firebase config & initialization
│ ├── firebase-utils.js # Authentication & Firestore helpers
│ ├── utils.js # Cart & LocalStorage utilities
│── README.md # Project documentation



---

## 🔧 Firebase Setup

### 1️⃣ Create Firebase Project
- Go to [Firebase Console](https://console.firebase.google.com/).
- Create a new project (e.g., `ecommerce`).

### 2️⃣ Enable Firebase Products
- **Authentication:** Email/Password.
- **Firestore Database:** Start in Test Mode.
- **Hosting:** Enable Hosting for deployment.

### 3️⃣ Add Firebase SDK to Project
- Copy config from Firebase → Project Settings → Web App.
- Paste into `js/config.js`:
```js
// config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR-API-KEY",
  authDomain: "YOUR-PROJECT.firebaseapp.com",
  projectId: "YOUR-PROJECT-ID",
  storageBucket: "YOUR-PROJECT.appspot.com",
  messagingSenderId: "SENDER-ID",
  appId: "APP-ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


🧑‍💻 Local Development

Run project locally:

Open index.html in browser (or use VS Code Live Server).

Test login, add to cart, and checkout.

🌍 Firebase Hosting Deployment
1️⃣ Install Firebase CLI
npm install -g firebase-tools

2️⃣ Login & Init Hosting
firebase login
firebase init hosting


Select your Firebase project

Set public directory → . (root)

Single-page app? → No

3️⃣ Deploy
firebase deploy --only hosting


Your site will be live at:

https://your-project-id.web.app

📌 Future Enhancements