import { styled, useTheme } from "styled-components/native";

// const TopSmall = styled(View)`
//   margin-top: ${(props) => props.theme.space[1]};
// `;
// const TopMedium = styled(View)`
//   margin-top: ${(props) => props.theme.space[1]};
// `;
// const TopLarge = styled(View)`
//   margin-top: ${(props) => props.theme.space[1]};
// `;

// export const Spacer = ({
//   variant,
// }: {
//   variant?: string;
// }): React.ReactElement => {
//   if (variant === "top-medium") {
//     return React.createElement(TopMedium);
//   } else if (variant === "top-large") {
//     return React.createElement(TopLarge);
//   } else {
//     return React.createElement(TopSmall);
//   }
// };

//Define types for better safety (optional but recommended)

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
const SpacerView = styled.View`
  min-height: 1px;
`;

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
  console.log(finalStyle); // Debugging log
  return <SpacerView style={finalStyle}>{children}</SpacerView>;
};
