import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "expo-status-bar";
import { screenConfigs, screenOptions } from "./App.styles";
import HomeScreen from "./screens/Home";
import CreateScreen from "./screens/Create";
import { RootStackParamList } from "./types/screens";

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={screenOptions}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={screenConfigs.Home}
        />
        <Stack.Screen
          name="Create"
          component={CreateScreen}
          options={screenConfigs.Create}
        />
      </Stack.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}
