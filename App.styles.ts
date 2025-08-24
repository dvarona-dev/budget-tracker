import { theme } from "./const/theme";

export const screenOptions = {
  headerStyle: {
    backgroundColor: theme.colors.primary,
  },
  headerTintColor: theme.colors.white,
  headerTitleStyle: {
    fontWeight: "bold" as const,
  },
};

export const screenConfigs = {
  Home: {
    title: "Budget Tracker",
    headerLeft: () => null,
  },
  Create: {
    title: "Create Entry",
  },
};
