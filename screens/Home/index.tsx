import React from "react";
import { ScreenLayout } from "../layout";
import { homeStyles } from "./styles";
import { useGetBudgets } from "./hooks";

export default function HomeScreen() {
  const { budgets, loading } = useGetBudgets();
  console.log("🚀 ~ HomeScreen ~ budgets:", budgets);
  return (
    <ScreenLayout
      title="Home Screen"
      subtitle="Welcome to your Budget Tracker!"
      containerStyle={homeStyles.container}
      titleStyle={homeStyles.title}
      subtitleStyle={homeStyles.subtitle}
    />
  );
}
