import { Card } from "react-native-paper";
import { styled } from "styled-components/native";

export const restaurant = [
  {
    name: "Farmhouse Kitchen Thai Cuisine",
    icon: "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png",
    photo:
      "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
    address: "123 Main Street",
    isOpenNow: true,
    rating: 4,
    isClosedTemporarily: true,
  },
  {
    name: "Farmhouse Kitchen Thai Cuisin",
    icon: "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png",
    photo:
      "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
    address: "123 Main Street",
    isOpenNow: true,
    rating: 4,
    isClosedTemporarily: true,
  },
  {
    name: "Farmhouse Kitchen Thai",
    icon: "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png",
    photo:
      "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
    address: "123 Main Street",
    isOpenNow: true,
    rating: 4,
    isClosedTemporarily: true,
  },
  {
    name: "Farmhouse Kitchen Thai Cuisine1",
    icon: "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png",
    photo:
      "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
    address: "123 Main Street",
    isOpenNow: true,
    rating: 4,
    isClosedTemporarily: true,
  },
  {
    name: "Farmhouse Kitchen Thai Cuisine2",
    icon: "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png",
    photo:
      "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
    address: "123 Main Street",
    isOpenNow: true,
    rating: 4,
    isClosedTemporarily: true,
  },
];

export const Info = styled.View(({ theme }) => ({
  padding: theme.space[3],
}));

export const Rating = styled.View(({ theme }) => ({
  flexDirection: "row",
  paddingTop: theme.space[2],
  paddingBottom: theme.space[2],
}));

export const Open = styled.View`
  /* margin-left: auto; */
  flex: 1;
  flex-direction: row;
  /* align-items: center; */
  justify-content: flex-end;
`;
export const RatingOpenContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const RestaurantCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.colors.bg.primary,
  marginBottom: theme.size[1],
}));

export const RestaurantCardCover = styled(Card.Cover)(({ theme }) => ({
  padding: theme.space[3],
  backgroundColor: theme.colors.bg.primary,
}));

export const ImageContainer = styled.Image(({ theme }) => ({
  marginLeft: theme.space[2],
  width: 15,
  height: 15,
}));
