import { Stack } from "expo-router";
import { COLORS } from "@/config/theme";

export default function FavoritesLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.background },
        headerTintColor: COLORS.text,
      }}
    >
      <Stack.Screen name="index" options={{ title: "My Favorites" }} />
      <Stack.Screen name="[id]" options={{ title: "Dish Details" }} />
    </Stack>
  );
}
