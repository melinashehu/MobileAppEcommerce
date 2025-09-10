import React, { useEffect, useState } from "react";

import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

import { Colors } from "@/constants/Colors";

import { Ionicons } from "@expo/vector-icons";

import { BankAccount } from "@/api/bankApi";

import DeleteModal from "@/components/DeleteModal";

import { router, useLocalSearchParams } from "expo-router";
import axiosInstance from "@/api/axiosInstance";
import EditBankModal from "@/components/bank/EditBank";

interface SelectedBankProps {
  bank: BankAccount;

  onBack: () => void;

  onEdit?: (updatedBank: BankAccount) => void;

  onDelete: () => void;

  getCurrencySymbol?: (currencyId: number) => string;
}

const SelectedBank = ({
  bank: initialBank,

  onEdit,

  getCurrencySymbol,
}: SelectedBankProps) => {
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [bank, setBank] = useState<BankAccount>(initialBank);

  const [isEditModalVisible, setEditModalVisible] = useState(false);

  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  const [loading, setLoading] = useState(false);

  const defaultGetCurrencySymbol = (currencyId?: number) => {
    switch (currencyId) {
      case 53:
        return "€";

      case 52:
        return "$";

      case 54:
        return "ALL";

      default:
        return String(currencyId ?? "");
    }
  };

  const currencySymbolFn = getCurrencySymbol ?? defaultGetCurrencySymbol;

  useEffect(() => {
    const fetchBank = async () => {
      if (!id) return;

      try {
        setLoading(true);

        const res = await axiosInstance.get(`/bankaccount/${id}`);

        if (res.data?.status && res.data?.resultData) {
          setBank(res.data.resultData as BankAccount);
        } else {
          console.warn("Banka nuk u gjet.");
        }
      } catch (err) {
        console.error("Gabim gjatë marrjes së bankës:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBank();
  }, [id]);

  const handleSaveEdit = (updatedBank: BankAccount) => {
    setBank(updatedBank);

    onEdit?.(updatedBank);
  };

  const handleDelete = () => setIsDeleteModalVisible(true);

  const confirmDelete = async () => {
    if (!bank?.id) return;

    try {
      setIsDeleteModalVisible(false);
      await axiosInstance.delete(`/bankaccount/${bank.id}`);
      router.back();
    } catch (err) {
      console.error("Gabim gjatë fshirjes së bankës:", err);
      alert("Failed to delete bank. Try again.");
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={16} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.btn, styles.deleteBtn]}
            onPress={handleDelete}
            disabled={loading}
          >
            <Image
              source={require("@/assets/images/deleteBank.png")}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => setEditModalVisible(true)}
            disabled={loading}
          >
            <Image
              source={require("@/assets/images/edit.png")}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.card}>
        <View>
          <Text style={styles.name}>{bank?.name ?? "-"}</Text>
          <Text style={styles.code}>{bank?.code ?? "-"}</Text>
        </View>
        <Text style={styles.balance}>
          {bank?.balance ?? 0} {currencySymbolFn(bank?.currencyId ?? 0)}
        </Text>
      </View>

      <EditBankModal
        open={isEditModalVisible}
        bank={bank}
        onClose={() => setEditModalVisible(false)}
        onSave={handleSaveEdit}
      />

      <DeleteModal
        open={isDeleteModalVisible}
        name={bank?.name ?? "this bank"}
        type="bank"
        onDelete={confirmDelete}
        onCancel={() => setIsDeleteModalVisible(false)}
      />
    </View>
  );
};

export default SelectedBank;

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 42,
    marginTop: 22,
  },

  card: {
    backgroundColor: Colors.iconColor2,

    padding: 14,

    borderRadius: 12,

    borderColor: Colors.border,

    borderWidth: 1,

    alignItems: "flex-start",

    justifyContent: "space-between",

    gap: 196,
  },

  back: {
    backgroundColor: Colors.button2,

    borderRadius: 15,

    paddingHorizontal: 9.18,

    paddingVertical: 8.5,

    justifyContent: "center",
  },
  name: { fontFamily: "Inter_600SemiBold", fontSize: 20, color: Colors.text },

  code: { fontSize: 14, color: Colors.paragraph, marginVertical: 8 },

  balance: { fontSize: 24, fontWeight: "bold", color: Colors.text },

  buttonRow: { flexDirection: "row", gap: 8 },

  btn: {
    backgroundColor: Colors.button2,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 9.18,
    paddingVertical: 8.5,
    borderRadius: 15,
  },

  deleteBtn: { backgroundColor: Colors.button2 },

  backBtn: {
    backgroundColor: Colors.button2,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
  },
});
