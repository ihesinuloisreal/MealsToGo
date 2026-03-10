import { Text } from "react-native";
import { Card } from "react-native-paper";
import { styled } from "styled-components/native";
import open from "../../../../assets/svg/open.js";
import star from "../../../../assets/svg/star.js";

import { SvgXml } from "react-native-svg";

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

const Info = styled.View`
  padding: ${(props) => props.theme.space[3]};
`;

// const Spacer = styled.View`
//   padding: ${(props) => props.theme.space[2]};
// `;

const Rating = styled.View`
  flex-direction: row;
  padding-top: ${(props) => props.theme.space[2]};
  padding-bottom: ${(props) => props.theme.space[2]};
`;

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

const ClosedTemporarily = styled.Text`
  color: ${(props) => props.theme.colors.ui.error};
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSize.body};
  margin-right: ${(props) => props.theme.space[2]};
`;

const RestaurantCard = styled(Card)`
  background-color: ${(props) => props.theme.colors.bg.primary};
  margin-bottom: ${(props) => props.theme.size[1]};
`;
const RestaurantCardCover = styled(Card.Cover)`
  padding: ${(props) => props.theme.space[3]};
  background-color: ${(props) => props.theme.colors.bg.primary};
`;
const TitleText = styled(Text)`
  color: ${(props) => props.theme.colors.ui.primary};
  font-family: ${(props) => props.theme.fonts.heading};
  font-size: ${(props) => props.theme.fontSize.body};
`;
const Address = styled(Text)`
  color: ${(props) => props.theme.colors.ui.primary};
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSize.caption};
`;

const ImageContainer = styled.Image`
  margin-left: ${(props) => props.theme.space[2]};
  width: 15px;
  height: 15px;
`;

export const RestaurantInfoCard = () => {
  const { name, icon, photo, address, isOpenNow, rating, isClosedTemporarily } =
    restaurant;
  const ratingArray = Array.from(new Array(Math.floor(rating)));
  return (
    <RestaurantCard elevation={5}>
      <RestaurantCardCover source={{ uri: photo }} />
      <Info>
        <TitleText>{name}</TitleText>
        <RatingOpenContainer>
          <Rating>
            {ratingArray.map((_, index) => (
              <SvgXml key={index} xml={star} width={20} height={20} />
            ))}
          </Rating>
          <Open>
            {isClosedTemporarily && (
              <ClosedTemporarily>Closed Temporarily</ClosedTemporarily>
            )}
            {/* <Spacer $position="left" $size="small"> */}
            {isOpenNow && <SvgXml xml={open} width={20} height={20} />}
            {/* </Spacer> */}
            <ImageContainer source={{ uri: icon }} />
          </Open>
        </RatingOpenContainer>
        <Address>{address}</Address>
      </Info>
    </RestaurantCard>
  );
};
