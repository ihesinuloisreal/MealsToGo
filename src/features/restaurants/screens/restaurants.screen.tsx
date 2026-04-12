import { SearchBarComponent } from "@/src/components/search/searchBar.Component";
import { FlatList, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styled } from "styled-components/native";
import { RestaurantInfoCard } from "../component/restaurant-info-card.component";
// import { restaurant } from "../component/restaurant-infor-card.styles";
import { RestaurantContext } from "@/src/services/Restaurants/restaurants.context";
import { useContext } from "react";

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
  photos: string[];
  vicinity: string;
  isOpenNow: boolean;
  userRatingsTotal: number;
  isClosedTemporarily: boolean;
}

const renderRestaurantItem = ({ item }: { item: RestaurantItem }) => {
  const imageUrl = Array.isArray(item?.photos) ? item?.photos[0] : item?.photos;

  return (
    <RestaurantInfoCard
      name={item.name}
      icon={item.icon}
      photos={imageUrl}
      vicinity={item.vicinity}
      isOpenNow={item.isOpenNow}
      userRatingsTotal={item.userRatingsTotal}
      isClosedTemporarily={item.isClosedTemporarily}
    />
  );
};

export const RestaurantsScreen = () => {
  const { isLoading, error, restaurants } = useContext(RestaurantContext);

  // console.log(restaurants);
  // const image = mockImages[Math.ceil(Math.random() * (mockImages.length - 1))];

  return (
    <SafeAreaViewContainer>
      <SearchBarComponent />

      <ListView>
        <FlatList
          data={restaurants}
          renderItem={renderRestaurantItem}
          keyExtractor={(item, index) => `${item.name}-${index}`}
        />
      </ListView>
    </SafeAreaViewContainer>
  );
};
