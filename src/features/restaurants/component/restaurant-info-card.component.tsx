import { Text } from "react-native";
import { Card } from "react-native-paper";
import { styled } from "styled-components/native";

const restaurant = {
  name: "Farmhouse Kitchen Thai Cuisine",
  icon: "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png",
  photo:
    "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
  address: "123 Main Street",
  isOpenNow: true,
  rating: 4,
  isClosedTemporarily: false,
};

const RestaurantCard = styled(Card)`
  background-color: ${(props) => props.theme.colors.bg.primary};
  margin-bottom: ${(props) => props.theme.size[1]};
`;
const RestaurantCardCover = styled(Card.Cover)`
  padding: ${(props) => props.theme.space[3]};
  background-color: ${(props) => props.theme.colors.bg.primary};
`;
const TitleText = styled(Text)`
  padding: ${(props) => props.theme.space[3]};
  color: ${(props) => props.theme.colors.ui.primary};
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSize.body};
`;

export const RestaurantInfoCard = () => {
  const { name, icon, photo, address, isOpenNow, rating, isClosedTemporarily } =
    restaurant;
  return (
    <RestaurantCard elevation={5}>
      <RestaurantCardCover source={{ uri: photo }} />
      <TitleText>{name}</TitleText>
    </RestaurantCard>
  );
};
