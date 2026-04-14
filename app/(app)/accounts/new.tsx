import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { useCreateAccount } from "../../../src/hooks/usePayables";

type AccountType = "cash" | "checking" | "savings" | "investment";

const ACCOUNT_TYPES: { value: AccountType; label: string }[] = [
  { value: "cash", label: "Efectivo" },
  { value: "checking", label: "Cuenta" },
  { value: "savings", label: "Ahorro" },
  { value: "investment", label: "Inversión" },
];

export default function NewAccountScreen() {
  const router = useRouter();
  const { mutate, isPending, isError, error } = useCreateAccount();

  const [name, setName] = useState("");
  const [type, setType] = useState<AccountType>("cash");
  const [balance, setBalance] = useState("");
  const [currency, setCurrency] = useState("MXN");

  const isValid = name.trim().length > 0 && balance.trim().length > 0;

  const errorMessage = (() => {
    if (!isError) return null;
    const status = (error as any)?.response?.status;
    if (status === 422) return "Revisá los datos ingresados e intentá de nuevo.";
    return "Error al crear la cuenta. Intentá de nuevo.";
  })();

  function handleSubmit() {
    if (!isValid) return;
    mutate(
      {
        name: name.trim(),
        type,
        balance: parseFloat(balance) || 0,
        currency: currency.trim().toUpperCase() || "MXN",
      },
      {
        onSuccess: () => router.back(),
      }
    );
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 40 }}>
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Text className="text-indigo-600 text-base font-medium">← Volver</Text>
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-gray-900">Nueva cuenta</Text>
        </View>

        {/* Nombre */}
        <Text className="text-sm text-gray-500 mb-1">Nombre</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900 mb-4"
          placeholder="Ej: Efectivo, BBVA, Mercado Pago"
          placeholderTextColor="#9ca3af"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          returnKeyType="next"
        />

        {/* Tipo de cuenta */}
        <Text className="text-sm text-gray-500 mb-2">Tipo de cuenta</Text>
        <View className="flex-row mb-4">
          {ACCOUNT_TYPES.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              className={`flex-1 py-2 items-center rounded-xl mr-2 border ${
                type === opt.value
                  ? "bg-indigo-600 border-indigo-600"
                  : "bg-white border-gray-300"
              }`}
              onPress={() => setType(opt.value)}
            >
              <Text
                className={`text-xs font-medium ${
                  type === opt.value ? "text-white" : "text-gray-600"
                }`}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Balance inicial */}
        <Text className="text-sm text-gray-500 mb-1">Balance inicial</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900 mb-4"
          placeholder="0.00"
          placeholderTextColor="#9ca3af"
          value={balance}
          onChangeText={setBalance}
          keyboardType="decimal-pad"
          returnKeyType="next"
        />

        {/* Moneda */}
        <Text className="text-sm text-gray-500 mb-1">Moneda</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900 mb-6"
          placeholder="MXN"
          placeholderTextColor="#9ca3af"
          value={currency}
          onChangeText={setCurrency}
          autoCapitalize="characters"
          maxLength={3}
          returnKeyType="done"
        />

        {/* Error inline */}
        {errorMessage && (
          <Text className="text-red-500 text-sm mb-4">{errorMessage}</Text>
        )}

        {/* Botón crear */}
        <TouchableOpacity
          className={`rounded-xl py-4 items-center ${
            isPending || !isValid ? "bg-indigo-300" : "bg-indigo-600"
          }`}
          onPress={handleSubmit}
          disabled={isPending || !isValid}
        >
          {isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-base">Crear cuenta</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
