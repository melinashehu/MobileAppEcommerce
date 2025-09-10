import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import React, { useState } from "react";
import { useFocusEffect, router } from "expo-router";
import { BankAccount, getAllBankAccounts } from "@/api/bankApi";
import {
  BankTransaction,
  getAllTransactions,
  deleteTransaction,
} from "@/api/transactionApi";
import { Colors } from "@/constants/Colors";
import Header from "@/components/Header";
import AddButton from "@/components/AddButton";

import DeleteModal from "@/components/DeleteModal";
import BankList from "@/components/bank/BankList";
import TransactionList from "@/components/transaction/TransactionList";
import AddBankTransactionModal from "@/components/transaction/AddTransaction";

export default function BankScreen() {
  const [selected, setSelected] = useState<"bank" | "transaction">("bank");
  const [banks, setBanks] = useState<BankAccount[]>([]);
  const [transactions, setTransactions] = useState<BankTransaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] =
    useState<BankTransaction | null>(null);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchBanks = async (pageNumber = pagination.pageNumber) => {
    try {
      setLoading(true);
      const res = await getAllBankAccounts(pageNumber, pagination.pageSize);
      setBanks(res.data.resultData.data);
      setPagination((prev) => ({
        ...prev,
        pageNumber: res.data?.resultData?.currentPage || pageNumber,
        totalPages: res.data?.resultData?.totalPages || 1,
        totalItems: res.data?.resultData?.totalItems || 0,
      }));
    } catch (error) {
      console.error("Error fetching banks:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async (pageNumber = pagination.pageNumber) => {
    try {
      setLoading(true);
      const res = await getAllTransactions(pageNumber, pagination.pageSize);
      setTransactions(res.data.resultData.data);
      setPagination((prev) => ({
        ...prev,
        pageNumber: res.data?.resultData?.currentPage || pageNumber,
        totalPages: res.data?.resultData?.totalPages || 1,
        totalItems: res.data?.resultData?.totalItems || 0,
      }));
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      if (selected === "bank") fetchBanks();
      else fetchTransactions();
    }, [selected])
  );

  const handleDeleteTransaction = (transaction: BankTransaction) => {
    setTransactionToDelete(transaction);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteTransaction = async () => {
    if (!transactionToDelete) return;
    try {
      setLoading(true);
      await deleteTransaction(transactionToDelete.id!);
      await fetchTransactions();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setIsDeleteModalOpen(false);
      setTransactionToDelete(null);
    }
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, pageNumber: page }));
    if (selected === "bank") fetchBanks(page);
    else fetchTransactions(page);
  };

  return (
    <View style={styles.container}>
      <Header title="Bank Account" showLine />
      <View style={styles.btnHeader}>
        <TouchableOpacity
          style={[
            styles.buttonBase,
            selected === "bank"
              ? styles.buttonSelected
              : styles.buttonUnselected,
          ]}
          onPress={() => setSelected("bank")}
          disabled={loading}
        >
          <Text
            style={[
              styles.textBase,
              selected === "bank" ? styles.textSelected : styles.textUnselected,
            ]}
          >
            Bank List
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.buttonBase,
            selected === "transaction"
              ? styles.buttonSelected
              : styles.buttonUnselected,
          ]}
          onPress={() => setSelected("transaction")}
          disabled={loading}
        >
          <Text
            style={[
              styles.textBase,
              selected === "transaction"
                ? styles.textSelected
                : styles.textUnselected,
            ]}
          >
            Transaction
          </Text>
        </TouchableOpacity>
      </View>

      {selected === "bank" && (
        <BankList
          banks={banks}
          loading={loading}
          pagination={pagination}
          onPageChange={handlePageChange}
          onPressBank={(bank) =>
            router.push({
              pathname: "/bank/[id]",
              params: { id: String(bank.id) },
            })
          }
        />
      )}
      {selected === "transaction" && (
        <TransactionList
          transactions={transactions}
          loading={loading}
          pagination={pagination}
          onPageChange={handlePageChange}
          onDelete={handleDeleteTransaction}
        />
      )}

      <DeleteModal
        open={isDeleteModalOpen}
        name={transactionToDelete?.description || "this transaction"}
        type="transaction"
        onDelete={confirmDeleteTransaction}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setTransactionToDelete(null);
        }}
      />
      <AddBankTransactionModal
        visible={showTransactionModal}
        onClose={() => setShowTransactionModal(false)}
        onSuccess={() => {
          setShowTransactionModal(false);
          fetchTransactions();
        }}
      />
      {selected === "transaction" && (
        <AddButton onPress={() => setShowTransactionModal(true)} />
      )}
      {selected === "bank" && (
        <AddButton onPress={() => router.push("/bank/addBank")} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: Colors.background, flex: 1, padding: 16 },
  btnHeader: {
    backgroundColor: Colors.iconColor2,
    borderRadius: 8,
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 24,
  },
  buttonBase: {
    borderRadius: 8,
    gap: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonSelected: { backgroundColor: Colors.text },
  textSelected: { color: Colors.iconColor2 },
  buttonUnselected: { backgroundColor: Colors.iconColor2 },
  textUnselected: { color: Colors.text },
  textBase: {
    fontFamily: "Inter_500Medium",
    fontStyle: "normal",
    fontSize: 16,
    color: Colors.text,
    paddingVertical: 15,
    paddingHorizontal: 46,
  },
});
