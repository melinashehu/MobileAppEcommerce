import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { BankTransaction } from "@/api/transactionApi";
import { Colors } from "@/constants/Colors";

interface Props {
  transaction: BankTransaction;
  onDelete: () => void;
  loading: boolean;
}

export default function TransactionItem({
  transaction,
  onDelete,
  loading,
}: Props) {
  return (
    <View style={styles.transactionContainer}>
      <View style={styles.transactionItem}>
        <View style={styles.transactionInfo}>
          <Text style={styles.transactionDesc}>
            {transaction.description || "Unknown product"}
          </Text>
          <Text style={styles.transactionAmount}>
            - €{transaction.amount.toFixed(2)}
          </Text>
        </View>
      </View>

      <View>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={onDelete}
          disabled={loading}
        >
          <View style={styles.deleteIcon}>
            <Image
              source={require("@/assets/images/trash.png")}
              resizeMode="contain"
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  transactionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  transactionItem: {
    flexDirection: "row",
    backgroundColor: Colors.iconColor2,
    padding: 18,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "space-between",
    borderColor: Colors.button2,
    borderWidth: 1,
    flex: 1,
  },
  transactionInfo: {
    flex: 1,
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
  },
  transactionDesc: {
    color: Colors.text,
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
  transactionAmount: {
    color: Colors.paragraph,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  deleteBtn: {
    backgroundColor: Colors.iconColor2,
    borderColor: Colors.button2,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  deleteIcon: {
    paddingHorizontal: 15,
    paddingVertical: 14.82,
  },
});
