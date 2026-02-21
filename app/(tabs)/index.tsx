import { RestaurantsScreen } from "@/src/features/restaurants/screens/restaurants.screen";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import React from "react";

export default function HomeScreen() {
  return (
    <>
      <RestaurantsScreen />

      <ExpoStatusBar style="auto" />
    </>
  );
}
