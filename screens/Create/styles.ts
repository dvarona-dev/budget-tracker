import { theme } from "@/const/theme";
import { StyleSheet } from "react-native";

export const createStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.dark,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: theme.fontSize.title,
    fontWeight: "bold",
    marginBottom: theme.spacing.sm,
    color: theme.colors.text.primary,
  },
  subtitle: {
    fontSize: theme.fontSize.medium,
    color: theme.colors.text.secondary,
  },
});
