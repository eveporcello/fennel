import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, BORDER_RADIUS, SPACING, TYPOGRAPHY } from "@/config/theme";
import { Dish } from "@/types";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
export const CARD_WIDTH = SCREEN_WIDTH - SPACING.lg * 2;
export const CARD_HEIGHT = SCREEN_HEIGHT * 0.62;

interface SwipeCardProps {
  dish: Dish;
}

export function SwipeCard({ dish }: SwipeCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: dish.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.75)"]}
        style={styles.gradient}
      >
        <View style={styles.info}>
          <Text style={styles.name}>{dish.name}</Text>
          <Text style={styles.restaurant}>{dish.restaurant}</Text>
          <View style={styles.tags}>
            {dish.cuisineTags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.description} numberOfLines={2}>
            {dish.description}
          </Text>
          <View style={styles.meta}>
            <Text style={styles.price}>{dish.price}</Text>
            <View style={styles.ratingContainer}>
              <FontAwesome name="star" size={14} color={COLORS.accent} />
              <Text style={styles.rating}>{dish.rating}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: BORDER_RADIUS.card,
    overflow: "hidden",
    backgroundColor: COLORS.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
    justifyContent: "flex-end",
    padding: SPACING.lg,
  },
  info: {
    gap: SPACING.xs,
  },
  name: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textLight,
  },
  restaurant: {
    ...TYPOGRAPHY.body,
    color: "rgba(255,255,255,0.8)",
  },
  tags: {
    flexDirection: "row",
    gap: SPACING.xs,
    flexWrap: "wrap",
    marginTop: SPACING.xs,
  },
  tag: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
  },
  tagText: {
    ...TYPOGRAPHY.small,
    color: COLORS.textLight,
  },
  description: {
    ...TYPOGRAPHY.caption,
    color: "rgba(255,255,255,0.7)",
    marginTop: SPACING.xs,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  price: {
    ...TYPOGRAPHY.h3,
    color: COLORS.accent,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    ...TYPOGRAPHY.body,
    color: COLORS.textLight,
  },
});
