import React from "react";
import { View } from "react-native";
import { useFloatingMenu } from "./hooks";
import { floatingMenuStyles } from "./styles";
import { FloatingMenuItem } from "./components/FloatingMenuItem";
import { theme } from "@/const/theme";
import { FloatingMenuButton } from "./components/FloatingMenuButton";

export default function FloatingMenu() {
  const {
    isOpen,
    toggleMenu,
    navigateAndClose,
    getMenuItemStyle,
    getIconRotation,
  } = useFloatingMenu();

  return (
    <View style={floatingMenuStyles.container}>
      {/* Add Entry Button */}
      <FloatingMenuItem
        style={getMenuItemStyle(1)}
        iconName="add"
        iconSize={theme.fontSize.xlarge}
        onPress={() => navigateAndClose("Create")}
      />

      {/* Home Button */}
      <FloatingMenuItem
        style={getMenuItemStyle(0)}
        iconName="home"
        iconSize={theme.fontSize.large}
        onPress={() => navigateAndClose("Home")}
      />

      {/* Toggle Button */}
      <FloatingMenuButton
        isOpen={isOpen}
        iconRotation={getIconRotation()}
        onPress={toggleMenu}
      />
    </View>
  );
}
