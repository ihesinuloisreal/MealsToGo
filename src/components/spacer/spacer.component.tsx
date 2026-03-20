import { styled, useTheme } from "styled-components/native";

type PositionVariant = "top" | "left" | "bottom" | "right";
type SizeVariant = "small" | "medium" | "large";

const sizeVariant: Record<SizeVariant, number> = {
  small: 1,
  medium: 2,
  large: 3,
};

const positionVariant: Record<
  PositionVariant,
  "marginTop" | "marginLeft" | "marginBottom" | "marginRight"
> = {
  top: "marginTop",
  left: "marginLeft",
  bottom: "marginBottom",
  right: "marginRight",
};

interface Props {
  $position?: PositionVariant;
  $size?: SizeVariant;
  children?: React.ReactNode;
}
const SpacerView = styled.View``;

export const Spacer = ({
  $position = "left",
  $size = "small",
  children,
}: Props) => {
  const theme = useTheme();
  const positionKey = positionVariant[$position];
  const sizeValue = sizeVariant[$size];
  const outcome = theme.space[sizeValue];
  const finalStyle = { [positionKey]: outcome };
  return <SpacerView style={finalStyle}>{children}</SpacerView>;
};
