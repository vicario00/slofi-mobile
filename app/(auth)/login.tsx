import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLoginMutation } from "../../src/hooks/useAuth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate, isPending, isError, error } = useLoginMutation();

  const errorMessage = (() => {
    if (!isError) return null;
    const status = (error as any)?.response?.status;
    if (status === 401) return "Credenciales inválidas";
    if (!status) return "No se puede conectar al servidor";
    return "Ocurrió un error. Intentá de nuevo.";
  })();

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="flex-1 justify-center px-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">Slofi</Text>
        <Text className="text-base text-gray-500 mb-8">
          Ingresá para continuar
        </Text>

        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base text-gray-900"
          placeholder="Email"
          placeholderTextColor="#9ca3af"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-2 text-base text-gray-900"
          placeholder="Contraseña"
          placeholderTextColor="#9ca3af"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {errorMessage && (
          <Text className="text-red-500 text-sm mb-4">{errorMessage}</Text>
        )}

        <TouchableOpacity
          className={`rounded-xl py-4 mt-4 items-center ${
            isPending ? "bg-indigo-300" : "bg-indigo-600"
          }`}
          onPress={() => mutate({ email, password })}
          disabled={isPending}
        >
          {isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-base">Ingresar</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
