import { useLocalSearchParams, useRouter } from "expo-router";
import { View, Text, ActivityIndicator } from "react-native";
import { ParseDraft } from "../../../src/types/transaction";
import { useAccounts, useCreditCards } from "../../../src/hooks/usePayables";
import { useCreateTransaction } from "../../../src/hooks/useTransactions";
import ConfirmForm from "../../../src/components/ConfirmForm";

export default function ConfirmScreen() {
  const { draft: draftParam } = useLocalSearchParams<{ draft: string }>();
  const router = useRouter();
  const draft: ParseDraft = JSON.parse(draftParam ?? "{}");

  const { data: accounts = [], isLoading: accountsLoading } = useAccounts();
  const { data: creditCards = [], isLoading: cardsLoading } = useCreditCards();
  const { mutate, isPending, isError, error } = useCreateTransaction();

  const isLoading = accountsLoading || cardsLoading;

  const confirmationMessage = draft.requires_confirmation
    ? "Revisá los campos antes de confirmar"
    : "¿Todo se ve bien?";

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="px-6 pt-4">
        <Text className="text-2xl font-bold text-gray-900 mb-2">Confirmar</Text>
        <View
          className={
            draft.requires_confirmation
              ? "rounded-xl px-4 py-3 mb-4 bg-yellow-50 border border-yellow-300"
              : "rounded-xl px-4 py-3 mb-4 bg-green-50 border border-green-300"
          }
        >
          <Text
            className={
              draft.requires_confirmation ? "text-yellow-800" : "text-green-800"
            }
          >
            {confirmationMessage}
          </Text>
        </View>
        {isError && (
          <Text className="text-red-500 text-sm mb-2">
            {(error as any)?.response?.data?.message ??
              "Error al guardar. Intentá de nuevo."}
          </Text>
        )}
      </View>
      <ConfirmForm
        key={draftParam}
        draft={draft}
        accounts={accounts}
        creditCards={creditCards}
        isPending={isPending}
        onSubmit={(payload) =>
          mutate(payload, {
            onSuccess: () => router.replace("/(app)/history"),
          })
        }
      />
    </View>
  );
}
