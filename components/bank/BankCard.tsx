import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { BankAccount } from "@/api/bankApi";

interface Props {
  bank: BankAccount;
  onPress: () => void;
  style?: object;
}

export default function BankCard({ bank, onPress, style }: Props) {
  const getCurrencySymbol = (currencyId: number) => {
    switch (currencyId) {
      case 53:
        return "€";
      case 52:
        return "$";
      case 54:
        return "ALL";
      default:
        return String(currencyId);
    }
  };

  return (
    <TouchableOpacity style={[styles.bankCard, style]} onPress={onPress}>
      <View style={styles.bankInfo}>
        <Text style={styles.bankName}>{bank.name}</Text>
        <Text style={styles.bankCode}>{bank.code}</Text>
        <Text style={styles.bankBalance}>
          {bank.balance} {getCurrencySymbol(bank.currencyId)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bankCard: {
    backgroundColor: Colors.iconColor2,
    borderRadius: 8,
    flex: 1,
    borderColor: Colors.border,
    borderWidth: 1,
    justifyContent: "space-between",
  },
  bankInfo: {
    padding: 14,
  },
  bankName: {
    fontSize: 16,
    color: Colors.text,
    fontFamily: "Inter_500Medium",
  },
  bankCode: {
    fontSize: 12,
    color: Colors.paragraph,
    fontFamily: "Inter_400Regular",
    marginBottom: 60,
  },
  bankBalance: {
    fontSize: 20,
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
    display: "flex",
    justifyContent: "flex-start",
  },
});
