import { useMutation } from "@tanstack/react-query";
import * as SecureStore from "expo-secure-store";
import { login, logout as apiLogout } from "../api/auth";
import { useAuthStore } from "../store/auth";

export function useLoginMutation() {
  const setToken = useAuthStore((s) => s.setToken);

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login({ email, password }),
    onSuccess: async (data) => {
      await SecureStore.setItemAsync("auth_token", data.token);
      setToken(data.token);
      // Stack.Protected handles navigation automatically
    },
  });
}

export function useLogout() {
  const clear = useAuthStore((s) => s.clear);

  return async () => {
    try {
      await apiLogout();
    } catch (_) {
      // best-effort
    }
    await SecureStore.deleteItemAsync("auth_token");
    clear();
    // Stack.Protected handles redirect to login automatically
  };
}
