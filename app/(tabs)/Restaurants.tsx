import { RestaurantsScreen } from "@/src/features/restaurants/screens/restaurants.screen";
import { theme } from "@/src/infrastructure/theme";
import { Lato_400Regular } from "@expo-google-fonts/lato";
import { Oswald_400Regular, useFonts } from "@expo-google-fonts/oswald";
import { ThemeProvider } from "styled-components/native";
import { RestaurantServices } from "../../src/services/Restaurants/restaurants.service";

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    Oswald_400Regular,
    Lato_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }
  console.log(RestaurantServices);
  return (
    <>
      <ThemeProvider theme={theme}>
        <RestaurantsScreen />
      </ThemeProvider>
    </>
  );
}
