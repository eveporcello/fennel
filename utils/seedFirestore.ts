import { collection, doc, setDoc, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase";
import { SEED_DISHES } from "@/constants/seedData";

export async function seedDishes(): Promise<void> {
  const dishesRef = collection(db, "dishes");

  const existing = await getDocs(dishesRef);
  if (!existing.empty) {
    console.log(`Dishes already seeded (${existing.size} found). Skipping.`);
    return;
  }

  for (const dish of SEED_DISHES) {
    const dishDoc = doc(dishesRef);
    await setDoc(dishDoc, dish);
    console.log(`Seeded: ${dish.name} (${dishDoc.id})`);
  }

  console.log(`Seeded ${SEED_DISHES.length} dishes.`);
}
