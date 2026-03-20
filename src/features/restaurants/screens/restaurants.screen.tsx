import { useState } from "react";
import { View } from "react-native";
import { Searchbar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { styled } from "styled-components/native";
import { RestaurantInfoCard } from "../component/restaurant-info-card/restaurant-info-card.component";

const SafeAreaViewContainer = styled(SafeAreaView)`
  flex: 1;
`;
const SearchView = styled(View)(({ theme }) => ({
  padding: theme.space[3],
  color: theme.colors.ui.primary,
}));
const SearchbarContainer = styled(Searchbar)(({ theme }) => ({
  backgroundColor: theme.colors.bg.primary,
  borderWidth: theme.space[1], // must be a number
  borderColor: theme.colors.ui.primary,
  borderRadius: 15,
}));

const ListView = styled(View)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.colors.bg.primary,
  padding: theme.space[3],
}));

export const RestaurantsScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <SafeAreaViewContainer>
      <SearchView>
        <SearchbarContainer value={searchQuery} onChangeText={setSearchQuery} />
      </SearchView>
      <ListView>
        <RestaurantInfoCard />
      </ListView>
    </SafeAreaViewContainer>
  );
};
