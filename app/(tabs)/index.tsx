import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SwipeCardStack } from "@/components/SwipeCardStack";
import { useDishes } from "@/hooks/useDishes";
import { useFavorites } from "@/hooks/useFavorites";
import { COLORS, TYPOGRAPHY, SPACING } from "@/config/theme";
import { Dish } from "@/types";

export default function SwipeScreen() {
  const { dishes, isLoading } = useDishes();
  const { addFavorite, markDishSeen } = useFavorites();

  const handleSwipeRight = async (dish: Dish) => {
    await addFavorite(dish.id);
    await markDishSeen(dish.id);
  };

  const handleSwipeLeft = async (dish: Dish) => {
    await markDishSeen(dish.id);
  };

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>fennel</Text>
      </View>
      <SwipeCardStack
        dishes={dishes}
        onSwipeRight={handleSwipeRight}
        onSwipeLeft={handleSwipeLeft}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    alignItems: "center",
  },
  logo: {
    ...TYPOGRAPHY.h1,
    color: COLORS.primary,
    fontStyle: "italic",
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
