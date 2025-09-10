import React, { useState, useEffect } from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { BankAccount, updateBank } from "../../api/bankApi";
import { Ionicons } from "@expo/vector-icons";
import { ButtonSize, ButtonVariant } from "@/constants/ButtonEnums";
import InputField from "../InputField";
import Button from "../CustumButton";

interface EditBankModalProps {
  open: boolean;
  bank: BankAccount | null;
  onClose: () => void;
  onSave: (updatedBank: BankAccount) => void;
}

const EditBankModal = ({ open, bank, onClose, onSave }: EditBankModalProps) => {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");

  useEffect(() => {
    if (bank) {
      setName(bank.name);
      setCode(bank.code);
    }
  }, [bank]);

  const handleSave = async () => {
    if (!bank) return;

    try {
      const updatedBank = { ...bank, name, code };
      await updateBank(bank.id!, updatedBank);
      onSave(updatedBank);
      onClose();
    } catch (error) {
      console.error("Error updating bank:", error);
      alert("Failed to update bank. Try again.");
    }
  };

  return (
    <Modal visible={open} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.bar}></View>
          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.title}>Edit {bank?.name}</Text>
              <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                <Ionicons name="close" size={14} color={Colors.text} />
              </TouchableOpacity>
            </View>
            <View style={styles.form}>
              <View>
                <Text style={styles.text}>Name</Text>

                <InputField
                  placeholder="Bank Name"
                  value={name}
                  onChangeText={setName}
                />
              </View>
              <View>
                <Text style={styles.text}>Code</Text>
                <InputField
                  placeholder="Bank Code"
                  value={code}
                  onChangeText={setCode}
                />
              </View>
            </View>

            <View style={styles.buttonRow}>
              <Button
                title="Cancel"
                onPress={onClose}
                variant={ButtonVariant.Outlined}
                size={ButtonSize.Large}
              />
              <Button
                title="Save"
                onPress={handleSave}
                variant={ButtonVariant.Contained}
                size={ButtonSize.Large}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default EditBankModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "#000000aa",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: Colors.background,

    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  bar: {
    marginHorizontal: 160,
    paddingVertical: 2,
    borderRadius: 20,
    backgroundColor: Colors.border,
    marginBottom: 8,
    marginTop: 6,
  },
  container: {
    padding: 16,
  },
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 27,
  },
  closeBtn: {
    padding: 8,
    width: 27,
    height: 27,
    borderRadius: 14.5,
    gap: 10,
    backgroundColor: Colors.button2,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 20,
    color: Colors.text,
  },
  form: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    gap: 22,
  },
  text: {
    color: Colors.labelText,
    fontFamily: " Inter_400Regular",
    fontSize: 12,
    backgroundColor: Colors.background,
    alignSelf: "flex-start",
    paddingHorizontal: 6,
    marginLeft: 12,
    marginBottom: -10,
    zIndex: 1,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22,
    marginBottom: 9,
  },
});
