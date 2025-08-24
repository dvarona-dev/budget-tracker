import { Dimensions } from "react-native";

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
  Dimensions.get("window");

export const FLOATING_MENU = {
  buttonSize: 45,
  menuItemSize: 40,
  menuItemSpacing: 50,
  bottomOffset: 30,
  rightOffset: 30,
};
