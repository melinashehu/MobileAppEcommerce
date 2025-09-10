import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { BankAccount } from "../api/bankApi";
import Button from "./CustumButton";
import { Ionicons } from "@expo/vector-icons";
import { ButtonVariant } from "@/constants/ButtonEnums";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (method: string) => void;
  bankAccounts: BankAccount[];
  onSuccess?: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  open,
  onClose,
  onConfirm,
  bankAccounts,
  onSuccess,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<string>("");

  const handleConfirm = () => {
    if (selectedMethod) {
      onConfirm(selectedMethod);
      onClose();
      onSuccess?.();
    } else {
      alert("Please select a payment method.");
    }
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.bar}></View>
          <View style={styles.header}>
            <Text style={styles.headerText}>Choose your bank</Text>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Ionicons name="close" style={styles.closeText} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.bankList}>
            {bankAccounts.map((bank) => (
              <TouchableOpacity
                key={bank.id}
                style={[
                  styles.radioContainer,
                  selectedMethod === bank.name && styles.radioSelected,
                ]}
                onPress={() => setSelectedMethod(bank.name)}
              >
                <View style={styles.radioCircle}>
                  {selectedMethod === bank.name && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text style={styles.radioLabel}>Pay with {bank.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.paymentBtn}>
            <Button
              title="Pay now"
              variant={ButtonVariant.Contained}
              onPress={handleConfirm}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default PaymentModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "#000000aa",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
  },
  bar: {
    marginHorizontal: 147,
    paddingVertical: 2,
    borderRadius: 20,
    backgroundColor: Colors.border,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    marginTop: 11,
  },
  headerText: {
    fontSize: 20,
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  cancelBtn: {
    backgroundColor: Colors.border,
    borderRadius: 15,

    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  closeText: {
    color: Colors.text,
    padding: 10,
  },
  bankList: {
    maxHeight: 300,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    backgroundColor: Colors.background,
    borderColor: Colors.border,
    borderWidth: 1,
  },
  radioSelected: {
    backgroundColor: `${Colors.button}33`,
    borderWidth: 1.5,
    borderColor: Colors.button,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.text,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.text,
  },
  radioLabel: {
    color: Colors.text,
    fontSize: 16,
  },

  paymentBtn: {
    paddingVertical: 31,
  },
});
