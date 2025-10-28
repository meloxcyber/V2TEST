// firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, collection, addDoc, onSnapshot, doc, updateDoc, deleteDoc, writeBatch } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC5fwGxg6cQT2hycQFcrbkBiF6fu5hTjCU",
  authDomain: "v1hohlive.firebaseapp.com",
  projectId: "v1hohlive",
  storageBucket: "v1hohlive.firebasestorage.app",
  messagingSenderId: "274272577287",
  appId: "1:274272577287:web:37bb3e05068af752b0c7a2",
  measurementId: "G-YJ1FZRMH05"
};


export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);

// --- Inventory ---
export function subscribeToInventory(profileId, cb) {
  const inventoryCollection = collection(db, "profiles", profileId, "inventory");
  return onSnapshot(inventoryCollection, (snap) => {
    const items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
    cb(items);
  });
}

export async function addInventoryItems(profileId, items) {
  const inventoryCollection = collection(db, "profiles", profileId, "inventory");
  const batch = writeBatch(db);
  items.forEach(item => {
    const newDocRef = doc(inventoryCollection);
    batch.set(newDocRef, item);
  });
  await batch.commit();
}

export async function updateInventoryItems(profileId, items) {
  const batch = writeBatch(db);
  items.forEach(item => {
    const { id, ...itemData } = item;
    if (id) {
      const itemRef = doc(db, "profiles", profileId, "inventory", id);
      batch.update(itemRef, itemData);
    }
  });
  await batch.commit();
}


export async function deleteInventoryItems(profileId, itemIds) {
    const batch = writeBatch(db);
    itemIds.forEach(id => {
        const itemRef = doc(db, "profiles", profileId, "inventory", id);
        batch.delete(itemRef);
    });
    await batch.commit();
}
