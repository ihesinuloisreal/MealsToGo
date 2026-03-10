import type { DefaultTheme } from "styled-components/native";
import { styled } from "styled-components/native";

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

type PositionVariant = "top" | "left" | "bottom";
type SizeVariant = "small" | "medium" | "large";

interface SpacerProps {
  $position?: PositionVariant;
  $size?: SizeVariant;
}

const sizeVariant: Record<SizeVariant, number> = {
  small: 1,
  medium: 2,
  large: 3,
};

const positionVariant: Record<PositionVariant, string> = {
  top: "margin-top",
  left: "margin-left",
  bottom: "margin-bottom",
};

const getVariant = (
  position: PositionVariant,
  size: SizeVariant,
  theme: DefaultTheme,
) => {
  const sizeValue = sizeVariant[size];
  const property = positionVariant[position];
  const value = theme.space[sizeValue];

  return {
    [property]: value,
  };
};

export const Spacer = styled.View<SpacerProps>`
  ${({ $position = "top", $size = "small", theme }) =>
    getVariant($position, $size, theme)};
`;
