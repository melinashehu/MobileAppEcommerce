import { FlatList, Text } from "react-native";
import TransactionItem from "./TransactionItem";
import { BankTransaction } from "@/api/transactionApi";
import { Colors } from "@/constants/Colors";
import Pagination from "../Pagination";

interface Props {
  transactions: BankTransaction[];
  loading: boolean;
  pagination: any;
  onPageChange: (page: number) => void;
  onDelete: (transaction: BankTransaction) => void;
}

export default function TransactionList({
  transactions,
  loading,
  pagination,
  onPageChange,
  onDelete,
}: Props) {
  return (
    <FlatList
      data={transactions}
      keyExtractor={(item, index) =>
        item.id ? item.id.toString() : index.toString()
      }
      renderItem={({ item }) => (
        <TransactionItem
          transaction={item}
          onDelete={() => onDelete(item)}
          loading={loading}
        />
      )}
      contentContainerStyle={{ gap: 12 }}
      ListEmptyComponent={
        <Text
          style={{ textAlign: "center", marginTop: 20, color: Colors.text }}
        >
          No transactions found
        </Text>
      }
      ListFooterComponent={
        <Pagination
          currentPage={pagination.pageNumber}
          totalPages={pagination.totalPages}
          onPageChange={onPageChange}
          disabled={loading || transactions.length === 0}
        />
      }
    />
  );
}
