import { Platform, useColorScheme } from 'react-native';

const font = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif',
  default: '"Trebuchet MS", Verdana, sans-serif',
});

const sizes = {
  small: 14,
  body: 16,
  title: 24,
  big: 56,
};

export const lightTheme = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    text: '#222222',
    muted: '#5F6B7A',
    card: '#F2F2F2',
    border: '#D0D7DE',
    primary: '#1F6FEB',
    onPrimary: '#FFFFFF',
    error: '#C62828',
  },
  font,
  sizes,
};

export type Theme = typeof lightTheme;

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#121212',
    text: '#FFFFFF',
    muted: '#A0AAB4',
    card: '#1E1E1E',
    border: '#333333',
    primary: '#58A6FF',
    onPrimary: '#0D1117',
    error: '#FF6B6B',
  },
  font,
  sizes,
};

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme;
}