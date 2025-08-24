import React from "react";
import { TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { floatingMenuStyles } from "../styles";
import { theme } from "@/const/theme";

interface FloatingMenuItemProps {
  style: any;
  iconName: keyof typeof Ionicons.glyphMap;
  iconSize: number;
  onPress: () => void;
}

export const FloatingMenuItem: React.FC<FloatingMenuItemProps> = ({
  style,
  iconName,
  iconSize,
  onPress,
}) => {
  return (
    <Animated.View style={[floatingMenuStyles.menuItem, style]}>
      <TouchableOpacity style={floatingMenuStyles.menuButton} onPress={onPress}>
        <Ionicons name={iconName} size={iconSize} color={theme.colors.white} />
      </TouchableOpacity>
    </Animated.View>
  );
};
