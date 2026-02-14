import React, { useCallback, useState } from "react";
import { View, StyleSheet, Dimensions, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";
import { GestureDetector } from "react-native-gesture-handler";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { SwipeCard } from "./SwipeCard";
import { SwipeOverlay } from "./SwipeOverlay";
import { useSwipeAnimation } from "@/hooks/useSwipeAnimation";
import { Dish } from "@/types";
import { EmptyState } from "./EmptyState";
import { COLORS, SPACING } from "@/config/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface SwipeCardStackProps {
  dishes: Dish[];
  onSwipeRight: (dish: Dish) => void;
  onSwipeLeft: (dish: Dish) => void;
}

export function SwipeCardStack({
  dishes,
  onSwipeRight,
  onSwipeLeft,
}: SwipeCardStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipeRight = useCallback(() => {
    if (currentIndex < dishes.length) {
      onSwipeRight(dishes[currentIndex]);
      setCurrentIndex((prev) => prev + 1);
      resetPosition();
    }
  }, [currentIndex, dishes]);

  const handleSwipeLeft = useCallback(() => {
    if (currentIndex < dishes.length) {
      onSwipeLeft(dishes[currentIndex]);
      setCurrentIndex((prev) => prev + 1);
      resetPosition();
    }
  }, [currentIndex, dishes]);

  const {
    panGesture,
    cardStyle,
    likeOpacity,
    nopeOpacity,
    resetPosition,
    translateX,
  } = useSwipeAnimation({
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight,
  });

  const nextCardStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      Math.abs(translateX.value),
      [0, SCREEN_WIDTH * 0.3],
      [0.92, 1],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ scale }],
    };
  });

  if (currentIndex >= dishes.length) {
    return (
      <EmptyState
        message="You've seen all the dishes! Check back later for more."
        icon="cutlery"
      />
    );
  }

  const currentDish = dishes[currentIndex];
  const nextDish =
    currentIndex + 1 < dishes.length ? dishes[currentIndex + 1] : null;

  return (
    <View style={styles.container}>
      {nextDish && (
        <Animated.View style={[styles.cardWrapper, nextCardStyle]}>
          <SwipeCard dish={nextDish} />
        </Animated.View>
      )}

      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.cardWrapper, cardStyle]}>
          <SwipeOverlay type="like" animatedStyle={likeOpacity} />
          <SwipeOverlay type="nope" animatedStyle={nopeOpacity} />
          <SwipeCard dish={currentDish} />
        </Animated.View>
      </GestureDetector>

      <View style={styles.buttons}>
        <Pressable
          style={[styles.actionButton, styles.nopeButton]}
          onPress={handleSwipeLeft}
        >
          <FontAwesome name="times" size={28} color={COLORS.nope} />
        </Pressable>
        <Pressable
          style={[styles.actionButton, styles.likeButton]}
          onPress={handleSwipeRight}
        >
          <FontAwesome name="heart" size={24} color={COLORS.like} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cardWrapper: {
    position: "absolute",
  },
  buttons: {
    position: "absolute",
    bottom: SPACING.lg,
    flexDirection: "row",
    gap: SPACING.xl,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  nopeButton: {
    borderWidth: 2,
    borderColor: COLORS.nope,
  },
  likeButton: {
    borderWidth: 2,
    borderColor: COLORS.like,
  },
});
