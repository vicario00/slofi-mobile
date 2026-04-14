import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { useCreateCreditCard } from "../../../src/hooks/usePayables";

export default function NewCardScreen() {
  const router = useRouter();
  const { mutate: createCard, isPending, error } = useCreateCreditCard();

  const [name, setName] = useState("");
  const [lastFour, setLastFour] = useState("");
  const [cutoffDay, setCutoffDay] = useState("");
  const [graceDays, setGraceDays] = useState("20");
  const [creditLimit, setCreditLimit] = useState("");
  const [currency, setCurrency] = useState("MXN");

  function handleSubmit() {
    createCard(
      {
        name,
        last_four: lastFour,
        cutoff_day: Number(cutoffDay),
        payment_grace_days: Number(graceDays),
        credit_limit: Number(creditLimit),
        currency,
      },
      {
        onSuccess: () => {
          router.back();
        },
      }
    );
  }

  const isDisabled =
    isPending || !name || !lastFour || !cutoffDay || !graceDays || !creditLimit || !currency;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView className="flex-1 px-4 pt-12" keyboardShouldPersistTaps="handled">
        <Text className="text-2xl font-bold text-gray-900 mb-6">Nueva tarjeta</Text>

        {error ? (
          <View className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4">
            <Text className="text-sm text-red-600">
              Ocurrió un error al crear la tarjeta. Intentá de nuevo.
            </Text>
          </View>
        ) : null}

        <Text className="text-sm text-gray-500 mb-1">Nombre de la tarjeta</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
          placeholder="Ej: Oro BBVA"
          value={name}
          onChangeText={setName}
        />

        <Text className="text-sm text-gray-500 mb-1">Últimos 4 dígitos</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
          placeholder="1234"
          value={lastFour}
          onChangeText={setLastFour}
          keyboardType="numeric"
          maxLength={4}
        />

        <Text className="text-sm text-gray-500 mb-1">Día de corte</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
          placeholder="Ej: 8"
          value={cutoffDay}
          onChangeText={setCutoffDay}
          keyboardType="numeric"
        />

        <Text className="text-sm text-gray-500 mb-1">Días de gracia</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
          placeholder="20"
          value={graceDays}
          onChangeText={setGraceDays}
          keyboardType="numeric"
        />

        <Text className="text-sm text-gray-500 mb-1">Límite de crédito</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
          placeholder="Ej: 150000"
          value={creditLimit}
          onChangeText={setCreditLimit}
          keyboardType="numeric"
        />

        <Text className="text-sm text-gray-500 mb-1">Moneda</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-8"
          placeholder="MXN"
          value={currency}
          onChangeText={setCurrency}
          autoCapitalize="characters"
        />

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isDisabled}
          className={isDisabled ? "bg-indigo-300 rounded-xl py-4 items-center mb-8" : "bg-indigo-600 rounded-xl py-4 items-center mb-8"}
        >
          <Text className="text-white font-semibold text-base">
            {isPending ? "Creando..." : "Crear tarjeta"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
