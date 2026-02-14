import React from "react";
import { FlatList, StyleSheet, View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useFavorites } from "@/hooks/useFavorites";
import { FavoriteItem } from "@/components/FavoriteItem";
import { EmptyState } from "@/components/EmptyState";
import { COLORS, SPACING } from "@/config/theme";

export default function FavoritesScreen() {
  const { favoriteDishes, isLoading } = useFavorites();
  const router = useRouter();

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (favoriteDishes.length === 0) {
    return (
      <EmptyState message="No favorites yet. Start swiping!" icon="heart-o" />
    );
  }

  return (
    <FlatList
      data={favoriteDishes}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      style={styles.container}
      renderItem={({ item }) => (
        <FavoriteItem
          dish={item}
          onPress={() => router.push(`/favorites/${item.id}`)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
});
