import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { View, ActivityIndicator, Alert } from "react-native";
import axiosInstance from "@/api/axiosInstance";
import AddEditProduct, {
  ProductFormValues,
} from "@/components/product/ProductActions";

const EditProductScreen = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState<
    (ProductFormValues & { id: number }) | null
  >(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProduct(Number(id));
    }
  }, [id]);

  const fetchProduct = async (productId: number) => {
    try {
      const response = await axiosInstance.get(`/product/${productId}`);
      const productData = response.data.resultData;

      const formattedProduct: ProductFormValues & { id: number } = {
        id: productData.id,
        Name: productData.name,
        Description:
          productData.shortDescription + " " + productData.longDescription,
        CategoryId: Number(productData.categoryId),
        Price: Number(productData.price),
        ImageUpload: productData.imageUrl
          ? {
              uri: productData.imageUrl,
              name: "product.jpg",
              type: "image/jpeg",
            }
          : null,
      };

      setProduct(formattedProduct);
    } catch (error) {
      console.error("Error loading product:", error);
      Alert.alert("Error", "Could not load product data.");
    } finally {
      setLoading(false);
    }
  };

  if (loading || !product) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <AddEditProduct
      productToEdit={product}
      onSuccess={() => {
        router.replace("/home");
      }}
    />
  );
};

export default EditProductScreen;
