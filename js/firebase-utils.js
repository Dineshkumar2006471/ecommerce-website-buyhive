// js/firebase-utils.js
import { auth, db, serverTimestamp } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  collection,
  doc,
  setDoc,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

/* ========== AUTH HELPERS ========== */
export async function registerWithEmail(name, email, password) {
  const cleanEmail = String(email || "").trim();
  const cleanName = String(name || "").trim();

  if (!cleanEmail || !password) {
    throw new Error("Email and password are required.");
  }

  const userCred = await createUserWithEmailAndPassword(auth, cleanEmail, password);

  if (cleanName) {
    await updateProfile(userCred.user, { displayName: cleanName });
  }

  try {
    await setDoc(
      doc(db, "users", userCred.user.uid),
      {
        uid: userCred.user.uid,
        name: cleanName || null,
        email: cleanEmail,
        createdAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("User profile saved in Auth, Firestore profile write skipped:", err);
  }

  return userCred.user;
}

export async function loginWithEmail(email, password) {
  const cleanEmail = String(email || "").trim();

  if (!cleanEmail || !password) {
    throw new Error("Email and password are required.");
  }

  const userCred = await signInWithEmailAndPassword(auth, cleanEmail, password);
  return userCred.user;
}

export async function logout() {
  await signOut(auth);
}

export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}

/* ========== ORDER HELPERS ========== */
export async function createOrder(shippingData, cart) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("You must be logged in to place an order");
  }

  if (!Array.isArray(cart) || cart.length === 0) {
    throw new Error("Cannot place an order with an empty cart");
  }

  if (!shippingData || !shippingData.name || !shippingData.email || !shippingData.address) {
    throw new Error("Complete shipping details are required");
  }

  const normalizedItems = cart.map((item) => ({
    ...item,
    price: Number(item.price) || 0,
    qty: Math.max(1, parseInt(item.qty, 10) || 1)
  }));

  const order = {
    userId: user.uid,
    userEmail: user.email || shippingData.email,
    shipping: shippingData,
    items: normalizedItems,
    total: computeTotal(normalizedItems),
    status: "pending",
    createdAt: serverTimestamp()
  };

  try {
    const ref = await addDoc(collection(db, "orders"), order);
    return ref.id;
  } catch (err) {
    console.error("Error saving order:", err);
    throw err;
  }
}

/* ========== SMALL HELPERS ========== */
export function computeTotal(cart) {
  const total = (cart || []).reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Math.max(1, Number(item.qty) || 1);
    return sum + price * qty;
  }, 0);

  return Number(total.toFixed(2));
}
