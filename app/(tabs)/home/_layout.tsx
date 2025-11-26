import { useColorScheme } from "@/hooks/use-color-scheme";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function HomeLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack >
        {/* Login screen */}
        <Stack.Screen 
          name="login" 
          options={{ headerShown: false }} 
        />

        {/* Register screen */}
        <Stack.Screen 
          name="search" 
          options={{ headerShown: false }} 
        /><Stack.Screen 
          name="images" 
          options={{ headerShown: false }} 
        />
      </Stack>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
