// app/(tabs)/_layout.tsx
import { RestaurantContextProvider } from "@/src/services/Restaurants/restaurants.context";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export default function TabLayout() {
  const iconMap: Record<string, IconName> = {
    Restaurants: "restaurant",
    Map: "map",
    Settings: "settings",
  };
  return (
    <RestaurantContextProvider>
      <Tabs
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            const iconName = iconMap[route.name] ?? "help-circle";

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          // tabBarPosition: "top",
          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "blue",
          headerShown: false,
        })}
      >
        <Tabs.Screen name="Restaurants" options={{ title: "Restaurant" }} />
        <Tabs.Screen name="Map" options={{ title: "Map" }} />
        <Tabs.Screen name="Settings" options={{ title: "Settings" }} />
        {/* <Tabs.Screen name="help" options={{ title: "Home" }} /> */}
      </Tabs>
    </RestaurantContextProvider>
  );
}
