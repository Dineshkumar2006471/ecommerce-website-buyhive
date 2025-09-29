// frontend/js/firebase-utils.js
import { auth, db } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

/* ========== AUTH HELPERS ========== */
export async function registerWithEmail(name, email, password) {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);

  if (name) {
    await updateProfile(userCred.user, { displayName: name });
  }

  await addDoc(collection(db, "users"), {
    uid: userCred.user.uid,
    name: name || null,
    email,
    createdAt: serverTimestamp()
  });

  return userCred.user;
}

export async function loginWithEmail(email, password) {
  const userCred = await signInWithEmailAndPassword(auth, email, password);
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

  const order = {
    userId: user.uid,
    shipping: shippingData,
    items: cart,
    total: computeTotal(cart),
    status: "pending",
    createdAt: serverTimestamp()
  };

  try {
    const ref = await addDoc(collection(db, "orders"), order);
    return ref.id; // return order ID
  } catch (err) {
    console.error("🔥 Error saving order:", err);
    throw err;
  }
}

/* ========== SMALL HELPERS ========== */
export function computeTotal(cart) {
  return (cart || []).reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1),
    0
  );
}
