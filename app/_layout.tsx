import { useEffect } from "react";
import { Stack, Redirect } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ActivityIndicator, View } from "react-native";
import { useAuthStore } from "../src/store/auth";
import dayjs from "dayjs";
import "dayjs/locale/es";
import "../global.css";

dayjs.locale("es");

const queryClient = new QueryClient();

export default function RootLayout() {
  const { token, isHydrating, setToken, clear } = useAuthStore();

  useEffect(() => {
    SecureStore.getItemAsync("auth_token")
      .then((stored) => {
        if (stored) setToken(stored);
        else clear();
      })
      .catch(() => clear());
  }, []);

  if (isHydrating) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" }}>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!!token}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
        <Stack.Protected guard={!token}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </QueryClientProvider>
  );
}
