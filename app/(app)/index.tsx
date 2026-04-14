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
import { useParseMutation } from "../../src/hooks/useParse";
import { useLogout } from "../../src/hooks/useAuth";

export default function InputScreen() {
  const [text, setText] = useState("");
  const logout = useLogout();
  const { mutate, isPending, isError, error } = useParseMutation(() => setText(""));

  const errorMessage = (() => {
    if (!isError) return null;
    const status = (error as any)?.response?.status;
    if (status === 503) return "El parser no está disponible. Intentá de nuevo.";
    return "Error al procesar el texto. Intentá de nuevo.";
  })();

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="flex-1 justify-center px-6">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-2xl font-bold text-gray-900">Registrar</Text>
          <TouchableOpacity onPress={logout}>
            <Text className="text-sm text-indigo-600 font-medium">Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
        <Text className="text-sm text-gray-500 mb-6">
          Describí tu transacción en texto libre
        </Text>

        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-base text-gray-900 min-h-[100px]"
          placeholder="Ej: Pagué $1500 en el super con visa"
          placeholderTextColor="#9ca3af"
          value={text}
          onChangeText={setText}
          multiline
          textAlignVertical="top"
        />

        {errorMessage && (
          <Text className="text-red-500 text-sm mb-4">{errorMessage}</Text>
        )}

        <TouchableOpacity
          className={`rounded-xl py-4 items-center ${
            isPending || !text.trim() ? "bg-indigo-300" : "bg-indigo-600"
          }`}
          onPress={() => mutate(text.trim())}
          disabled={isPending || !text.trim()}
        >
          {isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-base">Registrar</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
