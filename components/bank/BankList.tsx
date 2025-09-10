import { FlatList, Text, View } from "react-native";
import BankCard from "./BankCard";
import { BankAccount } from "@/api/bankApi";
import { Colors } from "@/constants/Colors";
import Pagination from "../Pagination";

interface Props {
  banks: BankAccount[];
  loading: boolean;
  pagination: any;
  onPageChange: (page: number) => void;
  onPressBank: (bank: BankAccount) => void;
}

export default function BankList({
  banks,
  loading,
  pagination,
  onPageChange,
  onPressBank,
}: Props) {
  return (
    <FlatList
      data={banks}
      keyExtractor={(item, idx) => item.id?.toString() ?? `bank-${idx}`}
      numColumns={2}
      contentContainerStyle={{ gap: 8 }}
      columnWrapperStyle={{ justifyContent: "space-between", gap: 8 }}
      renderItem={({ item }) => (
        <BankCard
          bank={item}
          onPress={() => onPressBank(item)}
          style={{ flex: 1 / 2 }}
        />
      )}
      ListEmptyComponent={
        <Text
          style={{ textAlign: "center", marginTop: 20, color: Colors.text }}
        >
          No banks found
        </Text>
      }
      ListFooterComponent={
        <Pagination
          currentPage={pagination.pageNumber}
          totalPages={pagination.totalPages}
          onPageChange={onPageChange}
          disabled={loading}
        />
      }
    />
  );
}
