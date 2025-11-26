import { Stack, useRouter } from "expo-router";
import { Image, TouchableOpacity } from "react-native";
const userAvatar = require("@/assets/images/background/mim.jpg");

export default function TabsLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
        headerTitle: "homeScreen",
        headerStyle: {
          // height: 80, // agrandit le header
          backgroundColor: "#0d92f1ff",
        },
        headerRight: () => (
          <TouchableOpacity
            onPress={() => router.push("/Profile")}
            style={{ paddingTop: 35, marginTop: -5 }}
          >
            <Image
              source={userAvatar}
              style={{ width: 70, height: 70, borderRadius: 70, flex: 10 }}
            />
          </TouchableOpacity>
        ),
      }}
    >
      <Stack.Screen name="home" />
      <Stack.Screen name="Profile" />
      {/* <Stack.Screen name="modal" /> */}
    </Stack>
  );
}
