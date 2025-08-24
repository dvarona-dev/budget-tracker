import React from "react";
import { ScreenLayout } from "../layout";
import { createStyles } from "./styles";

export default function CreateScreen() {
  return (
    <ScreenLayout
      title="Create Screen"
      subtitle="Add new budget entries here"
      containerStyle={createStyles.container}
      titleStyle={createStyles.title}
      subtitleStyle={createStyles.subtitle}
    />
  );
}
