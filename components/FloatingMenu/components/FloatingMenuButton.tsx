import React from "react";
import { TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { floatingMenuStyles } from "../styles";
import { theme } from "@/const/theme";

interface FloatingMenuButtonProps {
  isOpen: boolean;
  iconRotation: Animated.AnimatedAddition<string>;
  onPress: () => void;
}

export const FloatingMenuButton: React.FC<FloatingMenuButtonProps> = ({
  isOpen,
  iconRotation,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={floatingMenuStyles.floatingButton}
      onPress={onPress}
    >
      <Animated.View style={{ transform: [{ rotate: iconRotation }] }}>
        <Ionicons
          name={isOpen ? "close" : "menu"}
          size={theme.fontSize.xxlarge}
          color={theme.colors.white}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};
