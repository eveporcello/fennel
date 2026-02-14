import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { doc, getDoc } from "firebase/firestore";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { db } from "@/config/firebase";
import { useFavorites } from "@/hooks/useFavorites";
import { Dish } from "@/types";
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from "@/config/theme";

export default function DishDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [dish, setDish] = useState<Dish | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { removeFavorite } = useFavorites();
  const router = useRouter();

  useEffect(() => {
    const fetchDish = async () => {
      try {
        const dishDoc = await getDoc(doc(db, "dishes", id));
        if (dishDoc.exists()) {
          setDish({ id: dishDoc.id, ...dishDoc.data() } as Dish);
        }
      } catch (error) {
        console.error("Error fetching dish:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDish();
  }, [id]);

  const handleRemove = () => {
    Alert.alert(
      "Remove Favorite",
      `Remove ${dish?.name} from your favorites?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            await removeFavorite(id);
            router.back();
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!dish) {
    return (
      <View style={styles.loading}>
        <Text style={styles.errorText}>Dish not found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Image
        source={{ uri: dish.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.details}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.restaurant}>{dish.restaurant}</Text>

        <View style={styles.tags}>
          {dish.cuisineTags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.description}>{dish.description}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <FontAwesome name="tag" size={16} color={COLORS.primary} />
            <Text style={styles.metaText}>{dish.price}</Text>
          </View>
          <View style={styles.metaItem}>
            <FontAwesome name="star" size={16} color={COLORS.accent} />
            <Text style={styles.metaText}>{dish.rating}</Text>
          </View>
          {dish.calories && (
            <View style={styles.metaItem}>
              <FontAwesome name="fire" size={16} color={COLORS.primary} />
              <Text style={styles.metaText}>{dish.calories} cal</Text>
            </View>
          )}
        </View>

        <View style={styles.dietaryRow}>
          {dish.isVegetarian && (
            <View style={styles.dietaryBadge}>
              <Text style={styles.dietaryText}>Vegetarian</Text>
            </View>
          )}
          {dish.isVegan && (
            <View style={styles.dietaryBadge}>
              <Text style={styles.dietaryText}>Vegan</Text>
            </View>
          )}
          {dish.isGlutenFree && (
            <View style={styles.dietaryBadge}>
              <Text style={styles.dietaryText}>Gluten-Free</Text>
            </View>
          )}
        </View>

        <Pressable style={styles.removeButton} onPress={handleRemove}>
          <FontAwesome name="trash-o" size={18} color={COLORS.nope} />
          <Text style={styles.removeButtonText}>Remove from Favorites</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingBottom: SPACING.xxl,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
  image: {
    width: "100%",
    height: 280,
  },
  details: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  name: {
    ...TYPOGRAPHY.h1,
    color: COLORS.text,
  },
  restaurant: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
  },
  tags: {
    flexDirection: "row",
    gap: SPACING.sm,
    flexWrap: "wrap",
  },
  tag: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  tagText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: "600",
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: "row",
    gap: SPACING.lg,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  metaText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontWeight: "600",
  },
  dietaryRow: {
    flexDirection: "row",
    gap: SPACING.sm,
    flexWrap: "wrap",
  },
  dietaryBadge: {
    backgroundColor: COLORS.like + "20",
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.like + "40",
  },
  dietaryText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.like,
    fontWeight: "600",
  },
  removeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.nope + "40",
    marginTop: SPACING.md,
  },
  removeButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.nope,
    fontWeight: "600",
  },
});
