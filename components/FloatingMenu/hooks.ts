import { useState } from "react";
import { Animated } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NavigationScreens } from "@/types/screens";

export const useFloatingMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [animation] = useState(new Animated.Value(0));
  const navigation = useNavigation();

  const toggleMenu = () => {
    const toValue = isOpen ? 0 : 1;

    Animated.spring(animation, {
      toValue,
      useNativeDriver: false,
      tension: 100,
      friction: 8,
    }).start();

    setIsOpen(!isOpen);
  };

  const navigateAndClose = (screen: NavigationScreens) => {
    navigation.navigate(screen as never);
    toggleMenu();
  };

  const getMenuItemStyle = (index: number) => ({
    transform: [
      {
        translateY: animation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -(50 * (index + 1))],
        }),
      },
    ],
    opacity: animation,
  });

  const getIconRotation = () =>
    animation.interpolate({
      inputRange: [0, 1],
      outputRange: ["0deg", "180deg"],
    });

  return {
    isOpen,
    animation,
    toggleMenu,
    navigateAndClose,
    getMenuItemStyle,
    getIconRotation,
  };
};
