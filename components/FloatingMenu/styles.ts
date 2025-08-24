import { StyleSheet } from "react-native";
import { FLOATING_MENU } from "./const";
import { theme } from "@/const/theme";

export const floatingMenuStyles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: FLOATING_MENU.bottomOffset,
    right: FLOATING_MENU.rightOffset,
    alignItems: "center",
    zIndex: 1000,
  },
  floatingButton: {
    width: FLOATING_MENU.buttonSize,
    height: FLOATING_MENU.buttonSize,
    borderRadius: theme.borderRadius.medium,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadow.medium,
  },
  menuItem: {
    position: "absolute",
    bottom: theme.spacing.xs,
  },
  menuButton: {
    width: FLOATING_MENU.menuItemSize,
    height: FLOATING_MENU.menuItemSize,
    borderRadius: FLOATING_MENU.menuItemSize / 2,
    backgroundColor: theme.colors.secondary,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadow.small,
  },
});
