import { useState } from "react";
import { FlatList, View } from "react-native";
import { Searchbar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { styled } from "styled-components/native";
import { RestaurantInfoCard } from "../component/restaurant-info-card.component";
import { restaurant } from "../component/restaurant-infor-card.styles";

const SafeAreaViewContainer = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  // paddingTop: Platform.OS === "android" ? theme.space[1] : 0,
}));

const SearchView = styled(View)(({ theme }) => ({
  paddingLeft: theme.space[3],
  paddingRight: theme.space[3],
  paddingBottom: theme.space[0],
  color: theme.colors.ui.primary,
}));
const SearchbarContainer = styled(Searchbar)(({ theme }) => ({
  // marginTop: theme.space[2],
  backgroundColor: theme.colors.bg.primary,
  borderWidth: theme.space[0], // must be a number
  borderColor: theme.colors.ui.primary,
  borderRadius: 15,
}));

const ListView = styled(View)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.colors.bg.primary,
  padding: theme.space[0],
  paddingLeft: theme.space[2],
  paddingRight: theme.space[2],
}));

interface RestaurantItem {
  name: string;
  icon: string;
  photo: string;
  address: string;
  isOpenNow: boolean;
  rating: number;
  isClosedTemporarily: boolean;
}

const renderRestaurantItem = ({ item }: { item: RestaurantItem }) => {
  return (
    <RestaurantInfoCard
      name={item.name}
      icon={item.icon}
      photo={item.photo}
      address={item.address}
      isOpenNow={item.isOpenNow}
      rating={item.rating}
      isClosedTemporarily={item.isClosedTemporarily}
    />
  );
};

export const RestaurantsScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <SafeAreaViewContainer>
      {/* <SearchView>
        <SearchbarContainer value={searchQuery} onChangeText={setSearchQuery} />
      </SearchView> */}

      <ListView>
        <FlatList
          data={restaurant}
          renderItem={renderRestaurantItem}
          keyExtractor={(item) => item.name}
        />
      </ListView>
    </SafeAreaViewContainer>
  );
};
