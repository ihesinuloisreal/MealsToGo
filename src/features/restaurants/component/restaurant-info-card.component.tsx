import { SvgXml } from "react-native-svg";
import open from "../../../../assets/svg/open.js";
import star from "../../../../assets/svg/star.js";
import { Spacer } from "../../../components/spacer/spacer.component";
import { Text } from "../../../components/typography/text.component";
import {
  ImageContainer,
  Info,
  Open,
  Rating,
  RatingOpenContainer,
  RestaurantCard,
  RestaurantCardCover,
} from "./restaurant-infor-card.styles";

interface RestaurantProp {
  name: string;
  icon: string;
  photos: string;
  vicinity: string;
  isOpenNow: boolean;
  userRatingsTotal: number;
  isClosedTemporarily: boolean;
}

export const RestaurantInfoCard = ({
  name,
  icon,
  photos,
  vicinity,
  isOpenNow,
  userRatingsTotal,
  isClosedTemporarily,
}: RestaurantProp) => {
  // const { name, icon, photo, address, isOpenNow, rating, isClosedTemporarily } =
  //   restaurant;
  // const ratingArray = Array.from(new Array(Math.floor(userRatingsTotal)));
  const ratingArray = Array.from({
    length: Math.floor(userRatingsTotal || 0),
  });
  return (
    <>
      <RestaurantCard elevation={5}>
        <RestaurantCardCover source={{ uri: photos }} />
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
                <Spacer $position="right" $size="small">
                  <Text $variant="error">Closed Temporarily</Text>
                </Spacer>
              )}

              {isOpenNow && <SvgXml xml={open} width={20} height={20} />}
              <Spacer $position="top" $size="small">
                <ImageContainer source={{ uri: icon }} />
              </Spacer>
            </Open>
          </RatingOpenContainer>
          <Text $variant="caption">{vicinity}</Text>
        </Info>
      </RestaurantCard>
    </>
  );
};
