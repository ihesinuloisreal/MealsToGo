import { View } from "react-native";
import { Card } from "react-native-paper";
import { SvgXml } from "react-native-svg";
import { styled } from "styled-components/native";
import open from "../../../../assets/svg/open.js";
import star from "../../../../assets/svg/star.js";
import { Spacer } from "../../../components/spacer/spacer.component";
import { Text } from "../../../components/typography/text.component";

const restaurant = {
  name: "Farmhouse Kitchen Thai Cuisine",
  icon: "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/lodging-71.png",
  photo:
    "https://media.istockphoto.com/id/1457433817/cs/fotografie/skupina-zdrav%C3%BDch-potravin-pro-flexitari%C3%A1nskou-stravu.jpg?s=612x612&w=0&k=20&c=JwN9ZVtPNaoIdQcVeH4-U0T3UZNuQJtHffSHNJTKWqk=",
  address: "123 Main Street",
  isOpenNow: true,
  rating: 4,
  isClosedTemporarily: true,
};

const Info = styled.View(({ theme }) => ({
  padding: theme.space[3],
}));

const Rating = styled.View(({ theme }) => ({
  flexDirection: "row",
  paddingTop: theme.space[2],
  paddingBottom: theme.space[2],
}));

const Open = styled.View`
  /* margin-left: auto; */
  flex: 1;
  flex-direction: row;
  /* align-items: center; */
  justify-content: flex-end;
`;
const RatingOpenContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

const RestaurantCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.colors.bg.primary,
  marginBottom: theme.size[1],
}));

const RestaurantCardCover = styled(Card.Cover)(({ theme }) => ({
  padding: theme.space[3],
  backgroundColor: theme.colors.bg.primary,
}));

const ImageContainer = styled.Image(({ theme }) => ({
  marginLeft: theme.space[2],
  width: 15,
  height: 15,
}));

export const RestaurantInfoCard = () => {
  const { name, icon, photo, address, isOpenNow, rating, isClosedTemporarily } =
    restaurant;
  const ratingArray = Array.from(new Array(Math.floor(rating)));
  return (
    <>
      <RestaurantCard elevation={5}>
        <RestaurantCardCover source={{ uri: photo }} />
        <Info>
          <Text $variant="label">{name}</Text>
          <RatingOpenContainer>
            <Rating>
              {ratingArray.map((_, index) => (
                <SvgXml key={index} xml={star} width={20} height={20} />
              ))}
            </Rating>

            <Open>
              {isClosedTemporarily && (
                <Spacer $position="bottom" $size="small">
                  <Text $variant="error">Closed Temporarily</Text>
                </Spacer>
              )}
              {/* <Spacer $position="left" $size="small"> */}

              {isOpenNow && <SvgXml xml={open} width={20} height={20} />}

              <ImageContainer source={{ uri: icon }} />
            </Open>
          </RatingOpenContainer>
          <Text $variant="caption">{address}</Text>
        </Info>
      </RestaurantCard>

      <View style={{ backgroundColor: "blue" }}>
        <Spacer $position="bottom" $size="large" />
        <View style={{ height: 50, backgroundColor: "red" }} />
      </View>
    </>
  );
};
