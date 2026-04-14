import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import {
  ParseDraft,
  Account,
  CreditCard,
  CreateTransactionPayload,
} from "../types/transaction";
import PayableSelector from "./PayableSelector";

interface ConfirmFormProps {
  draft: ParseDraft;
  accounts: Account[];
  creditCards: CreditCard[];
  isPending: boolean;
  onSubmit: (payload: CreateTransactionPayload) => void;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View className="mb-4">
      <Text className="text-sm text-gray-500 mb-1">{label}</Text>
      {children}
    </View>
  );
}

export default function ConfirmForm({
  draft,
  accounts,
  creditCards,
  isPending,
  onSubmit,
}: ConfirmFormProps) {
  const [amount, setAmount] = useState(draft.amount != null ? String(draft.amount) : "");
  const [type, setType] = useState<"income" | "expense">(draft.type);
  const [description, setDescription] = useState(draft.description);
  const [merchant, setMerchant] = useState(draft.merchant ?? "");
  const [date, setDate] = useState(draft.transacted_at ?? "");
  const [notes, setNotes] = useState(draft.notes ?? "");
  const [payable, setPayable] = useState<{
    type: "account" | "credit_card" | null;
    id: number | null;
  }>({
    type: draft.inferred_payable_type,
    id: draft.inferred_payable_id,
  });

  const handleSubmit = () => {
    onSubmit({
      amount: Number(amount),
      type,
      description,
      merchant: merchant || null,
      transacted_at: date,
      notes: notes || null,
      payable_type: payable.type,
      payable_id: payable.id,
    });
  };

  return (
    <ScrollView className="flex-1 px-6 pt-4">
      {/* Type toggle */}
      <Field label="Tipo">
        <View className="flex-row">
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl mr-2 items-center ${
              type === "expense" ? "bg-red-500" : "bg-gray-100"
            }`}
            onPress={() => setType("expense")}
          >
            <Text className={`font-semibold ${type === "expense" ? "text-white" : "text-gray-600"}`}>
              Gasto
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl items-center ${
              type === "income" ? "bg-green-500" : "bg-gray-100"
            }`}
            onPress={() => setType("income")}
          >
            <Text className={`font-semibold ${type === "income" ? "text-white" : "text-gray-600"}`}>
              Ingreso
            </Text>
          </TouchableOpacity>
        </View>
      </Field>

      <Field label="Monto">
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base"
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
        />
      </Field>

      <Field label="Descripción">
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base"
          placeholder="Descripción de la transacción"
          value={description}
          onChangeText={setDescription}
        />
      </Field>

      <Field label="Comercio">
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base"
          placeholder="Opcional"
          value={merchant}
          onChangeText={setMerchant}
        />
      </Field>

      <Field label="Fecha">
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base"
          placeholder="YYYY-MM-DD"
          value={date}
          onChangeText={setDate}
        />
      </Field>

      <Field label="Notas">
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base"
          placeholder="Opcional"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
        />
      </Field>

      {draft.suggested_category_slug && (
        <Field label="Categoría sugerida">
          <View className="bg-gray-100 rounded-xl px-4 py-3">
            <Text className="text-gray-800 font-medium">
              {draft.suggested_category_slug}
            </Text>
          </View>
        </Field>
      )}

      <Field label="Cuenta / Tarjeta">
        <PayableSelector
          accounts={accounts}
          creditCards={creditCards}
          value={payable}
          onChange={(type, id) => setPayable({ type, id })}
        />
      </Field>

      <TouchableOpacity
        className={`rounded-xl py-4 items-center mb-8 ${
          isPending ? "bg-indigo-300" : "bg-indigo-600"
        }`}
        onPress={handleSubmit}
        disabled={isPending}
      >
        {isPending ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold text-base">Confirmar</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
