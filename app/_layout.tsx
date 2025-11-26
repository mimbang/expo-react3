import { AuthProvider } from "@/Context/AuthContext";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    
      <ThemeProvider  value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <AuthProvider>
        <Slot />       {/* Expo Router affiche automatiquement login/home */}
        <StatusBar style="auto" />
        </AuthProvider>
      </ThemeProvider>
    
  );
}
