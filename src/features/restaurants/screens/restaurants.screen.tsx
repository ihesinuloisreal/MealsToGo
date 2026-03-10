import { useState } from "react";
import { View } from "react-native";
import { Searchbar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { styled } from "styled-components/native";
import { RestaurantInfoCard } from "../component/restaurant-info-card.component";

const SafeAreaViewContainer = styled(SafeAreaView)`
  flex: 1;
`;
const SearchView = styled(View)`
  padding: ${(props) => props.theme.space[3]};
  color: ${(props) => props.theme.colors.ui.primary};
`;
const SearchbarContainer = styled(Searchbar)`
  background-color: ${(props) => props.theme.colors.bg.primary};
  border: 2px solid ${(props) => props.theme.colors.ui.primary};
  border-radius: 15px;
`;
const ListView = styled(View)`
  flex: 1;
  background-color: ${(props) => props.theme.colors.bg.primary};
  padding: ${(props) => props.theme.space[3]};
`;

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
