import { SearchBarComponent } from "@/src/components/search/searchBar.Component";
import { FlatList, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styled } from "styled-components/native";
import { RestaurantInfoCard } from "../component/restaurant-info-card.component";
import { restaurant } from "../component/restaurant-infor-card.styles";

const SafeAreaViewContainer = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  paddingTop: Platform.OS === "android" ? theme.space[0] : 0,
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
  return (
    <SafeAreaViewContainer>
      <SearchBarComponent />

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
