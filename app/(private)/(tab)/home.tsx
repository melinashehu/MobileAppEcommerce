import React, { useCallback, useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
  StyleSheet,
} from "react-native";
import { Colors } from "@/constants/Colors";
import Header from "@/components/Header";
import AddButton from "@/components/AddButton";
import CategoryList from "@/components/category/CategoryList";
import ProductList from "@/components/product/ProductList";
import {
  Category,
  addCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "@/api/categoryApi";
import {
  getAllProducts,
  getProductsByCategory,
  Product,
} from "@/api/productApi";
import { router } from "expo-router";
import CategoryModal from "@/components/category/CategoryModal";

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchCategories = useCallback(async () => {
    try {
      const res = await getAllCategories();
      setCategories(res.data?.resultData?.data ?? []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { pageNumber, pageSize } = pagination;
      const res = selectedCategoryId
        ? await getProductsByCategory(selectedCategoryId, pageNumber, pageSize)
        : await getAllProducts(pageNumber, pageSize);

      const result = res.data?.resultData;
      setProducts(result?.data ?? []);
      setPagination((prev) => ({
        ...prev,
        pageNumber: result?.currentPage ?? prev.pageNumber,
        totalPages: result?.totalPages ?? 1,
        totalItems: result?.totalItems ?? 0,
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedCategoryId, pagination.pageNumber, pagination.pageSize]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAddCategory = async (newCategory: Omit<Category, "id">) => {
    await addCategory(newCategory);
    fetchCategories();
    setModalVisible(false);
  };

  const handleEditCategory = async (updated: Omit<Category, "id">) => {
    if (!editingCategory) return;

    try {
      await updateCategory(editingCategory.id, {
        ...updated,

        id: editingCategory.id,
      });
      await fetchCategories();
      setEditingCategory(null);
      setModalVisible(false);
    } catch (error) {
      console.log("Gabim gjate editimit te kategorise", error);
    }
  };
  const handleDeleteCategory = async () => {
    if (!selectedCategoryId) return;
    await deleteCategory(selectedCategoryId);
    fetchCategories();
    setSelectedCategoryId(null);
    setPagination((p) => ({ ...p, pageNumber: 1 }));
    setModalVisible(false);
  };

  const handleCategoryPress = (id: number | null) => {
    setSelectedCategoryId(id);
    setPagination((prev) => ({ ...prev, pageNumber: 1 }));
  };

  const onPageChange = (page: number) =>
    setPagination((prev) => ({ ...prev, pageNumber: page }));

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: "padding", android: undefined })}
      keyboardVerticalOffset={Platform.select({ ios: 64, android: 0 })}
    >
      <View style={{ gap: 16 }}>
        <Header showLogo showLine />
        <CategoryList
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onCategoryPress={handleCategoryPress}
          onEditPress={() => {
            const selected = categories.find(
              (c) => c.id === selectedCategoryId
            );
            if (selected) {
              setEditingCategory(selected);
              setModalVisible(true);
            }
          }}
          onAddPress={() => setModalVisible(true)}
        />
      </View>

      <Text style={styles.r}>Recommended for you</Text>
      <ProductList
        products={products}
        loading={loading}
        pagination={pagination}
        onPageChange={onPageChange}
      />

      <AddButton onPress={() => router.push("/home/product/add")} />

      <CategoryModal
        visible={isModalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingCategory(null);
        }}
        onSubmit={editingCategory ? handleEditCategory : handleAddCategory}
        onDelete={handleDeleteCategory}
        initialData={editingCategory}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: Colors.background },
  r: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 22,
    color: Colors.text,
    marginTop: 24,
    marginBottom: 24,
  },
});
