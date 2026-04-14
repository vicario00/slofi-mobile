import { View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Account, CreditCard } from "../types/transaction";

interface PayableSelectorProps {
  accounts: Account[];
  creditCards: CreditCard[];
  value: { type: "account" | "credit_card" | null; id: number | null };
  onChange: (type: "account" | "credit_card" | null, id: number | null) => void;
}

export default function PayableSelector({
  accounts,
  creditCards,
  value,
  onChange,
}: PayableSelectorProps) {
  const selectedValue =
    value.type && value.id ? `${value.type}:${value.id}` : "";

  return (
    <View className="border border-gray-300 rounded-xl mb-4">
      <Picker
        selectedValue={selectedValue}
        onValueChange={(val: string) => {
          if (!val) {
            onChange(null, null);
            return;
          }
          const [type, id] = val.split(":");
          onChange(type as "account" | "credit_card", Number(id));
        }}
      >
        <Picker.Item label="Sin cuenta / tarjeta" value="" />
        {accounts.map((a) => (
          <Picker.Item
            key={`account:${a.id}`}
            label={`💳 ${a.name}`}
            value={`account:${a.id}`}
          />
        ))}
        {creditCards.map((c) => (
          <Picker.Item
            key={`credit_card:${c.id}`}
            label={`💳 ${c.name} ···${c.last_four}`}
            value={`credit_card:${c.id}`}
          />
        ))}
      </Picker>
    </View>
  );
}
