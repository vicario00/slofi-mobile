import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useCreditCards } from "../../../src/hooks/usePayables";
import { CreditCard } from "../../../src/types/transaction";
import dayjs from "dayjs";

function getNextPaymentDue(cutoffDay: number, graceDays: number): string {
  const today = dayjs();
  const cutoffThisMonth = today.date(cutoffDay);
  const paymentDueThisMonth = cutoffThisMonth.add(graceDays, "day");

  // Si aún estamos dentro del período de pago (corte ya pasó pero pago no venció)
  if (!paymentDueThisMonth.isBefore(today, "day")) {
    return paymentDueThisMonth.format("D [de] MMMM");
  }

  // Si ya pasó la fecha de pago de este mes → mostrar el del próximo ciclo
  const cutoffNextMonth = cutoffThisMonth.add(1, "month");
  return cutoffNextMonth.add(graceDays, "day").format("D [de] MMMM");
}

function CreditCardItem({ card }: { card: CreditCard }) {
  const paymentDue = getNextPaymentDue(card.cutoff_day, card.payment_grace_days);

  return (
    <View className="border border-gray-100 rounded-xl px-4 py-3 mb-3">
      <View className="flex-row justify-between items-center">
        <Text className="text-base font-semibold text-gray-900">{card.name}</Text>
        <Text className="text-sm text-gray-400">···{card.last_four}</Text>
      </View>
      <View className="flex-row justify-between mt-2">
        <Text className="text-sm text-gray-500">
          Corte: día {card.cutoff_day}
        </Text>
        <Text className="text-sm text-gray-500">
          Pago límite: {paymentDue}
        </Text>
      </View>
      <Text className="text-sm font-medium text-gray-700 mt-1">
        Límite: {card.currency} {card.credit_limit.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
      </Text>
    </View>
  );
}

export default function CardsScreen() {
  const router = useRouter();
  const { data: cards, isLoading } = useCreditCards();

  return (
    <View className="flex-1 bg-white px-4 pt-12">
      <Text className="text-2xl font-bold text-gray-900 mb-6">Tarjetas</Text>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#4f46e5" />
        </View>
      ) : cards && cards.length > 0 ? (
        <FlatList
          data={cards}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <CreditCardItem card={item} />}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View className="flex-1 items-center justify-center">
          <Text className="text-base text-gray-500">No tenés tarjetas todavía</Text>
        </View>
      )}

      <TouchableOpacity
        onPress={() => router.push("/(app)/cards/new")}
        className="absolute bottom-8 right-6 bg-indigo-600 w-14 h-14 rounded-full items-center justify-center shadow-lg"
      >
        <Text className="text-white text-3xl font-light">+</Text>
      </TouchableOpacity>
    </View>
  );
}
