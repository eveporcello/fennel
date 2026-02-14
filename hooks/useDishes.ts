import { useEffect, useState } from "react";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "@/config/firebase";
import { useAuth } from "@/context/AuthContext";
import { Dish } from "@/types";

export function useDishes() {
  const { user } = useAuth();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchDishes = async () => {
      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        const seenIds: string[] = userDoc.data()?.seenDishIds ?? [];

        const snapshot = await getDocs(collection(db, "dishes"));
        const allDishes = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as Dish[];

        const unseenDishes = allDishes.filter((d) => !seenIds.includes(d.id));
        setDishes(unseenDishes);
      } catch (error) {
        console.error("Error fetching dishes:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDishes();
  }, [user]);

  return { dishes, isLoading };
}
