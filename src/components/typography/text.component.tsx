import styled, { DefaultTheme, useTheme } from "styled-components/native";

const defaultTextStyles = (theme: DefaultTheme) => `
    font-family: ${theme.fonts.body};
    font-weight: ${theme.fontWeights.regular};
    color: ${theme.colors.text.primary};
    flex-wrap: wrap;
    margin-top: 0px;
    margin-bottom: 0px;
`;
const body = (theme: DefaultTheme) => `
    font-size: ${theme.fontSize.body}
`;
const caption = (theme: DefaultTheme) => `
    color: ${theme.colors.ui.primary};
  font-family: ${theme.fonts.body};
  font-size: ${theme.fontSize.caption};
`;
const hint = (theme: DefaultTheme) => `
    font-size: ${theme.fontSize.body}
`;
const error = (theme: DefaultTheme) => `
    color: ${theme.colors.text.error}
`;
// const caption = (theme: DefaultTheme) => `
//     font-size: ${theme.fontSize.caption};
//     fontweight: ${theme.fontWeights.bold}
// `;
const label = (theme: DefaultTheme) => `
    font-family: ${theme.fonts.heading};
    font-size: ${theme.fontSize.body};
    font-weight: ${theme.fontWeights.medium};

`;

type Variant = keyof typeof variants;
const variants = {
  body,
  label,
  caption,
  error,
  hint,
};

interface StyleProps {
  $variant: Variant;
}
const TextView = styled.Text<StyleProps>`
  ${({ theme }) => defaultTextStyles(theme)}
  ${({ theme, $variant }) => variants[$variant](theme)}
`;

interface Props {
  $variant?: Variant;
  children: React.ReactNode;
}

export const Text = ({ $variant = "body", children }: Props) => {
  useTheme(); // optional if you need it elsewhere
  return <TextView $variant={$variant}>{children}</TextView>;
};
