import FloatingMenu from "@/components/FloatingMenu";
import React from "react";
import { View, Text, ViewStyle, TextStyle } from "react-native";

interface ScreenLayoutProps {
  title: string;
  subtitle: string;
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
  showFloatingMenu?: boolean;
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  title,
  subtitle,
  containerStyle,
  titleStyle,
  subtitleStyle,
  showFloatingMenu = true,
}) => {
  return (
    <View style={containerStyle}>
      <Text style={titleStyle}>{title}</Text>
      <Text style={subtitleStyle}>{subtitle}</Text>
      {showFloatingMenu && <FloatingMenu />}
    </View>
  );
};
