import React from "react";
import { View, Text, StyleSheet } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { COLORS, SPACING, TYPOGRAPHY } from "@/config/theme";

interface EmptyStateProps {
  message: string;
  icon?: React.ComponentProps<typeof FontAwesome>["name"];
}

export function EmptyState({ message, icon = "cutlery" }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <FontAwesome name={icon} size={64} color={COLORS.border} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
    backgroundColor: COLORS.background,
    gap: SPACING.lg,
  },
  text: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    textAlign: "center",
  },
});
