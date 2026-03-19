import "styled-components/native";

declare module "styled-components/native" {
  export interface DefaultTheme {
    colors: {
      brand: {
        primary: string;
        secondary: string;
        muted: string;
      };
      ui: {
        primary: string;
        secondary: string;
        tertiary: string;
        quaternary: string;
        disabled: string;
        error: string;
        success: string;
      };
      bg: {
        primary: string;
        secondary: string;
      };
      text: {
        primary: string;
        secondary: string;
        disabled: string;
        inverse: string;
        error: string;
        success: string;
      };
    };
    space: number[];
    lineHeights: {
      title: string;
      copy: string;
    };
    size: string[];
    fonts: {
      body: string;
      heading: string;
      monospace: string;
    };
    fontSize: {
      caption: string;
      button: string;
      body: string;
      title: string;
      h5: string;
      h4: string;
      h3: string;
      // Add more if needed
    };
    fontWeights: {
      regular: number;
      medium: number;
      bold: number;
    };
  }
}
