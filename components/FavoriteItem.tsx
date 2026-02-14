import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from "@/config/theme";
import { Dish } from "@/types";

interface FavoriteItemProps {
  dish: Dish;
  onPress: () => void;
}

export function FavoriteItem({ dish, onPress }: FavoriteItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Image
        source={{ uri: dish.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={150}
      />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {dish.name}
        </Text>
        <Text style={styles.restaurant} numberOfLines={1}>
          {dish.restaurant}
        </Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>{dish.price}</Text>
          <View style={styles.ratingContainer}>
            <FontAwesome name="star" size={12} color={COLORS.accent} />
            <Text style={styles.rating}>{dish.rating}</Text>
          </View>
        </View>
      </View>
      <FontAwesome
        name="chevron-right"
        size={14}
        color={COLORS.textMuted}
        style={styles.chevron}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  pressed: {
    opacity: 0.8,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: BORDER_RADIUS.sm,
  },
  info: {
    flex: 1,
    marginLeft: SPACING.md,
    gap: 2,
  },
  name: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.text,
  },
  restaurant: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    marginTop: 2,
  },
  price: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.primary,
    fontSize: 14,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  rating: {
    ...TYPOGRAPHY.small,
    color: COLORS.textMuted,
  },
  chevron: {
    marginLeft: SPACING.sm,
  },
});
