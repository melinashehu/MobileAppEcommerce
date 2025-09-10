import {
  FlatList,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import ProductCard from "./ProductCard";
import { Product } from "@/api/productApi";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import Pagination from "../Pagination";

interface Props {
  products: Product[];
  loading: boolean;
  pagination: any;
  onPageChange: (page: number) => void;
}

export default function ProductList({
  products,
  loading,
  pagination,
  onPageChange,
}: Props) {
  if (loading)
    return (
      <View style={styles.loader}>
        <ActivityIndicator />
      </View>
    );

  return (
    <FlatList
      data={products}
      keyExtractor={(item, idx) => (item.id ? String(item.id) : `prod-${idx}`)}
      numColumns={2}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() =>
            router.push({
              pathname: "/home/product/[id]",
              params: { id: String(item.id) },
            })
          }
          style={{ flex: 1 / 2, marginBottom: 15 }}
        />
      )}
      columnWrapperStyle={{ justifyContent: "space-between", columnGap: 6 }}
      ListEmptyComponent={
        <View style={styles.noProduct}>
          <Text style={styles.noProductTxt}>No products available</Text>
        </View>
      }
      ListFooterComponent={
        products.length > 0 ? (
          <Pagination
            currentPage={pagination.pageNumber}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
            disabled={products.length === 0}
          />
        ) : null
      }
      initialNumToRender={6}
      windowSize={10}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1, alignItems: "center", justifyContent: "center" },
  noProduct: { marginTop: 185 },
  noProductTxt: {
    color: Colors.text,
    textAlign: "center",
    alignItems: "center",
  },
});
