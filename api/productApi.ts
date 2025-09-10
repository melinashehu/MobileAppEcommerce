import AsyncStorage from "@react-native-async-storage/async-storage";
import { AxiosResponse } from "axios";
import axiosInstance from "./axiosInstance";

export interface Product {
  id?: number;
  name: string;
  shortDescription: string;
  longDescription: string;
  CategoryId: number;
  price: number;
  base64Image?: string;
  imagePath?: string;
}
interface PagedResponse<T> {
  resultData: {
    currentPage: number;
    data: T[];
    totalPages: number;
    totalItems: number;
  };
  isSuccess: boolean;
  message: string;
}
const getauthHader = async () => {
  const token = await AsyncStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};
export const getAllProducts = async (
  pageNumber: number,
  pageSize: number
): Promise<AxiosResponse<PagedResponse<Product>>> => {
  const authHeader = await getauthHader();
  return axiosInstance.get("/product/get-all", {
    ...authHeader,
    params: { pageNumber, pageSize },
  });
};
export const getProductsByCategory = async (
  categoryId: number,
  pageNumber: number,
  pageSize: number
): Promise<AxiosResponse<PagedResponse<Product>>> => {
  const authheader = await getauthHader();
  return axiosInstance.get(`/product/${categoryId}/get-all`, {
    ...authheader,
    params: { pageNumber, pageSize },
  });
};
export const getProductById = async (id: number) => {
  const authHeader = await getauthHader();
  return axiosInstance.get(`/product/${id}`, authHeader);
};
export const updateProduct = async (id: number, data: Product) => {
  const authHeader = await getauthHader();
  return axiosInstance.put(`/product/${id}`, data, {
    ...authHeader,
    headers: {
      ...authHeader.headers,
      "Content-Type": "application/json-patch+json",
    },
  });
};
export const deleteProduct = async (id: number) => {
  const authHeader = await getauthHader();
  return axiosInstance.delete(`/product/${id}`, authHeader);
};
export const addproduct = async (data: {
  name: string;
  ShortDescription: string;
  LongDescription: string;
  CategoryId: number;
  price: number;
  imagePath?: string;
}) => {
  const token = await AsyncStorage.getItem("token");
  return axiosInstance.post("/product", data, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json-patch+json",
    },
  });
};
