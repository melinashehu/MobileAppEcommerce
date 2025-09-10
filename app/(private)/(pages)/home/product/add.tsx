import React from "react";
import { router } from "expo-router";
import AddEditProduct from "@/components/product/ProductActions";

const AddProductScreen = () => {
  return (
    <AddEditProduct
      onSuccess={() => {
        router.replace("/home");
      }}
    />
  );
};

export default AddProductScreen;
