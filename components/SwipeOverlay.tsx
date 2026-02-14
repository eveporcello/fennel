import React from "react";
import { StyleSheet, Text } from "react-native";
import Animated from "react-native-reanimated";
import { COLORS, BORDER_RADIUS } from "@/config/theme";

interface SwipeOverlayProps {
  type: "like" | "nope";
  animatedStyle: object;
}

export function SwipeOverlay({ type, animatedStyle }: SwipeOverlayProps) {
  const isLike = type === "like";

  return (
    <Animated.View
      style={[
        styles.overlay,
        isLike ? styles.likeOverlay : styles.nopeOverlay,
        animatedStyle,
      ]}
    >
      <Text
        style={[styles.text, { color: isLike ? COLORS.like : COLORS.nope }]}
      >
        {isLike ? "YUM!" : "NOPE"}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 40,
    zIndex: 10,
    borderWidth: 3,
    borderRadius: BORDER_RADIUS.sm,
    padding: 8,
  },
  likeOverlay: {
    left: 20,
    borderColor: COLORS.like,
    transform: [{ rotate: "-15deg" }],
  },
  nopeOverlay: {
    right: 20,
    borderColor: COLORS.nope,
    transform: [{ rotate: "15deg" }],
  },
  text: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: 2,
  },
});
