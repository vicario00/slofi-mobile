import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { useAccounts } from "../../../src/hooks/usePayables";
import { Account } from "../../../src/types/transaction";

const ACCOUNT_TYPE_LABEL: Record<string, string> = {
  cash: "Efectivo",
  checking: "Cuenta corriente",
  savings: "Ahorro",
  investment: "Inversión",
};

function AccountItem({ item }: { item: Account }) {
  const typeLabel = ACCOUNT_TYPE_LABEL[item.type] ?? item.type;

  return (
    <View className="border border-gray-100 rounded-xl px-4 py-3 mb-3">
      <View className="flex-row justify-between items-center">
        <View className="flex-1">
          <Text className="text-base font-semibold text-gray-900">{item.name}</Text>
          <View className="mt-1">
            <Text className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full self-start overflow-hidden">
              {typeLabel}
            </Text>
          </View>
        </View>
        <Text className="text-base font-semibold text-green-600">
          {item.currency} {item.balance.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
        </Text>
      </View>
    </View>
  );
}

export default function AccountsScreen() {
  const router = useRouter();
  const { data: accounts, isLoading, isError, refetch, isRefetching } = useAccounts();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-gray-500 text-base mb-4 text-center">
          No se pudieron cargar las cuentas
        </Text>
        <TouchableOpacity
          className="bg-indigo-600 rounded-xl px-6 py-3"
          onPress={() => refetch()}
        >
          <Text className="text-white font-semibold">Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="px-6 pt-4 pb-2 flex-row justify-between items-center">
        <Text className="text-2xl font-bold text-gray-900">Cuentas</Text>
      </View>

      <FlatList
        data={accounts ?? []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <AccountItem item={item} />}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: 80 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor="#4f46e5"
          />
        }
        ListEmptyComponent={
          <View className="items-center justify-center pt-20">
            <Text className="text-gray-400 text-base">No tenés cuentas todavía</Text>
          </View>
        }
      />

      <TouchableOpacity
        className="absolute bottom-6 right-6 bg-indigo-600 w-14 h-14 rounded-full items-center justify-center shadow-md"
        onPress={() => router.push("/(app)/accounts/new")}
        accessibilityLabel="Agregar cuenta"
      >
        <Text className="text-white text-3xl font-light leading-none">+</Text>
      </TouchableOpacity>
    </View>
  );
}
