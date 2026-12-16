import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { TareasProvider } from "../components/TareasContext";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <TareasProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }} >
          <Stack.Screen name="(tabs)"/>
          <Stack.Screen name="nueva"/>
        </Stack>
      </TareasProvider>
    </SafeAreaProvider>
  );
}
