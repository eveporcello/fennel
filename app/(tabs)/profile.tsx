import React from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useAuth } from "@/context/AuthContext";
import { useAuthActions } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { seedDishes } from "@/utils/seedFirestore";
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from "@/config/theme";

export default function ProfileScreen() {
  const { user } = useAuth();
  const { signOut } = useAuthActions();
  const { favorites } = useFavorites();

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: signOut },
    ]);
  };

  const handleSeedData = async () => {
    try {
      await seedDishes();
      Alert.alert("Success", "Dishes have been seeded to Firestore!");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.displayName?.charAt(0)?.toUpperCase() ?? "?"}
          </Text>
        </View>
        <Text style={styles.name}>
          {user?.displayName ?? "Food Lover"}
        </Text>
        <Text style={styles.email}>{user?.email}</Text>

        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <FontAwesome name="heart" size={24} color={COLORS.primary} />
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.seedButton} onPress={handleSeedData}>
            <FontAwesome name="database" size={18} color={COLORS.primary} />
            <Text style={styles.seedButtonText}>Seed Sample Dishes</Text>
          </Pressable>

          <Pressable style={styles.signOutButton} onPress={handleSignOut}>
            <FontAwesome name="sign-out" size={18} color={COLORS.nope} />
            <Text style={styles.signOutText}>Sign Out</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingTop: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "700",
    color: COLORS.textLight,
  },
  name: {
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
  },
  email: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    marginTop: SPACING.xl,
    width: "100%",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  statItem: {
    alignItems: "center",
    gap: SPACING.xs,
  },
  statNumber: {
    ...TYPOGRAPHY.h1,
    color: COLORS.text,
  },
  statLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  actions: {
    width: "100%",
    marginTop: SPACING.xl,
    gap: SPACING.md,
  },
  seedButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  seedButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontWeight: "600",
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.nope + "40",
  },
  signOutText: {
    ...TYPOGRAPHY.body,
    color: COLORS.nope,
    fontWeight: "600",
  },
});
