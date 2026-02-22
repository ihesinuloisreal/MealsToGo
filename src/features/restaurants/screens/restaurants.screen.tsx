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
        <Searchbar value={searchQuery} onChangeText={setSearchQuery} />
      </SearchView>
      <ListView>
        <RestaurantInfoCard />
      </ListView>
    </SafeAreaViewContainer>
  );
};
