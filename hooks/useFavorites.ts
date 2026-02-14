import { useEffect, useState } from "react";
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  getDoc,
  arrayUnion,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { useAuth } from "@/context/AuthContext";
import { Dish, Favorite } from "@/types";

export function useFavorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [favoriteDishes, setFavoriteDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const favRef = collection(db, "users", user.uid, "favorites");
    const unsubscribe = onSnapshot(favRef, async (snapshot) => {
      const favs = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as Favorite[];

      setFavorites(favs);

      if (favs.length === 0) {
        setFavoriteDishes([]);
        setIsLoading(false);
        return;
      }

      const dishPromises = favs.map((f) =>
        getDoc(doc(db, "dishes", f.dishId))
      );
      const dishDocs = await Promise.all(dishPromises);
      const dishes = dishDocs
        .filter((d) => d.exists())
        .map((d) => ({ id: d.id, ...d.data() }) as Dish);

      setFavoriteDishes(dishes);
      setIsLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const addFavorite = async (dishId: string) => {
    if (!user) return;
    await setDoc(doc(db, "users", user.uid, "favorites", dishId), {
      dishId,
      savedAt: serverTimestamp(),
    });
  };

  const removeFavorite = async (dishId: string) => {
    if (!user) return;
    await deleteDoc(doc(db, "users", user.uid, "favorites", dishId));
  };

  const markDishSeen = async (dishId: string) => {
    if (!user) return;
    await setDoc(
      doc(db, "users", user.uid),
      { seenDishIds: arrayUnion(dishId) },
      { merge: true }
    );
  };

  return {
    favorites,
    favoriteDishes,
    isLoading,
    addFavorite,
    removeFavorite,
    markDishSeen,
  };
}
