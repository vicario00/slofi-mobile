import { View, Text } from "react-native";
import dayjs from "dayjs";
import { Transaction } from "../types/transaction";

interface TransactionItemProps {
  item: Transaction;
}

export default function TransactionItem({ item }: TransactionItemProps) {
  const isExpense = item.type === "expense";

  return (
    <View className="px-6 py-4 border-b border-gray-100 flex-row items-center justify-between">
      <View className="flex-1 mr-3">
        <Text className="text-base font-medium text-gray-900" numberOfLines={1}>
          {item.description}
        </Text>
        {item.merchant && (
          <Text className="text-sm text-gray-500" numberOfLines={1}>
            {item.merchant}
          </Text>
        )}
        <Text className="text-xs text-gray-400 mt-1">
          {dayjs(item.transacted_at).format("DD/MM/YYYY")}
        </Text>
      </View>
      <Text
        className={`text-base font-bold ${isExpense ? "text-red-500" : "text-green-600"}`}
      >
        {isExpense ? "-" : "+"}${Math.abs(item.amount).toLocaleString("es-AR")}
      </Text>
    </View>
  );
}
