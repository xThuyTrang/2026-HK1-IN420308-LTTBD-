import type { NavigatorScreenParams } from '@react-navigation/native';

// Shared types used across the app
export interface Cafe {
  id: string;
  name: string;
  address: string;
  rating: number;
  price: string;
  tags: string[];
  lat: number;
  lng: number;
  desc: string;
  // How many 1-star ... 5-star ratings the cafe received
  ratingCounts: number[];
}

// Screens inside the stack of the first tab
export type RootStackParamList = {
  Home: undefined;
  Detail: { cafe: Cafe };
};

// Bottom tabs; the Explore tab holds the stack above
export type TabParamList = {
  Explore: NavigatorScreenParams<RootStackParamList>;
  Favorites: undefined;
  Profile: undefined;
};
